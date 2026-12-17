import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SaasBillingPeriod, SaasPlan } from './entities/saas-plan.entity';
import { SaasPlanVersion, SaasPlanVersionStatus } from './entities/saas-plan-version.entity';
import { SaasSubscription, SaasSubscriptionStatus } from './entities/saas-subscription.entity';
import { SaasWorkspace } from './entities/saas-workspace.entity';
import { SaasUser } from './entities/saas-user.entity';
import {
  SAAS_APPROVED_PLUGINS,
  SAAS_CUSTOMER_FEATURES,
  validatePlanDependencies,
} from './saas.constants';

export interface SavePlanDto {
  name: string;
  slug?: string;
  description?: string;
  billingPeriod: SaasBillingPeriod;
  isPublic?: boolean;
  sortOrder?: number;
  priceInr: number;
  deviceLimit: number;
  monthlySendLimitPerDevice: number;
  monthlyReceiveLimitPerDevice: number;
  bulkMessagingEnabled: boolean;
  bulkMaxRecipients: number;
  features?: Record<string, boolean>;
  plugins?: Record<string, boolean>;
}

@Injectable()
export class SaasPlansService {
  constructor(
    @InjectRepository(SaasPlan, 'data')
    private readonly planRepo: Repository<SaasPlan>,
    @InjectRepository(SaasPlanVersion, 'data')
    private readonly versionRepo: Repository<SaasPlanVersion>,
    @InjectRepository(SaasSubscription, 'data')
    private readonly subRepo: Repository<SaasSubscription>,
    @InjectRepository(SaasWorkspace, 'data')
    private readonly workspaceRepo: Repository<SaasWorkspace>,
    @InjectRepository(SaasUser, 'data')
    private readonly userRepo: Repository<SaasUser>,
  ) {}

  getCatalog() {
    return {
      features: SAAS_CUSTOMER_FEATURES,
      plugins: SAAS_APPROVED_PLUGINS,
    };
  }

  private normalizeFeatures(raw?: Record<string, boolean>): Record<string, boolean> {
    const out: Record<string, boolean> = {};
    for (const k of SAAS_CUSTOMER_FEATURES) {
      out[k] = Boolean(raw?.[k]);
    }
    return out;
  }

  private normalizePlugins(raw?: Record<string, boolean>): Record<string, boolean> {
    const out: Record<string, boolean> = {};
    for (const p of SAAS_APPROVED_PLUGINS) {
      out[p.id] = Boolean(raw?.[p.id]);
    }
    return out;
  }

  async listPlansWithVersions() {
    const plans = await this.planRepo.find({ order: { sortOrder: 'ASC', createdAt: 'ASC' } });
    const out = [];
    for (const plan of plans) {
      const versions = await this.versionRepo.find({
        where: { planId: plan.id },
        order: { versionNumber: 'DESC' },
      });
      const draftVersion = versions.find((v) => v.status === SaasPlanVersionStatus.DRAFT) || null;
      const publishedVersion =
        versions.find((v) => v.id === plan.currentPublishedVersionId) ||
        versions.find((v) => v.status === SaasPlanVersionStatus.PUBLISHED) ||
        null;
      out.push({
        plan,
        draftVersion,
        publishedVersion,
        versions,
      });
    }
    return out;
  }

  async createPlan(dto: SavePlanDto) {
    const name = String(dto.name || '').trim();
    if (name.length < 2) throw new BadRequestException('Plan name must be at least 2 characters.');

    const billingPeriod =
      dto.billingPeriod === SaasBillingPeriod.YEARLY ? SaasBillingPeriod.YEARLY : SaasBillingPeriod.MONTHLY;
    const rawSlug = String(dto.slug || `${name}-${billingPeriod}`)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    if (!rawSlug) throw new BadRequestException('Valid plan slug is required.');

    const existing = await this.planRepo.findOne({ where: { slug: rawSlug } });
    if (existing) throw new ConflictException(`Plan with slug "${rawSlug}" already exists.`);

    const plan = await this.planRepo.save(
      this.planRepo.create({
        name,
        slug: rawSlug,
        description: String(dto.description || '').trim(),
        billingPeriod,
        isPublic: Boolean(dto.isPublic),
        sortOrder: Number(dto.sortOrder || 0),
        currentPublishedVersionId: null,
      }),
    );

    const features = this.normalizeFeatures(dto.features);
    const plugins = this.normalizePlugins(dto.plugins);
    const draft = await this.versionRepo.save(
      this.versionRepo.create({
        planId: plan.id,
        versionNumber: 1,
        status: SaasPlanVersionStatus.DRAFT,
        priceInr: Number(dto.priceInr || 0),
        deviceLimit: Number(dto.deviceLimit || 1),
        monthlySendLimitPerDevice: Number(dto.monthlySendLimitPerDevice || 0),
        monthlyReceiveLimitPerDevice: Number(dto.monthlyReceiveLimitPerDevice || 0),
        bulkMessagingEnabled: Boolean(dto.bulkMessagingEnabled),
        bulkMaxRecipients: Number(dto.bulkMaxRecipients || 0),
        featuresJson: features,
        pluginsJson: plugins,
        publishedAt: null,
      }),
    );

    return { plan, draftVersion: draft };
  }

  async saveDraft(planId: string, dto: Partial<SavePlanDto>) {
    const plan = await this.planRepo.findOne({ where: { id: planId } });
    if (!plan) throw new NotFoundException('Plan not found.');

    if (dto.name !== undefined) plan.name = String(dto.name).trim() || plan.name;
    if (dto.description !== undefined) plan.description = String(dto.description).trim();
    if (dto.isPublic !== undefined) plan.isPublic = Boolean(dto.isPublic);
    if (dto.sortOrder !== undefined) plan.sortOrder = Number(dto.sortOrder || 0);
    await this.planRepo.save(plan);

    const versions = await this.versionRepo.find({
      where: { planId: plan.id },
      order: { versionNumber: 'DESC' },
    });
    let draft = versions.find((v) => v.status === SaasPlanVersionStatus.DRAFT) || null;

    if (!draft) {
      const latest = versions[0];
      const nextVer = latest ? latest.versionNumber + 1 : 1;
      draft = this.versionRepo.create({
        planId: plan.id,
        versionNumber: nextVer,
        status: SaasPlanVersionStatus.DRAFT,
        priceInr: latest ? latest.priceInr : 0,
        deviceLimit: latest ? latest.deviceLimit : 1,
        monthlySendLimitPerDevice: latest ? latest.monthlySendLimitPerDevice : 1000,
        monthlyReceiveLimitPerDevice: latest ? latest.monthlyReceiveLimitPerDevice : 1000,
        bulkMessagingEnabled: latest ? latest.bulkMessagingEnabled : false,
        bulkMaxRecipients: latest ? latest.bulkMaxRecipients : 0,
        featuresJson: latest ? { ...(latest.featuresJson || {}) } : this.normalizeFeatures(),
        pluginsJson: latest ? { ...(latest.pluginsJson || {}) } : this.normalizePlugins(),
        publishedAt: null,
      });
    }

    if (dto.priceInr !== undefined) draft.priceInr = Number(dto.priceInr);
    if (dto.deviceLimit !== undefined) draft.deviceLimit = Number(dto.deviceLimit);
    if (dto.monthlySendLimitPerDevice !== undefined) {
      draft.monthlySendLimitPerDevice = Number(dto.monthlySendLimitPerDevice);
    }
    if (dto.monthlyReceiveLimitPerDevice !== undefined) {
      draft.monthlyReceiveLimitPerDevice = Number(dto.monthlyReceiveLimitPerDevice);
    }
    if (dto.bulkMessagingEnabled !== undefined) draft.bulkMessagingEnabled = Boolean(dto.bulkMessagingEnabled);
    if (dto.bulkMaxRecipients !== undefined) draft.bulkMaxRecipients = Number(dto.bulkMaxRecipients);
    if (dto.features !== undefined) draft.featuresJson = this.normalizeFeatures(dto.features);
    if (dto.plugins !== undefined) draft.pluginsJson = this.normalizePlugins(dto.plugins);

    const saved = await this.versionRepo.save(draft);
    const errors = this.validateVersion(saved);
    return { plan, draftVersion: saved, canPublish: errors.length === 0, errors };
  }

  validateVersion(v: SaasPlanVersion): string[] {
    return validatePlanDependencies({
      priceInr: Number(v.priceInr),
      deviceLimit: Number(v.deviceLimit),
      monthlySendLimitPerDevice: Number(v.monthlySendLimitPerDevice),
      monthlyReceiveLimitPerDevice: Number(v.monthlyReceiveLimitPerDevice),
      bulkMessagingEnabled: Boolean(v.bulkMessagingEnabled),
      bulkMaxRecipients: Number(v.bulkMaxRecipients),
      features: v.featuresJson || {},
      plugins: v.pluginsJson || {},
    });
  }

  async previewPlan(planId: string) {
    const plan = await this.planRepo.findOne({ where: { id: planId } });
    if (!plan) throw new NotFoundException('Plan not found.');
    const versions = await this.versionRepo.find({
      where: { planId: plan.id },
      order: { versionNumber: 'DESC' },
    });
    const target = versions.find((v) => v.status === SaasPlanVersionStatus.DRAFT) || versions[0];
    if (!target) throw new NotFoundException('No plan version found.');

    const errors = this.validateVersion(target);
    return {
      plan,
      version: target,
      canPublish: errors.length === 0,
      errors,
    };
  }

  async publishPlan(planId: string, makePublic = true) {
    const plan = await this.planRepo.findOne({ where: { id: planId } });
    if (!plan) throw new NotFoundException('Plan not found.');

    const versions = await this.versionRepo.find({
      where: { planId: plan.id },
      order: { versionNumber: 'DESC' },
    });
    const draft = versions.find((v) => v.status === SaasPlanVersionStatus.DRAFT);
    if (!draft) {
      throw new BadRequestException('No draft version found to publish. Save a draft edit first.');
    }

    const errors = this.validateVersion(draft);
    if (errors.length > 0) {
      throw new BadRequestException({
        message: 'Plan dependency validation failed. Fix errors before publishing.',
        errors,
      });
    }

    for (const v of versions) {
      if (v.status === SaasPlanVersionStatus.PUBLISHED) {
        v.status = SaasPlanVersionStatus.ARCHIVED;
        await this.versionRepo.save(v);
      }
    }

    draft.status = SaasPlanVersionStatus.PUBLISHED;
    draft.publishedAt = new Date();
    await this.versionRepo.save(draft);

    plan.currentPublishedVersionId = draft.id;
    plan.isPublic = Boolean(makePublic);
    await this.planRepo.save(plan);

    return { plan, publishedVersion: draft };
  }

  async deletePlan(planId: string) {
    const plan = await this.planRepo.findOne({ where: { id: planId } });
    if (!plan) {
      throw new NotFoundException('Plan not found.');
    }
    const usedCount = await this.subRepo.count({ where: { planId } });
    if (usedCount > 0) {
      throw new BadRequestException(
        'Cannot delete this plan because customer subscriptions reference it. Uncheck "Visible on Public Pricing" and save/publish to hide it instead.',
      );
    }
    await this.versionRepo.delete({ planId });
    await this.planRepo.delete({ id: planId });
    return { deleted: true, id: planId, name: plan.name };
  }

  async changeSubscriptionPlan(subscriptionId: string, planId: string, resetValidity = false) {
    const sub = await this.subRepo.findOne({ where: { id: subscriptionId } });
    if (!sub) {
      throw new NotFoundException('Subscription not found.');
    }
    const plan = await this.planRepo.findOne({ where: { id: planId } });
    if (!plan) {
      throw new NotFoundException('Target plan not found.');
    }
    let targetVersion = plan.currentPublishedVersionId
      ? await this.versionRepo.findOne({ where: { id: plan.currentPublishedVersionId } })
      : null;
    if (!targetVersion) {
      targetVersion = await this.versionRepo.findOne({
        where: { planId: plan.id, status: SaasPlanVersionStatus.PUBLISHED },
        order: { versionNumber: 'DESC' },
      });
    }
    if (!targetVersion) {
      throw new BadRequestException('Target plan must have a published version before assigning to a customer.');
    }

    sub.planId = plan.id;
    sub.planVersionId = targetVersion.id;

    if (sub.status !== SaasSubscriptionStatus.ACTIVE || !sub.expiresAt || resetValidity) {
      const now = new Date();
      const durationDays = plan.billingPeriod === SaasBillingPeriod.YEARLY ? 365 : 30;
      sub.status = SaasSubscriptionStatus.ACTIVE;
      sub.startsAt = sub.startsAt || now;
      sub.expiresAt = new Date(now.getTime() + durationDays * 24 * 60 * 60 * 1000);
      sub.quotaAnchorDay = sub.quotaAnchorDay || now.getUTCDate();
    }

    await this.subRepo.save(sub);
    return {
      updated: true,
      subscriptionId: sub.id,
      planId: plan.id,
      planName: plan.name,
      planVersionId: targetVersion.id,
      versionNumber: targetVersion.versionNumber,
      status: sub.status,
      expiresAt: sub.expiresAt,
    };
  }

  async listCustomerSubscriptions() {
    const subs = await this.subRepo.find({ order: { createdAt: 'DESC' }, take: 100 });
    const out = [];
    for (const s of subs) {
      const ws = await this.workspaceRepo.findOne({ where: { id: s.workspaceId } });
      const user = ws?.ownerUserId ? await this.userRepo.findOne({ where: { id: ws.ownerUserId } }) : null;
      const plan = await this.planRepo.findOne({ where: { id: s.planId } });
      const ver = await this.versionRepo.findOne({ where: { id: s.planVersionId } });
      out.push({
        subscriptionId: s.id,
        status: s.status,
        startsAt: s.startsAt,
        expiresAt: s.expiresAt,
        workspace: ws ? { id: ws.id, name: ws.name, slug: ws.slug } : null,
        customer: user ? { name: user.name, email: user.email, businessName: user.businessName } : null,
        plan: plan ? { id: plan.id, name: plan.name, billingPeriod: plan.billingPeriod } : null,
        planVersion: ver ? { id: ver.id, versionNumber: ver.versionNumber, priceInr: ver.priceInr } : null,
      });
    }
    return out;
  }
}
