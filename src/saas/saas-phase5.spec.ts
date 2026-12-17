import * as crypto from 'crypto';
import { ForbiddenException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { validatePlanDependencies } from './saas.constants';
import { SaasBillingService } from './saas-billing.service';
import { SaasEnforcementService } from './saas-enforcement.service';
import { SaasBillingPeriod } from './entities/saas-plan.entity';
import { SaasPaymentOrderStatus } from './entities/saas-payment-order.entity';
import { SaasSubscriptionStatus } from './entities/saas-subscription.entity';

describe('WhatsMsg SaaS Phase 5 Verification', () => {
  const prevSecret = process.env.YOUPI_WEBHOOK_SECRET;

  beforeAll(() => {
    process.env.YOUPI_WEBHOOK_SECRET = 'test_youpi_webhook_secret_123';
  });

  afterAll(() => {
    process.env.YOUPI_WEBHOOK_SECRET = prevSecret;
  });

  function signPayload(body: Record<string, unknown>): { raw: string; sig: string } {
    const raw = JSON.stringify(body);
    const sig = crypto.createHmac('sha256', process.env.YOUPI_WEBHOOK_SECRET!).update(raw).digest('hex');
    return { raw, sig };
  }

  it('rejects invalid plan feature dependencies before publish', () => {
    const errors = validatePlanDependencies({
      priceInr: 999,
      deviceLimit: 1,
      monthlySendLimitPerDevice: 1000,
      monthlyReceiveLimitPerDevice: 1000,
      bulkMessagingEnabled: true,
      bulkMaxRecipients: 0,
      features: { api_access: false, webhooks: true, bulk_messaging: false },
      plugins: { 'webhook-bridge': true },
    });
    expect(errors.length).toBeGreaterThanOrEqual(3);
    expect(errors.some(e => e.toLowerCase().includes('webhooks'))).toBe(true);
    expect(errors.some(e => e.includes('bulk_messaging'))).toBe(true);
  });

  it('enforces UPI validation, UTR submission, manual admin approval, and idempotent re-approval', async () => {
    const order = {
      id: 'ord-1',
      workspaceId: 'ws-a',
      subscriptionId: 'sub-a',
      planId: 'plan-starter',
      planVersionId: 'ver-1',
      orderRef: 'WMSG-TEST-001',
      gatewayPaymentId: null as string | null,
      amountInr: 999,
      amountPaise: '99900',
      currency: 'INR',
      status: SaasPaymentOrderStatus.PENDING,
      gatewayStatus: 'AWAITING_PAYMENT',
      bankReference: null as string | null,
      paidAt: null as Date | null,
      webhookPayloadJson: null as Record<string, unknown> | null,
    };
    const sub = {
      id: 'sub-a',
      workspaceId: 'ws-a',
      planId: 'plan-starter',
      planVersionId: 'ver-1',
      status: SaasSubscriptionStatus.PENDING_PAYMENT,
      startsAt: null as Date | null,
      expiresAt: null as Date | null,
      quotaAnchorDay: 14,
      lastOrderId: 'ord-1',
    };
    const settingsRow: { id: string; upiId: string; payeeName: string; instructions: string } = {
      id: 'default',
      upiId: '',
      payeeName: 'WhatsMsg',
      instructions: '',
    };

    const billing = new SaasBillingService(
      { findOne: jest.fn().mockResolvedValue({ id: 'plan-starter', billingPeriod: SaasBillingPeriod.MONTHLY }) } as never,
      { findOne: jest.fn() } as never,
      {
        findOne: jest.fn().mockResolvedValue(sub),
        save: jest.fn().mockImplementation(async s => Object.assign(sub, s)),
      } as never,
      {
        findOne: jest.fn().mockResolvedValue(order),
        save: jest.fn().mockImplementation(async o => Object.assign(order, o)),
      } as never,
      { findOne: jest.fn() } as never,
      { findOne: jest.fn() } as never,
      {
        findOne: jest.fn().mockResolvedValue(settingsRow),
        create: jest.fn().mockImplementation(x => x),
        save: jest.fn().mockImplementation(async r => Object.assign(settingsRow, r)),
      } as never,
      {
        findOne: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockImplementation(x => x),
        save: jest.fn().mockResolvedValue({}),
      } as never,
    );

    // 1. Invalid UPI ID rejected
    await expect(billing.updateUpiSettings({ upiId: 'invalid-upi' })).rejects.toThrow(BadRequestException);

    // 2. Valid UPI ID saved
    const savedUpi = await billing.updateUpiSettings({ upiId: 'whatsmsg@ybl', payeeName: 'WhatsMsg' });
    expect(savedUpi.upiId).toBe('whatsmsg@ybl');

    // 3. Invalid UTR rejected
    await expect(billing.submitUtr('ws-a', 'WMSG-TEST-001', '12')).rejects.toThrow(BadRequestException);

    // 4. Valid UTR recorded
    const utrRes = await billing.submitUtr('ws-a', 'WMSG-TEST-001', '432198765432');
    expect(utrRes.gatewayStatus).toBe('UTR_SUBMITTED');
    expect(order.bankReference).toBe('432198765432');
    expect(sub.status).toBe(SaasSubscriptionStatus.PENDING_PAYMENT);

    // 5. Admin approves order -> activates subscription
    const first = await billing.approveOrder('ord-1', 'Verified in bank');
    expect(first.activated).toBe(true);
    expect(sub.status).toBe(SaasSubscriptionStatus.ACTIVE);
    expect(order.status).toBe(SaasPaymentOrderStatus.RECONCILED);

    // 6. Duplicate approval is idempotent
    const second = await billing.approveOrder('ord-1');
    expect(second.duplicate).toBe(true);
  });

  it('enforces workspace isolation, OFF feature block, device cap, and monthly cycle on yearly plans', async () => {
    const activeSub = {
      id: 'sub-b',
      workspaceId: 'ws-b',
      planId: 'plan-yearly',
      planVersionId: 'ver-yearly-1',
      status: SaasSubscriptionStatus.ACTIVE,
      startsAt: new Date('2026-01-10T00:00:00Z'),
      expiresAt: new Date('2027-01-10T00:00:00Z'),
      quotaAnchorDay: 10,
      createdAt: new Date('2026-01-10T00:00:00Z'),
    };
    const planVer = {
      id: 'ver-yearly-1',
      deviceLimit: 1,
      monthlySendLimitPerDevice: 100,
      monthlyReceiveLimitPerDevice: 100,
      bulkMessagingEnabled: false,
      bulkMaxRecipients: 0,
      featuresJson: { api_access: true, webhooks: false, chats: true },
      pluginsJson: {},
    };

    const enforcement = new SaasEnforcementService(
      {} as never,
      { findOne: jest.fn().mockResolvedValue(activeSub) } as never,
      { findOne: jest.fn().mockResolvedValue(planVer) } as never,
      {} as never,
      {
        findOne: jest.fn().mockResolvedValue({ id: 'sess-a1', workspaceId: 'ws-a' }),
        count: jest.fn().mockResolvedValue(1),
      } as never,
    );

    // Cross-workspace session access blocked
    await expect(enforcement.assertSessionOwnership('ws-b', 'sess-a1')).rejects.toThrow(ForbiddenException);

    // OFF feature blocked
    await expect(enforcement.assertFeatureEnabled('ws-b', 'webhooks')).rejects.toThrow(ForbiddenException);

    // Device cap enforced
    await expect(enforcement.checkCanCreateDevice('ws-b')).rejects.toThrow(ForbiddenException);

    // Yearly plan still resets monthly on anchorDay=10
    const cycle = enforcement.getCurrentBillingCycle(activeSub as never, new Date('2026-03-15T12:00:00Z'));
    expect(cycle.periodKey).toBe('2026-03-10');
    expect(cycle.cycleEndsAt.toISOString()).toBe('2026-04-10T00:00:00.000Z');
  });
});
