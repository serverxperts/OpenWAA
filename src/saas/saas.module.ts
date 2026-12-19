import { forwardRef, Global, Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SaasWorkspace } from './entities/saas-workspace.entity';
import { SaasUser } from './entities/saas-user.entity';
import { SaasPlan } from './entities/saas-plan.entity';
import { SaasPlanVersion } from './entities/saas-plan-version.entity';
import { SaasSubscription } from './entities/saas-subscription.entity';
import { SaasPaymentOrder } from './entities/saas-payment-order.entity';
import { SaasDeviceUsageMonthly } from './entities/saas-device-usage.entity';
import { SaasBillingSettings } from './entities/saas-billing-settings.entity';
import { SaasSiteSettings } from './entities/saas-site-settings.entity';
import { Session } from '../modules/session/entities/session.entity';
import { ApiKey } from '../modules/auth/entities/api-key.entity';
import { SaasService } from './saas.service';
import { SaasAuthService } from './saas-auth.service';
import { SaasPublicController } from './saas-public.controller';
import { SaasPortalController } from './saas-portal.controller';
import { SaasPlansService } from './saas-plans.service';
import { SaasAdminController } from './saas-admin.controller';
import { SaasEnforcementService } from './saas-enforcement.service';
import { SaasEnforcementGuard } from './saas-enforcement.guard';
import { SaasBillingService } from './saas-billing.service';
import { SaasThemeService } from './saas-theme.service';
import { SessionModule } from '../modules/session/session.module';
import { MessageModule } from '../modules/message/message.module';
import { WebhookModule } from '../modules/webhook/webhook.module';
import { ContactModule } from '../modules/contact/contact.module';
import { TemplateModule } from '../modules/template/template.module';

@Global()
@Module({
  imports: [
    forwardRef(() => SessionModule),
    forwardRef(() => MessageModule),
    forwardRef(() => WebhookModule),
    forwardRef(() => ContactModule),
    forwardRef(() => TemplateModule),
    TypeOrmModule.forFeature(
      [
        SaasWorkspace,
        SaasUser,
        SaasPlan,
        SaasPlanVersion,
        SaasSubscription,
        SaasPaymentOrder,
        SaasDeviceUsageMonthly,
        SaasBillingSettings,
        SaasSiteSettings,
        Session,
      ],
      'data',
    ),
    TypeOrmModule.forFeature([ApiKey], 'main'),
  ],
  controllers: [SaasPublicController, SaasPortalController, SaasAdminController],
  providers: [
    SaasService,
    SaasAuthService,
    SaasPlansService,
    SaasEnforcementService,
    SaasBillingService,
    SaasThemeService,
    { provide: APP_GUARD, useClass: SaasEnforcementGuard },
  ],
  exports: [SaasService, SaasAuthService, SaasPlansService, SaasEnforcementService, SaasBillingService, SaasThemeService, TypeOrmModule],
})
export class SaasModule {}
