import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CapabilityAgnostic, RequireRole } from '../modules/auth/decorators/auth.decorators';
import { ApiKeyRole } from '../modules/auth/entities/api-key.entity';
import { SaasPlansService, type SavePlanDto } from './saas-plans.service';
import { SaasBillingService } from './saas-billing.service';
import { SaasThemeService, type SaveThemeDto } from './saas-theme.service';

@RequireRole(ApiKeyRole.ADMIN)
@CapabilityAgnostic()
@Controller('saas/admin')
export class SaasAdminController {
  constructor(
    private readonly plansService: SaasPlansService,
    private readonly billingService: SaasBillingService,
    private readonly themeService: SaasThemeService,
  ) {}

  @Post('theme')
  async manageTheme(@Body() body: SaveThemeDto) {
    return this.themeService.handleAdminTheme(body || { action: 'get' });
  }

  @Get('catalog')
  getCatalog() {
    return this.plansService.getCatalog();
  }

  @Get('plans')
  async listPlans() {
    const items = await this.plansService.listPlansWithVersions();
    return { plans: items };
  }

  @Post('plans')
  async createPlan(@Body() body: SavePlanDto) {
    return this.plansService.createPlan(body);
  }

  @Put('plans/:id/draft')
  async saveDraft(@Param('id') id: string, @Body() body: Partial<SavePlanDto>) {
    return this.plansService.saveDraft(id, body);
  }

  @Post('plans/:id/preview')
  async previewPlan(@Param('id') id: string) {
    return this.plansService.previewPlan(id);
  }

  @Post('plans/:id/publish')
  async publishPlan(@Param('id') id: string, @Body() body: { isPublic?: boolean }) {
    return this.plansService.publishPlan(id, body?.isPublic !== false);
  }

  @Delete('plans/:id')
  async deletePlan(@Param('id') id: string) {
    return this.plansService.deletePlan(id);
  }

  @Get('subscriptions')
  async listSubscriptions() {
    const subscriptions = await this.plansService.listCustomerSubscriptions();
    return { subscriptions };
  }

  @Put('subscriptions/:id/plan')
  async changeSubscriptionPlan(
    @Param('id') id: string,
    @Body() body: { planId?: string; resetValidity?: boolean },
  ) {
    if (!body?.planId) {
      throw new BadRequestException('planId is required.');
    }
    return this.plansService.changeSubscriptionPlan(id, body.planId, Boolean(body.resetValidity));
  }

  @Get('upi-settings')
  async getUpiSettings() {
    return this.billingService.getUpiSettings();
  }

  @Put('upi-settings')
  async updateUpiSettings(@Body() body: { upiId?: string; payeeName?: string; instructions?: string }) {
    return this.billingService.updateUpiSettings(body || {});
  }

  @Get('orders')
  async listOrders() {
    const orders = await this.billingService.listAdminOrders();
    return { orders };
  }

  @Post('orders/:id/approve')
  async approveOrder(@Param('id') id: string, @Body() body: { note?: string }) {
    return this.billingService.approveOrder(id, body?.note);
  }

  @Post('orders/:id/reject')
  async rejectOrder(@Param('id') id: string, @Body() body: { reason?: string }) {
    return this.billingService.rejectOrder(id, body?.reason);
  }
}
