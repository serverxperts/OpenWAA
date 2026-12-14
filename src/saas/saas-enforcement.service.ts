import { ForbiddenException, Injectable } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Session } from '../modules/session/entities/session.entity';
import { SaasDeviceUsageMonthly } from './entities/saas-device-usage.entity';
import { SaasPlanVersion } from './entities/saas-plan-version.entity';
import { SaasSubscription, SaasSubscriptionStatus } from './entities/saas-subscription.entity';
import { DEFAULT_OPERATOR_WORKSPACE_ID, type SaasCustomerFeature } from './saas.constants';

export interface BillingCycleWindow {
  periodKey: string;
  cycleStartsAt: Date;
  cycleEndsAt: Date;
}

export interface WorkspaceEntitlement {
  isOperator: boolean;
  subscription: SaasSubscription | null;
  planVersion: SaasPlanVersion | null;
}

@Injectable()
export class SaasEnforcementService {
  constructor(
    @InjectDataSource('data')
    private readonly dataSource: DataSource,
    @InjectRepository(SaasSubscription, 'data')
    private readonly subRepo: Repository<SaasSubscription>,
    @InjectRepository(SaasPlanVersion, 'data')
    private readonly versionRepo: Repository<SaasPlanVersion>,
    @InjectRepository(SaasDeviceUsageMonthly, 'data')
    private readonly usageRepo: Repository<SaasDeviceUsageMonthly>,
    @InjectRepository(Session, 'data')
    private readonly sessionRepo: Repository<Session>,
  ) {}

  isOperatorWorkspace(workspaceId?: string | null): boolean {
    return !workspaceId || workspaceId === DEFAULT_OPERATOR_WORKSPACE_ID;
  }

  getCurrentBillingCycle(subscription: SaasSubscription, now = new Date()): BillingCycleWindow {
    const startRef = subscription.startsAt ? new Date(subscription.startsAt) : new Date(subscription.createdAt);
    const anchorDay = Math.min(28, Math.max(1, Number(subscription.quotaAnchorDay || startRef.getUTCDate() || 1)));

    let year = now.getUTCFullYear();
    let month = now.getUTCMonth();
    if (now.getUTCDate() < anchorDay) {
      month -= 1;
      if (month < 0) {
        month = 11;
        year -= 1;
      }
    }

    const cycleStartsAt = new Date(Date.UTC(year, month, anchorDay, 0, 0, 0, 0));
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;
    const cycleEndsAt = new Date(Date.UTC(nextYear, nextMonth, anchorDay, 0, 0, 0, 0));
    const periodKey = cycleStartsAt.toISOString().slice(0, 10);

    return { periodKey, cycleStartsAt, cycleEndsAt };
  }

  async getActiveEntitlement(workspaceId?: string | null): Promise<WorkspaceEntitlement> {
    if (this.isOperatorWorkspace(workspaceId)) {
      return { isOperator: true, subscription: null, planVersion: null };
    }

    const sub = await this.subRepo.findOne({
      where: { workspaceId: workspaceId!, status: SaasSubscriptionStatus.ACTIVE },
      order: { createdAt: 'DESC' },
    });

    if (!sub) {
      throw new ForbiddenException({
        code: 'SUBSCRIPTION_REQUIRED',
        message: 'Active subscription required. Complete plan payment to unlock this feature.',
      });
    }

    if (sub.expiresAt && Date.now() > new Date(sub.expiresAt).getTime()) {
      sub.status = SaasSubscriptionStatus.EXPIRED;
      await this.subRepo.save(sub);
      throw new ForbiddenException({
        code: 'SUBSCRIPTION_EXPIRED',
        message: 'Your subscription has expired. Please renew your plan from Billing.',
      });
    }

    const planVersion = await this.versionRepo.findOne({ where: { id: sub.planVersionId } });
    if (!planVersion) {
      throw new ForbiddenException({
        code: 'PLAN_VERSION_MISSING',
        message: 'Subscribed plan version could not be resolved.',
      });
    }

    return { isOperator: false, subscription: sub, planVersion };
  }

  async assertSessionOwnership(workspaceId: string | null | undefined, sessionId: string): Promise<void> {
    if (this.isOperatorWorkspace(workspaceId)) return;
    const session = await this.sessionRepo.findOne({ where: { id: sessionId } });
    if (!session || session.workspaceId !== workspaceId) {
      throw new ForbiddenException({
        code: 'WORKSPACE_SESSION_FORBIDDEN',
        message: 'You do not have access to this WhatsApp device session.',
      });
    }
  }

  async checkCanCreateDevice(workspaceId?: string | null): Promise<void> {
    const ent = await this.getActiveEntitlement(workspaceId);
    if (ent.isOperator || !ent.planVersion) return;

    const currentCount = await this.sessionRepo.count({ where: { workspaceId: workspaceId! } });
    if (currentCount >= ent.planVersion.deviceLimit) {
      throw new ForbiddenException({
        code: 'DEVICE_LIMIT_REACHED',
        message: `Your plan allows up to ${ent.planVersion.deviceLimit} linked device(s).`,
      });
    }
  }

  async assertFeatureEnabled(workspaceId: string | null | undefined, feature: SaasCustomerFeature): Promise<void> {
    const ent = await this.getActiveEntitlement(workspaceId);
    if (ent.isOperator || !ent.planVersion) return;

    const features = ent.planVersion.featuresJson || {};
    if (!features[feature]) {
      throw new ForbiddenException({
        code: 'FEATURE_NOT_IN_PLAN',
        feature,
        message: `Feature "${feature}" is not included in your subscribed plan.`,
      });
    }
  }

  async assertBulkAllowed(workspaceId: string | null | undefined, recipientCount: number): Promise<void> {
    const ent = await this.getActiveEntitlement(workspaceId);
    if (ent.isOperator || !ent.planVersion) return;

    if (!ent.planVersion.bulkMessagingEnabled || !ent.planVersion.featuresJson?.bulk_messaging) {
      throw new ForbiddenException({
        code: 'BULK_DISABLED',
        message: 'Bulk messaging is not enabled in your subscribed plan.',
      });
    }
    if (recipientCount > ent.planVersion.bulkMaxRecipients) {
      throw new ForbiddenException({
        code: 'BULK_CAP_EXCEEDED',
        message: `Bulk campaign recipient cap is ${ent.planVersion.bulkMaxRecipients} in your plan.`,
      });
    }
  }

  async assertPluginEnabled(workspaceId: string | null | undefined, pluginId: string): Promise<void> {
    const ent = await this.getActiveEntitlement(workspaceId);
    if (ent.isOperator || !ent.planVersion) return;

    if (!ent.planVersion.featuresJson?.plugins || !ent.planVersion.pluginsJson?.[pluginId]) {
      throw new ForbiddenException({
        code: 'PLUGIN_NOT_IN_PLAN',
        pluginId,
        message: `Plugin "${pluginId}" is not enabled in your subscribed plan.`,
      });
    }
  }

  private async ensureUsageRow(
    workspaceId: string,
    sessionId: string,
    cycle: BillingCycleWindow,
  ): Promise<SaasDeviceUsageMonthly> {
    const existing = await this.usageRepo.findOne({
      where: { sessionId, periodKey: cycle.periodKey },
    });
    if (existing) return existing;

    try {
      return await this.usageRepo.save(
        this.usageRepo.create({
          workspaceId,
          sessionId,
          periodKey: cycle.periodKey,
          cycleStartsAt: cycle.cycleStartsAt,
          cycleEndsAt: cycle.cycleEndsAt,
          sentCount: 0,
          sentReserved: 0,
          receivedCount: 0,
        }),
      );
    } catch {
      const retry = await this.usageRepo.findOne({ where: { sessionId, periodKey: cycle.periodKey } });
      if (!retry) throw new ForbiddenException('Failed to initialize monthly quota counter.');
      return retry;
    }
  }

  async reserveSendQuota(
    workspaceId: string | null | undefined,
    sessionId: string,
    units = 1,
  ): Promise<{ reserved: boolean; periodKey?: string; resetAt?: Date }> {
    const ent = await this.getActiveEntitlement(workspaceId);
    if (ent.isOperator || !ent.planVersion || !ent.subscription) {
      return { reserved: false };
    }
    if (!ent.planVersion.featuresJson?.api_access) {
      return { reserved: false };
    }

    const limit = Number(ent.planVersion.monthlySendLimitPerDevice ?? 0);
    if (limit < 0) {
      return { reserved: false };
    }
    const cycle = this.getCurrentBillingCycle(ent.subscription);
    await this.ensureUsageRow(workspaceId!, sessionId, cycle);

    const updated = await this.dataSource
      .createQueryBuilder()
      .update(SaasDeviceUsageMonthly)
      .set({ sentReserved: () => `"sentReserved" + ${Math.max(1, units)}` })
      .where('"sessionId" = :sessionId AND "periodKey" = :periodKey AND ("sentCount" + "sentReserved" + :units) <= :limit', {
        sessionId,
        periodKey: cycle.periodKey,
        units: Math.max(1, units),
        limit,
      })
      .execute();

    if (!updated.affected) {
      throw new ForbiddenException({
        code: 'SEND_QUOTA_EXCEEDED',
        message: `Monthly Send quota (${limit}/device) reached. Resets on ${cycle.cycleEndsAt.toISOString()}.`,
        resetAt: cycle.cycleEndsAt,
      });
    }

    return { reserved: true, periodKey: cycle.periodKey, resetAt: cycle.cycleEndsAt };
  }

  async commitSendQuota(sessionId: string, periodKey: string, units = 1): Promise<void> {
    const u = Math.max(1, units);
    await this.dataSource
      .createQueryBuilder()
      .update(SaasDeviceUsageMonthly)
      .set({
        sentCount: () => `"sentCount" + ${u}`,
        sentReserved: () => `CASE WHEN "sentReserved" >= ${u} THEN "sentReserved" - ${u} ELSE 0 END`,
      })
      .where('"sessionId" = :sessionId AND "periodKey" = :periodKey', { sessionId, periodKey })
      .execute();
  }

  async releaseSendQuota(sessionId: string, periodKey: string, units = 1): Promise<void> {
    const u = Math.max(1, units);
    await this.dataSource
      .createQueryBuilder()
      .update(SaasDeviceUsageMonthly)
      .set({
        sentReserved: () => `CASE WHEN "sentReserved" >= ${u} THEN "sentReserved" - ${u} ELSE 0 END`,
      })
      .where('"sessionId" = :sessionId AND "periodKey" = :periodKey', { sessionId, periodKey })
      .execute();
  }

  async consumeReceiveQuota(
    workspaceId: string | null | undefined,
    sessionId: string,
  ): Promise<{ allowed: boolean; limitReached: boolean; resetAt?: Date }> {
    if (this.isOperatorWorkspace(workspaceId)) {
      return { allowed: true, limitReached: false };
    }
    let ent: WorkspaceEntitlement;
    try {
      ent = await this.getActiveEntitlement(workspaceId);
    } catch {
      return { allowed: false, limitReached: true };
    }
    if (!ent.planVersion || !ent.subscription) {
      return { allowed: true, limitReached: false };
    }
    if (!ent.planVersion.featuresJson?.api_access) {
      return { allowed: true, limitReached: false };
    }

    const limit = Number(ent.planVersion.monthlyReceiveLimitPerDevice ?? 0);
    if (limit < 0) {
      return { allowed: true, limitReached: false };
    }
    const cycle = this.getCurrentBillingCycle(ent.subscription);
    await this.ensureUsageRow(workspaceId!, sessionId, cycle);

    const updated = await this.dataSource
      .createQueryBuilder()
      .update(SaasDeviceUsageMonthly)
      .set({ receivedCount: () => `"receivedCount" + 1` })
      .where('"sessionId" = :sessionId AND "periodKey" = :periodKey AND "receivedCount" < :limit', {
        sessionId,
        periodKey: cycle.periodKey,
        limit,
      })
      .execute();

    if (!updated.affected) {
      return { allowed: false, limitReached: true, resetAt: cycle.cycleEndsAt };
    }
    return { allowed: true, limitReached: false, resetAt: cycle.cycleEndsAt };
  }

  async getWorkspaceUsageSummary(workspaceId: string) {
    const devices = await this.sessionRepo.find({ where: { workspaceId }, order: { createdAt: 'ASC' } });
    const sub = await this.subRepo.findOne({
      where: { workspaceId, status: SaasSubscriptionStatus.ACTIVE },
      order: { createdAt: 'DESC' },
    });
    const planVersion = sub ? await this.versionRepo.findOne({ where: { id: sub.planVersionId } }) : null;
    const cycle = sub ? this.getCurrentBillingCycle(sub) : null;

    const perDevice = [];
    for (const dev of devices) {
      const row = cycle
        ? await this.usageRepo.findOne({ where: { sessionId: dev.id, periodKey: cycle.periodKey } })
        : null;
      const sendLimit = planVersion ? Number(planVersion.monthlySendLimitPerDevice ?? 0) : 0;
      const recvLimit = planVersion ? Number(planVersion.monthlyReceiveLimitPerDevice ?? 0) : 0;
      const sentUsed = (row?.sentCount || 0) + (row?.sentReserved || 0);
      const recvUsed = row?.receivedCount || 0;
      perDevice.push({
        sessionId: dev.id,
        name: dev.name,
        status: dev.status,
        phone: dev.phone,
        sentUsed,
        sendLimit,
        isSendUnlimited: sendLimit < 0,
        sendRemaining: sendLimit < 0 ? -1 : Math.max(0, sendLimit - sentUsed),
        receivedUsed: recvUsed,
        receiveLimit: recvLimit,
        isReceiveUnlimited: recvLimit < 0,
        receiveRemaining: recvLimit < 0 ? -1 : Math.max(0, recvLimit - recvUsed),
        resetAt: cycle?.cycleEndsAt || null,
      });
    }

    return {
      linkedDevices: devices.length,
      deviceLimit: planVersion?.deviceLimit || 0,
      resetAt: cycle?.cycleEndsAt || null,
      devices: perDevice,
    };
  }
}
