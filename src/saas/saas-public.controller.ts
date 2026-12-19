import { Body, Controller, Get, Post, Query, Req, Res, UnauthorizedException } from '@nestjs/common';
import type { Request, Response } from 'express';
import { Public } from '../modules/auth/decorators/auth.decorators';
import { SaasAuthService } from './saas-auth.service';
import { SaasEnforcementService } from './saas-enforcement.service';
import { SaasBillingService } from './saas-billing.service';
import { SaasThemeService } from './saas-theme.service';

export const SAAS_COOKIE_NAME = 'whatsmsg_saas_token';

export function extractSaasToken(req: Request): string | null {
  const authHeader = req.headers['authorization'];
  if (typeof authHeader === 'string' && authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookieHeader = req.headers['cookie'];
  if (typeof cookieHeader === 'string') {
    for (const part of cookieHeader.split(';')) {
      const idx = part.indexOf('=');
      if (idx > 0 && part.slice(0, idx).trim() === SAAS_COOKIE_NAME) {
        return decodeURIComponent(part.slice(idx + 1).trim());
      }
    }
  }
  return null;
}

@Controller('saas')
export class SaasPublicController {
  constructor(
    private readonly saasAuth: SaasAuthService,
    private readonly enforcement: SaasEnforcementService,
    private readonly billing: SaasBillingService,
    private readonly themeService: SaasThemeService,
  ) {}

  @Public()
  @Get('public/theme')
  async getPublicTheme(@Res({ passthrough: true }) res: Response) {
    res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    return this.themeService.getPublicTheme();
  }

  @Public()
  @Get('public/plans')
  async getPublicPlans() {
    const plans = await this.saasAuth.getPublishedPlans();
    return { plans };
  }

  @Public()
  @Post('auth/signup')
  async signup(
    @Body()
    body: {
      name?: string;
      email?: string;
      businessName?: string;
      phone?: string;
      password?: string;
      planSlug?: string;
    },
  ) {
    return this.saasAuth.signup(body || {});
  }

  @Public()
  @Get('auth/verify-email')
  async verifyEmail(@Query('token') token: string, @Res({ passthrough: true }) res: Response) {
    const result = await this.saasAuth.verifyEmail(token);
    res.cookie(SAAS_COOKIE_NAME, result.sessionToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });
    return result;
  }

  @Public()
  @Post('auth/resend-verification')
  async resendVerification(@Body() body: { email?: string }) {
    return this.saasAuth.resendVerification(body?.email || '');
  }

  @Public()
  @Post('auth/login')
  async login(
    @Body() body: { email?: string; password?: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.saasAuth.login(body?.email || '', body?.password || '');
    res.cookie(SAAS_COOKIE_NAME, result.sessionToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });
    return result;
  }

  @Public()
  @Post('auth/logout')
  async logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(SAAS_COOKIE_NAME, { path: '/' });
    return { ok: true };
  }

  @Public()
  @Get('me')
  async me(@Req() req: Request) {
    const token = extractSaasToken(req);
    const payload = this.saasAuth.verifySessionToken(token);
    if (!payload) {
      throw new UnauthorizedException('Please sign in to your WhatsMsg customer account.');
    }
    return this.saasAuth.getMe(payload);
  }

  @Public()
  @Get('usage')
  async usage(@Req() req: Request) {
    const token = extractSaasToken(req);
    const payload = this.saasAuth.verifySessionToken(token);
    if (!payload) {
      throw new UnauthorizedException('Please sign in to your WhatsMsg customer account.');
    }
    return this.enforcement.getWorkspaceUsageSummary(payload.workspaceId);
  }

  @Public()
  @Post('billing/checkout')
  async createCheckout(@Req() req: Request, @Body() body: { planSlug?: string }) {
    const token = extractSaasToken(req);
    const payload = this.saasAuth.verifySessionToken(token);
    if (!payload) {
      throw new UnauthorizedException('Please sign in to your WhatsMsg customer account.');
    }
    return this.billing.createCheckoutOrder(payload.workspaceId, body?.planSlug || '');
  }

  @Public()
  @Get('billing/history')
  async billingHistory(@Req() req: Request) {
    const token = extractSaasToken(req);
    const payload = this.saasAuth.verifySessionToken(token);
    if (!payload) {
      throw new UnauthorizedException('Please sign in to your WhatsMsg customer account.');
    }
    return this.billing.getBillingHistory(payload.workspaceId);
  }

  @Public()
  @Post('api-keys/rotate')
  async rotateApiKey(@Req() req: Request) {
    const token = extractSaasToken(req);
    const payload = this.saasAuth.verifySessionToken(token);
    if (!payload) {
      throw new UnauthorizedException('Please sign in to your WhatsMsg customer account.');
    }
    return this.billing.rotateWorkspaceApiKey(payload.workspaceId);
  }

  @Public()
  @Post('billing/submit-utr')
  async submitUtr(@Req() req: Request, @Body() body: { orderRef?: string; utr?: string }) {
    const token = extractSaasToken(req);
    const payload = this.saasAuth.verifySessionToken(token);
    if (!payload) {
      throw new UnauthorizedException('Please sign in to your WhatsMsg customer account.');
    }
    return this.billing.submitUtr(payload.workspaceId, body?.orderRef || '', body?.utr || '');
  }
}
