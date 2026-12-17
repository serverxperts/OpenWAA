import {
  BadRequestException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as crypto from 'crypto';
import * as QRCode from 'qrcode';
import { Repository } from 'typeorm';
import { ApiKey, ApiKeyRole } from '../modules/auth/entities/api-key.entity';
import { hashApiKey } from '../modules/auth/api-key-hash';
import { SaasBillingPeriod, SaasPlan } from './entities/saas-plan.entity';
import { SaasPlanVersion, SaasPlanVersionStatus } from './entities/saas-plan-version.entity';
import { SaasPaymentOrder, SaasPaymentOrderStatus } from './entities/saas-payment-order.entity';
import { SaasSubscription, SaasSubscriptionStatus } from './entities/saas-subscription.entity';
import { SaasWorkspace } from './entities/saas-workspace.entity';
import { SaasUser } from './entities/saas-user.entity';
import { SaasBillingSettings } from './entities/saas-billing-settings.entity';

@Injectable()
export class SaasBillingService {
  constructor(
    @InjectRepository(SaasPlan, 'data')
    private readonly planRepo: Repository<SaasPlan>,
    @InjectRepository(SaasPlanVersion, 'data')
    private readonly versionRepo: Repository<SaasPlanVersion>,
    @InjectRepository(SaasSubscription, 'data')
    private readonly subRepo: Repository<SaasSubscription>,
    @InjectRepository(SaasPaymentOrder, 'data')
    private readonly orderRepo: Repository<SaasPaymentOrder>,
    @InjectRepository(SaasWorkspace, 'data')
    private readonly workspaceRepo: Repository<SaasWorkspace>,
    @InjectRepository(SaasUser, 'data')
    private readonly userRepo: Repository<SaasUser>,
    @InjectRepository(SaasBillingSettings, 'data')
    private readonly settingsRepo: Repository<SaasBillingSettings>,
    @InjectRepository(ApiKey, 'main')
    private readonly apiKeyRepo: Repository<ApiKey>,
  ) {}

  async getUpiSettings(): Promise<{ upiId: string; payeeName: string; instructions: string }> {
    const row = await this.settingsRepo.findOne({ where: { id: 'default' } });
    return {
      upiId: row?.upiId || '',
      payeeName: row?.payeeName || 'WhatsMsg',
      instructions: row?.instructions || '',
    };
  }

  async updateUpiSettings(dto: { upiId?: string; payeeName?: string; instructions?: string }) {
    const upiId = String(dto?.upiId || '').trim();
    if (!upiId || !/^[\w.\-]{2,}@[a-zA-Z0-9.\-]{2,}$/.test(upiId)) {
      throw new BadRequestException('Please enter a valid UPI ID (e.g. business@upi or 9876543210@ybl).');
    }
    const payeeName = String(dto?.payeeName || 'WhatsMsg').trim().slice(0, 120) || 'WhatsMsg';
    const instructions = String(dto?.instructions || '').trim().slice(0, 1000);

    let row = await this.settingsRepo.findOne({ where: { id: 'default' } });
    if (!row) {
      row = this.settingsRepo.create({ id: 'default', upiId, payeeName, instructions });
    } else {
      row.upiId = upiId;
      row.payeeName = payeeName;
      row.instructions = instructions;
    }
    await this.settingsRepo.save(row);
    return { upiId: row.upiId, payeeName: row.payeeName, instructions: row.instructions };
  }

  buildUpiUri(upiId: string, payeeName: string, amountInr: number, orderRef: string): string {
    const params = new URLSearchParams({
      pa: upiId,
      pn: payeeName,
      am: amountInr.toFixed(2),
      cu: 'INR',
      tn: `WhatsMsg ${orderRef}`,
    });
    return `upi://pay?${params.toString()}`;
  }

  async createCheckoutOrder(workspaceId: string, planSlug: string) {
    const plan = await this.planRepo.findOne({ where: { slug: String(planSlug || '').trim(), isPublic: true } });
    if (!plan || !plan.currentPublishedVersionId) {
      throw new NotFoundException('Published plan not found.');
    }
    const version = await this.versionRepo.findOne({
      where: {
        id: plan.currentPublishedVersionId,
        planId: plan.id,
        status: SaasPlanVersionStatus.PUBLISHED,
      },
    });
    if (!version) {
      throw new NotFoundException('Published plan version not found.');
    }

    const upi = await this.getUpiSettings();
    if (!upi.upiId) {
      throw new ServiceUnavailableException('UPI payment ID is not configured yet. Please contact Admin.');
    }

    const amountInr = Number(version.priceInr);
    const amountPaise = String(Math.round(amountInr * 100));
    const orderRef = `WMSG-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    let sub = await this.subRepo.findOne({
      where: { workspaceId },
      order: { createdAt: 'DESC' },
    });
    if (!sub) {
      sub = await this.subRepo.save(
        this.subRepo.create({
          workspaceId,
          planId: plan.id,
          planVersionId: version.id,
          status: SaasSubscriptionStatus.PENDING_PAYMENT,
          startsAt: null,
          expiresAt: null,
          quotaAnchorDay: new Date().getUTCDate(),
          lastOrderId: null,
        }),
      );
    }

    const upiUri = this.buildUpiUri(upi.upiId, upi.payeeName, amountInr, orderRef);
    const qrCodeDataUrl = await QRCode.toDataURL(upiUri, { width: 240, margin: 1 });

    const order = await this.orderRepo.save(
      this.orderRepo.create({
        workspaceId,
        subscriptionId: sub.id,
        planId: plan.id,
        planVersionId: version.id,
        orderRef,
        gatewayPaymentId: null,
        amountInr,
        amountPaise,
        currency: 'INR',
        status: SaasPaymentOrderStatus.PENDING,
        gatewayStatus: 'AWAITING_PAYMENT',
        checkoutUrl: upiUri,
      }),
    );

    sub.lastOrderId = order.id;
    await this.subRepo.save(sub);

    return {
      orderId: order.id,
      orderRef: order.orderRef,
      amountInr,
      currency: 'INR',
      status: order.status,
      upiId: upi.upiId,
      payeeName: upi.payeeName,
      instructions: upi.instructions,
      upiUri,
      qrCodeDataUrl,
    };
  }

  async submitUtr(workspaceId: string, orderRef: string, utrInput: string) {
    const ref = String(orderRef || '').trim();
    const utr = String(utrInput || '').trim();
    if (!ref) {
      throw new BadRequestException('Order reference is required.');
    }
    if (!utr || !/^[a-zA-Z0-9\-_]{6,64}$/.test(utr)) {
      throw new BadRequestException('Please enter a valid UTR / UPI Transaction ID (6-64 alphanumeric characters).');
    }

    const order = await this.orderRepo.findOne({ where: { orderRef: ref, workspaceId } });
    if (!order) {
      throw new NotFoundException('Payment order not found.');
    }
    if (
      order.status === SaasPaymentOrderStatus.OBSERVED_SUCCESS ||
      order.status === SaasPaymentOrderStatus.RECONCILED
    ) {
      return { ok: true, alreadyApproved: true, orderRef: order.orderRef, status: order.status };
    }
    if (order.status === SaasPaymentOrderStatus.FAILED || order.status === SaasPaymentOrderStatus.EXPIRED) {
      throw new BadRequestException('This order is closed. Please create a new payment order.');
    }

    order.bankReference = utr;
    order.gatewayStatus = 'UTR_SUBMITTED';
    order.webhookPayloadJson = {
      ...(order.webhookPayloadJson || {}),
      utr,
      submittedAt: new Date().toISOString(),
    };
    await this.orderRepo.save(order);

    return {
      ok: true,
      orderRef: order.orderRef,
      utr,
      status: order.status,
      gatewayStatus: order.gatewayStatus,
    };
  }

  async listAdminOrders() {
    const orders = await this.orderRepo.find({
      order: { createdAt: 'DESC' },
      take: 100,
    });
    const workspaces = await this.workspaceRepo.find();
    const users = await this.userRepo.find();
    const plans = await this.planRepo.find();

    const wsMap = new Map(workspaces.map((w) => [w.id, w]));
    const userMap = new Map(users.map((u) => [u.id, u]));
    const planMap = new Map(plans.map((p) => [p.id, p]));

    return orders.map((o) => {
      const ws = wsMap.get(o.workspaceId);
      const owner = ws?.ownerUserId ? userMap.get(ws.ownerUserId) : undefined;
      const plan = planMap.get(o.planId);
      return {
        id: o.id,
        orderRef: o.orderRef,
        workspaceId: o.workspaceId,
        workspaceName: ws?.name || o.workspaceId,
        ownerEmail: owner?.email || '-',
        planName: plan?.name || '-',
        billingPeriod: plan?.billingPeriod || 'monthly',
        amountInr: o.amountInr,
        status: o.status,
        gatewayStatus: o.gatewayStatus || 'AWAITING_PAYMENT',
        bankReference: o.bankReference || null,
        paidAt: o.paidAt,
        createdAt: o.createdAt,
      };
    });
  }

  async approveOrder(orderId: string, adminNote?: string) {
    const order = await this.orderRepo.findOne({ where: { id: orderId } });
    if (!order) {
      throw new NotFoundException('Payment order not found.');
    }
    if (
      order.status === SaasPaymentOrderStatus.OBSERVED_SUCCESS ||
      order.status === SaasPaymentOrderStatus.RECONCILED
    ) {
      return { approved: true, duplicate: true, orderRef: order.orderRef };
    }

    order.status = SaasPaymentOrderStatus.RECONCILED;
    order.gatewayStatus = 'MANUAL_APPROVED';
    order.paidAt = new Date();
    order.webhookPayloadJson = {
      ...(order.webhookPayloadJson || {}),
      approvedAt: order.paidAt.toISOString(),
      adminNote: adminNote ? String(adminNote).trim() : undefined,
    };
    await this.orderRepo.save(order);

    const plan = await this.planRepo.findOne({ where: { id: order.planId } });
    const now = new Date();
    const durationDays = plan?.billingPeriod === SaasBillingPeriod.YEARLY ? 365 : 30;
    const expiresAt = new Date(now.getTime() + durationDays * 24 * 60 * 60 * 1000);

    let sub = order.subscriptionId
      ? await this.subRepo.findOne({ where: { id: order.subscriptionId } })
      : await this.subRepo.findOne({ where: { workspaceId: order.workspaceId }, order: { createdAt: 'DESC' } });

    if (!sub) {
      sub = this.subRepo.create({
        workspaceId: order.workspaceId,
        planId: order.planId,
        planVersionId: order.planVersionId,
        status: SaasSubscriptionStatus.ACTIVE,
        startsAt: now,
        expiresAt,
        quotaAnchorDay: now.getUTCDate(),
        lastOrderId: order.id,
      });
    } else {
      sub.planId = order.planId;
      sub.planVersionId = order.planVersionId;
      sub.status = SaasSubscriptionStatus.ACTIVE;
      sub.startsAt = now;
      sub.expiresAt = expiresAt;
      sub.quotaAnchorDay = now.getUTCDate();
      sub.lastOrderId = order.id;
    }
    await this.subRepo.save(sub);

    await this.ensureWorkspaceApiKey(order.workspaceId);

    return { approved: true, activated: true, orderRef: order.orderRef, expiresAt };
  }

  async rejectOrder(orderId: string, reason?: string) {
    const order = await this.orderRepo.findOne({ where: { id: orderId } });
    if (!order) {
      throw new NotFoundException('Payment order not found.');
    }
    if (
      order.status === SaasPaymentOrderStatus.OBSERVED_SUCCESS ||
      order.status === SaasPaymentOrderStatus.RECONCILED
    ) {
      throw new BadRequestException('Already approved orders cannot be rejected.');
    }

    order.status = SaasPaymentOrderStatus.FAILED;
    order.gatewayStatus = 'REJECTED';
    order.webhookPayloadJson = {
      ...(order.webhookPayloadJson || {}),
      rejectedAt: new Date().toISOString(),
      reason: reason ? String(reason).trim() : 'Payment not verified by admin',
    };
    await this.orderRepo.save(order);

    return { rejected: true, orderRef: order.orderRef };
  }

  async ensureWorkspaceApiKey(workspaceId: string): Promise<{ created: boolean; keyPrefix?: string; plainKey?: string }> {
    const existing = await this.apiKeyRepo.findOne({
      where: { workspaceId, isActive: true },
    });
    if (existing) {
      return { created: false, keyPrefix: existing.keyPrefix };
    }
    const rawKey = `wmsg_${crypto.randomBytes(24).toString('hex')}`;
    const pepper = process.env.API_KEY_PEPPER || '';
    const keyHash = hashApiKey(rawKey, pepper);
    const keyPrefix = rawKey.slice(0, 12);
    await this.apiKeyRepo.save(
      this.apiKeyRepo.create({
        name: 'Workspace Default Key',
        keyHash,
        keyPrefix,
        role: ApiKeyRole.OPERATOR,
        workspaceId,
        isActive: true,
      }),
    );
    return { created: true, keyPrefix, plainKey: rawKey };
  }

  async rotateWorkspaceApiKey(workspaceId: string): Promise<{ plainKey: string; keyPrefix: string }> {
    const sub = await this.subRepo.findOne({
      where: { workspaceId, status: SaasSubscriptionStatus.ACTIVE },
      order: { createdAt: 'DESC' },
    });
    if (!sub) {
      throw new BadRequestException('Active subscription required to generate API keys.');
    }

    await this.apiKeyRepo.update({ workspaceId }, { isActive: false });
    const rawKey = `wmsg_${crypto.randomBytes(24).toString('hex')}`;
    const pepper = process.env.API_KEY_PEPPER || '';
    const keyHash = hashApiKey(rawKey, pepper);
    const keyPrefix = rawKey.slice(0, 12);
    await this.apiKeyRepo.save(
      this.apiKeyRepo.create({
        name: 'Workspace API Key',
        keyHash,
        keyPrefix,
        role: ApiKeyRole.OPERATOR,
        workspaceId,
        isActive: true,
      }),
    );
    return { plainKey: rawKey, keyPrefix };
  }

  async getBillingHistory(workspaceId: string) {
    const upi = await this.getUpiSettings();
    const orders = await this.orderRepo.find({
      where: { workspaceId },
      order: { createdAt: 'DESC' },
      take: 30,
    });
    const keys = await this.apiKeyRepo.find({
      where: { workspaceId, isActive: true },
      select: { id: true, name: true, keyPrefix: true, createdAt: true, lastUsedAt: true },
    });
    return { orders, apiKeys: keys, upiConfigured: Boolean(upi.upiId) };
  }
}
