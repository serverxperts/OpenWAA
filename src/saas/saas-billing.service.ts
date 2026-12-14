import {
  BadRequestException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as crypto from 'crypto';
import { Repository } from 'typeorm';
import { ApiKey, ApiKeyRole } from '../modules/auth/entities/api-key.entity';
import { hashApiKey } from '../modules/auth/api-key-hash';
import { SaasBillingPeriod, SaasPlan } from './entities/saas-plan.entity';
import { SaasPlanVersion, SaasPlanVersionStatus } from './entities/saas-plan-version.entity';
import { SaasPaymentOrder, SaasPaymentOrderStatus } from './entities/saas-payment-order.entity';
import { SaasSubscription, SaasSubscriptionStatus } from './entities/saas-subscription.entity';
import { SaasWorkspace } from './entities/saas-workspace.entity';
import { SaasUser } from './entities/saas-user.entity';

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
    @InjectRepository(ApiKey, 'main')
    private readonly apiKeyRepo: Repository<ApiKey>,
  ) {}

  verifyYoupiSignature(rawBody: string, signatureHeader: string | undefined): boolean {
    const secret = process.env.YOUPI_WEBHOOK_SECRET || '';
    if (!secret || !signatureHeader) return false;
    const normalized = signatureHeader.trim().replace(/^sha256=/i, '').toLowerCase();
    const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex').toLowerCase();
    const a = Buffer.from(normalized);
    const b = Buffer.from(expected);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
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

    const youpiUrl = (process.env.YOUPI_API_URL || 'https://upi.aradhyaerp.in').replace(/\/+$/, '');
    const merchantId = process.env.YOUPI_MERCHANT_ID || '';
    const merchantKey = process.env.YOUPI_MERCHANT_KEY || '';
    const appPublicUrl = (process.env.APP_PUBLIC_URL || 'https://whatsmsg.in').replace(/\/+$/, '');

    if (!merchantId || !merchantKey) {
      throw new ServiceUnavailableException('Payment gateway credentials are not configured on this server.');
    }

    const ws = await this.workspaceRepo.findOne({ where: { id: workspaceId } });
    const owner = ws?.ownerUserId ? await this.userRepo.findOne({ where: { id: ws.ownerUserId } }) : null;

    const resp = await fetch(`${youpiUrl}/api/v1/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Merchant-Id': merchantId,
        'X-Merchant-Key': merchantKey,
      },
      body: JSON.stringify({
        orderId: orderRef,
        amount: amountInr,
        currency: 'INR',
        returnUrl: `${appPublicUrl}/portal?order=${encodeURIComponent(orderRef)}`,
        customerName: owner?.name || ws?.name || 'WhatsMsg Customer',
        customerEmail: owner?.email || undefined,
        customerPhone: owner?.phone || undefined,
        metadata: {
          workspaceId,
          planId: plan.id,
          planVersionId: version.id,
          orderRef,
        },
      }),
    });

    const data = (await resp.json().catch(() => ({}))) as {
      id?: string;
      paymentId?: string;
      checkoutUrl?: string;
      error?: string;
    };
    if (!resp.ok || (!data.checkoutUrl && !data.id && !data.paymentId)) {
      throw new ServiceUnavailableException(data.error || 'Failed to create payment checkout session.');
    }

    const gatewayPaymentId = data.id || data.paymentId || null;
    const checkoutUrl = data.checkoutUrl || (gatewayPaymentId ? `${youpiUrl}/checkout/${gatewayPaymentId}` : null);

    const order = await this.orderRepo.save(
      this.orderRepo.create({
        workspaceId,
        subscriptionId: sub.id,
        planId: plan.id,
        planVersionId: version.id,
        orderRef,
        gatewayPaymentId,
        amountInr,
        amountPaise,
        currency: 'INR',
        status: SaasPaymentOrderStatus.PENDING,
        gatewayStatus: 'INITIATED',
        checkoutUrl,
      }),
    );

    sub.lastOrderId = order.id;
    await this.subRepo.save(sub);

    return {
      orderId: order.id,
      orderRef: order.orderRef,
      gatewayPaymentId,
      checkoutUrl,
      amountInr,
      currency: 'INR',
      status: order.status,
    };
  }

  async handleYoupiWebhook(
    rawBody: string,
    signatureHeader: string | undefined,
    payload: Record<string, unknown>,
  ): Promise<{ accepted: boolean; activated: boolean; duplicate?: boolean; orderRef?: string }> {
    if (!this.verifyYoupiSignature(rawBody, signatureHeader)) {
      throw new UnauthorizedException('Invalid payment webhook signature.');
    }

    const orderRef = String(payload.orderId || payload.orderRef || '').trim();
    const gatewayPaymentId = String(payload.paymentId || payload.id || '').trim();
    const status = String(payload.status || payload.event || '').trim().toUpperCase();
    const currency = String(payload.currency || 'INR').trim().toUpperCase();
    const payloadAmountPaise =
      payload.amountPaise !== undefined
        ? BigInt(String(payload.amountPaise))
        : payload.amount !== undefined
          ? BigInt(Math.round(Number(payload.amount) * 100))
          : null;

    const order = orderRef
      ? await this.orderRepo.findOne({ where: { orderRef } })
      : gatewayPaymentId
        ? await this.orderRepo.findOne({ where: { gatewayPaymentId } })
        : null;

    if (!order) {
      throw new NotFoundException('Matching SaaS payment order not found.');
    }

    if (
      order.status === SaasPaymentOrderStatus.OBSERVED_SUCCESS ||
      order.status === SaasPaymentOrderStatus.RECONCILED
    ) {
      return { accepted: true, activated: false, duplicate: true, orderRef: order.orderRef };
    }

    if (currency !== order.currency.toUpperCase()) {
      throw new BadRequestException('Currency mismatch on webhook payload.');
    }
    if (payloadAmountPaise === null || payloadAmountPaise !== BigInt(order.amountPaise)) {
      throw new BadRequestException('Amount mismatch on webhook payload.');
    }

    return this.applyGatewayOrderUpdate(order, status, payload);
  }

  private async applyGatewayOrderUpdate(
    order: SaasPaymentOrder,
    status: string,
    payload: Record<string, unknown>,
  ): Promise<{ accepted: boolean; activated: boolean; duplicate?: boolean; orderRef?: string }> {
    const ACTIVATION_STATUSES = new Set(['OBSERVED_SUCCESS', 'RECONCILED', 'SUCCESS', 'SUCCEEDED']);
    order.gatewayStatus = status;
    order.webhookPayloadJson = payload;
    if (payload.bankReferenceNumber || payload.utr) {
      order.bankReference = String(payload.bankReferenceNumber || payload.utr);
    }

    if (!ACTIVATION_STATUSES.has(status)) {
      if (status === 'FAILED') order.status = SaasPaymentOrderStatus.FAILED;
      if (status === 'EXPIRED') order.status = SaasPaymentOrderStatus.EXPIRED;
      await this.orderRepo.save(order);
      return { accepted: true, activated: false, orderRef: order.orderRef };
    }

    order.status =
      status === 'RECONCILED' ? SaasPaymentOrderStatus.RECONCILED : SaasPaymentOrderStatus.OBSERVED_SUCCESS;
    order.paidAt = new Date();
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

    return { accepted: true, activated: true, orderRef: order.orderRef };
  }

  async syncPendingOrdersWithGateway(workspaceId: string): Promise<void> {
    const youpiUrl = (process.env.YOUPI_BASE_URL || '').replace(/\/+$/, '');
    const merchantId = process.env.YOUPI_MERCHANT_ID || '';
    const merchantKey = process.env.YOUPI_MERCHANT_KEY || '';
    if (!youpiUrl || !merchantId || !merchantKey) return;

    const pendingOrders = await this.orderRepo.find({
      where: { workspaceId, status: SaasPaymentOrderStatus.PENDING },
      order: { createdAt: 'DESC' },
      take: 5,
    });

    for (const order of pendingOrders) {
      if (!order.gatewayPaymentId) continue;
      try {
        const resp = await fetch(`${youpiUrl}/api/v1/payments/${encodeURIComponent(order.gatewayPaymentId)}`, {
          headers: {
            'X-Merchant-Id': merchantId,
            'X-Merchant-Key': merchantKey,
          },
        });
        if (!resp.ok) continue;
        const data = (await resp.json().catch(() => ({}))) as Record<string, unknown>;
        const status = String(data.status || data.internalStatus || '').trim().toUpperCase();
        const currency = String(data.currency || 'INR').trim().toUpperCase();
        const payloadAmountPaise =
          data.amountPaise !== undefined
            ? BigInt(String(data.amountPaise))
            : data.amount !== undefined
              ? BigInt(Math.round(Number(data.amount) * 100))
              : null;
        if (!status || currency !== order.currency.toUpperCase()) continue;
        if (payloadAmountPaise !== null && payloadAmountPaise !== BigInt(order.amountPaise)) continue;
        if (['OBSERVED_SUCCESS', 'RECONCILED', 'SUCCESS', 'SUCCEEDED', 'FAILED', 'EXPIRED'].includes(status)) {
          await this.applyGatewayOrderUpdate(order, status, data);
        }
      } catch {
        // Non-blocking sync; webhook remains primary activation path
      }
    }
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
    await this.syncPendingOrdersWithGateway(workspaceId);
    const orders = await this.orderRepo.find({
      where: { workspaceId },
      order: { createdAt: 'DESC' },
      take: 30,
    });
    const keys = await this.apiKeyRepo.find({
      where: { workspaceId, isActive: true },
      select: { id: true, name: true, keyPrefix: true, createdAt: true, lastUsedAt: true },
    });
    return { orders, apiKeys: keys };
  }
}
