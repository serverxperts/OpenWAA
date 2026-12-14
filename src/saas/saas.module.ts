import { Global, Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SaasWorkspace } from './entities/saas-workspace.entity';
import { SaasUser } from './entities/saas-user.entity';
import { SaasPlan } from './entities/saas-plan.entity';
import { SaasPlanVersion } from './entities/saas-plan-version.entity';
import { SaasSubscription } from './entities/saas-subscription.entity';
import { SaasPaymentOrder } from './entities/saas-payment-order.entity';
import { SaasDeviceUsageMonthly } from './entities/saas-device-usage.entity';
import { Session } from '../modules/session/entities/session.entity';
import { SaasService } from './saas.service';
import { SaasAuthService } from './saas-auth.service';
import { SaasPublicController } from './saas-public.controller';
import { SaasPlansService } from './saas-plans.service';
import { SaasAdminController } from './saas-admin.controller';
import { SaasEnforcementService } from './saas-enforcement.service';
import { SaasEnforcementGuard } from './saas-enforcement.guard';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature(
      [
        SaasWorkspace,
        SaasUser,
        SaasPlan,
        SaasPlanVersion,
        SaasSubscription,
        SaasPaymentOrder,
        SaasDeviceUsageMonthly,
        Session,
      ],
      'data',
    ),
  ],
  controllers: [SaasPublicController, SaasAdminController],
  providers: [
    SaasService,
    SaasAuthService,
    SaasPlansService,
    SaasEnforcementService,
    { provide: APP_GUARD, useClass: SaasEnforcementGuard },
  ],
  exports: [SaasService, SaasAuthService, SaasPlansService, SaasEnforcementService, TypeOrmModule],
})
export class SaasModule {}
