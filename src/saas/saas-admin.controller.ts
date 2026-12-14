import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { CapabilityAgnostic, RequireRole } from '../modules/auth/decorators/auth.decorators';
import { ApiKeyRole } from '../modules/auth/entities/api-key.entity';
import { SaasPlansService, type SavePlanDto } from './saas-plans.service';

@RequireRole(ApiKeyRole.ADMIN)
@CapabilityAgnostic()
@Controller('saas/admin')
export class SaasAdminController {
  constructor(private readonly plansService: SaasPlansService) {}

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

  @Get('subscriptions')
  async listSubscriptions() {
    const subscriptions = await this.plansService.listCustomerSubscriptions();
    return { subscriptions };
  }
}
