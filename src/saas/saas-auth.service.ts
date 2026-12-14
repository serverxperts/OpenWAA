import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as crypto from 'crypto';
import { Repository } from 'typeorm';
import { SaasUser, SaasUserRole, SaasUserStatus } from './entities/saas-user.entity';
import { SaasWorkspace, SaasWorkspaceStatus } from './entities/saas-workspace.entity';
import { SaasPlan } from './entities/saas-plan.entity';
import { SaasPlanVersion, SaasPlanVersionStatus } from './entities/saas-plan-version.entity';
import { SaasSubscription, SaasSubscriptionStatus } from './entities/saas-subscription.entity';
import { Session } from '../modules/session/entities/session.entity';
import { SaasEnforcementService } from './saas-enforcement.service';

export interface SaasTokenPayload {
  sub: string;
  workspaceId: string;
  role: SaasUserRole;
  exp: number;
}

@Injectable()
export class SaasAuthService {
  constructor(
    @InjectRepository(SaasUser, 'data')
    private readonly userRepo: Repository<SaasUser>,
    @InjectRepository(SaasWorkspace, 'data')
    private readonly workspaceRepo: Repository<SaasWorkspace>,
    @InjectRepository(SaasPlan, 'data')
    private readonly planRepo: Repository<SaasPlan>,
    @InjectRepository(SaasPlanVersion, 'data')
    private readonly planVersionRepo: Repository<SaasPlanVersion>,
    @InjectRepository(SaasSubscription, 'data')
    private readonly subscriptionRepo: Repository<SaasSubscription>,
    @InjectRepository(Session, 'data')
    private readonly sessionRepo: Repository<Session>,
    private readonly enforcement: SaasEnforcementService,
  ) {}

  private getSigningSecret(): string {
    return (
      process.env.SAAS_AUTH_SECRET ||
      process.env.API_KEY_PEPPER ||
      process.env.ADMIN_API_KEY ||
      'whatsmsg-saas-dev-secret-change-me'
    );
  }

  private hashPassword(password: string): string {
    const salt = crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derived}`;
  }

  private verifyPassword(password: string, stored: string): boolean {
    const parts = String(stored || '').split(':');
    if (parts.length !== 2) return false;
    const [salt, expectedHex] = parts;
    const actual = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, 'hex');
    if (actual.length !== expected.length) return false;
    return crypto.timingSafeEqual(actual, expected);
  }

  signSessionToken(user: SaasUser): string {
    const payload: SaasTokenPayload = {
      sub: user.id,
      workspaceId: user.workspaceId,
      role: user.role,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    };
    const body = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
    const sig = crypto.createHmac('sha256', this.getSigningSecret()).update(body).digest('base64url');
    return `${body}.${sig}`;
  }

  verifySessionToken(token: string | undefined | null): SaasTokenPayload | null {
    if (!token || typeof token !== 'string') return null;
    const dot = token.indexOf('.');
    if (dot <= 0) return null;
    const body = token.slice(0, dot);
    const sig = token.slice(dot + 1);
    const expectedSig = crypto.createHmac('sha256', this.getSigningSecret()).update(body).digest('base64url');
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }
    try {
      const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as SaasTokenPayload;
      if (!parsed?.sub || !parsed?.workspaceId || !parsed?.exp || Date.now() > parsed.exp) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  async getPublishedPlans() {
    const plans = await this.planRepo.find({
      where: { isPublic: true },
      order: { sortOrder: 'ASC', createdAt: 'ASC' },
    });

    const out = [];
    for (const plan of plans) {
      if (!plan.currentPublishedVersionId) continue;
      const version = await this.planVersionRepo.findOne({
        where: {
          id: plan.currentPublishedVersionId,
          planId: plan.id,
          status: SaasPlanVersionStatus.PUBLISHED,
        },
      });
      if (!version) continue;
      out.push({
        id: plan.id,
        slug: plan.slug,
        name: plan.name,
        description: plan.description,
        billingPeriod: plan.billingPeriod,
        versionId: version.id,
        versionNumber: version.versionNumber,
        priceInr: version.priceInr,
        deviceLimit: version.deviceLimit,
        monthlySendLimitPerDevice: version.monthlySendLimitPerDevice,
        monthlyReceiveLimitPerDevice: version.monthlyReceiveLimitPerDevice,
        bulkMessagingEnabled: version.bulkMessagingEnabled,
        bulkMaxRecipients: version.bulkMaxRecipients,
        features: version.featuresJson || {},
        plugins: version.pluginsJson || {},
        publishedAt: version.publishedAt,
      });
    }
    return out;
  }

  async signup(input: {
    name?: string;
    email?: string;
    businessName?: string;
    phone?: string;
    password?: string;
    planSlug?: string;
  }) {
    const name = String(input.name || '').trim();
    const email = String(input.email || '').trim().toLowerCase();
    const businessName = String(input.businessName || '').trim();
    const phone = input.phone ? String(input.phone).trim() : null;
    const password = String(input.password || '');

    if (name.length < 2) {
      throw new BadRequestException('Full name must be at least 2 characters.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      throw new BadRequestException('Valid email address is required.');
    }
    if (password.length < 8) {
      throw new BadRequestException('Password must be at least 8 characters.');
    }

    const existing = await this.userRepo.findOne({ where: { email } });
    if (existing) {
      throw new ConflictException('An account with this email already exists.');
    }

    const slugBase =
      (businessName || name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 40) || 'workspace';
    const workspace = await this.workspaceRepo.save(
      this.workspaceRepo.create({
        name: businessName || `${name}'s Workspace`,
        slug: `${slugBase}-${crypto.randomBytes(3).toString('hex')}`,
        ownerUserId: null,
        isDefaultOperator: false,
        status: SaasWorkspaceStatus.ACTIVE,
      }),
    );

    const verifyToken = crypto.randomBytes(24).toString('hex');
    const user = await this.userRepo.save(
      this.userRepo.create({
        workspaceId: workspace.id,
        name,
        email,
        businessName: businessName || name,
        phone,
        passwordHash: this.hashPassword(password),
        role: SaasUserRole.CUSTOMER,
        emailVerified: false,
        emailVerifyToken: verifyToken,
        emailVerifyExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        status: SaasUserStatus.PENDING_VERIFICATION,
      }),
    );

    workspace.ownerUserId = user.id;
    await this.workspaceRepo.save(workspace);

    if (input.planSlug) {
      const plan = await this.planRepo.findOne({ where: { slug: String(input.planSlug).trim(), isPublic: true } });
      if (plan?.currentPublishedVersionId) {
        const version = await this.planVersionRepo.findOne({
          where: { id: plan.currentPublishedVersionId, status: SaasPlanVersionStatus.PUBLISHED },
        });
        if (version) {
          await this.subscriptionRepo.save(
            this.subscriptionRepo.create({
              workspaceId: workspace.id,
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
      }
    }

    return {
      userId: user.id,
      workspaceId: workspace.id,
      email: user.email,
      emailVerified: false,
      verificationToken: verifyToken,
      verifyUrl: `/verify-email?token=${encodeURIComponent(verifyToken)}`,
      message: 'Account created. Please verify your email address before signing in.',
    };
  }

  async verifyEmail(token: string) {
    const cleanToken = String(token || '').trim();
    if (!cleanToken) {
      throw new BadRequestException('Verification token is required.');
    }

    const user = await this.userRepo.findOne({ where: { emailVerifyToken: cleanToken } });
    if (!user) {
      throw new BadRequestException('Invalid or already used verification token.');
    }
    if (user.emailVerifyExpiresAt && Date.now() > user.emailVerifyExpiresAt.getTime()) {
      throw new BadRequestException('Verification token has expired. Please request a new one.');
    }

    user.emailVerified = true;
    user.emailVerifyToken = null;
    user.emailVerifyExpiresAt = null;
    user.status = SaasUserStatus.ACTIVE;
    await this.userRepo.save(user);

    const sessionToken = this.signSessionToken(user);
    return {
      verified: true,
      sessionToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        businessName: user.businessName,
        workspaceId: user.workspaceId,
        role: user.role,
      },
    };
  }

  async resendVerification(emailRaw: string) {
    const email = String(emailRaw || '').trim().toLowerCase();
    const user = await this.userRepo.findOne({ where: { email } });
    if (!user) {
      return { sent: true, message: 'If the email exists, a verification link has been issued.' };
    }
    if (user.emailVerified) {
      return { sent: true, alreadyVerified: true, message: 'Email is already verified.' };
    }
    const token = crypto.randomBytes(24).toString('hex');
    user.emailVerifyToken = token;
    user.emailVerifyExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await this.userRepo.save(user);
    return {
      sent: true,
      verificationToken: token,
      verifyUrl: `/verify-email?token=${encodeURIComponent(token)}`,
      message: 'Verification link generated.',
    };
  }

  async login(emailRaw: string, password: string) {
    const email = String(emailRaw || '').trim().toLowerCase();
    const user = await this.userRepo.findOne({ where: { email } });
    if (!user || !this.verifyPassword(String(password || ''), user.passwordHash)) {
      throw new UnauthorizedException('Invalid email or password.');
    }
    if (user.status === SaasUserStatus.SUSPENDED) {
      throw new ForbiddenException('This workspace account is suspended.');
    }
    if (!user.emailVerified) {
      throw new ForbiddenException({
        code: 'EMAIL_NOT_VERIFIED',
        message: 'Please verify your email address before signing in.',
      });
    }

    const sessionToken = this.signSessionToken(user);
    return {
      sessionToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        businessName: user.businessName,
        workspaceId: user.workspaceId,
        role: user.role,
      },
    };
  }

  async getMe(payload: SaasTokenPayload) {
    const user = await this.userRepo.findOne({ where: { id: payload.sub, workspaceId: payload.workspaceId } });
    if (!user) throw new UnauthorizedException('Account not found.');

    const workspace = await this.workspaceRepo.findOne({ where: { id: user.workspaceId } });
    const subscription = await this.subscriptionRepo.findOne({
      where: { workspaceId: user.workspaceId },
      order: { createdAt: 'DESC' },
    });

    let plan: SaasPlan | null = null;
    let planVersion: SaasPlanVersion | null = null;
    if (subscription) {
      plan = await this.planRepo.findOne({ where: { id: subscription.planId } });
      planVersion = await this.planVersionRepo.findOne({ where: { id: subscription.planVersionId } });
    }

    const usageSummary = await this.enforcement.getWorkspaceUsageSummary(user.workspaceId);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        businessName: user.businessName,
        phone: user.phone,
        role: user.role,
        emailVerified: user.emailVerified,
      },
      workspace: workspace
        ? {
            id: workspace.id,
            name: workspace.name,
            slug: workspace.slug,
            status: workspace.status,
            isDefaultOperator: workspace.isDefaultOperator,
          }
        : null,
      subscription: subscription
        ? {
            id: subscription.id,
            status: subscription.status,
            startsAt: subscription.startsAt,
            expiresAt: subscription.expiresAt,
            quotaAnchorDay: subscription.quotaAnchorDay,
            plan: plan
              ? {
                  id: plan.id,
                  slug: plan.slug,
                  name: plan.name,
                  billingPeriod: plan.billingPeriod,
                }
              : null,
            planVersion: planVersion
              ? {
                  id: planVersion.id,
                  versionNumber: planVersion.versionNumber,
                  priceInr: planVersion.priceInr,
                  deviceLimit: planVersion.deviceLimit,
                  monthlySendLimitPerDevice: planVersion.monthlySendLimitPerDevice,
                  monthlyReceiveLimitPerDevice: planVersion.monthlyReceiveLimitPerDevice,
                  bulkMessagingEnabled: planVersion.bulkMessagingEnabled,
                  bulkMaxRecipients: planVersion.bulkMaxRecipients,
                  features: planVersion.featuresJson || {},
                  plugins: planVersion.pluginsJson || {},
                }
              : null,
          }
        : null,
      usage: usageSummary,
    };
  }
}
