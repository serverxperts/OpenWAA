import { Module } from '@nestjs/common';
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
  providers: [SaasService, SaasAuthService, SaasPlansService],
  exports: [SaasService, SaasAuthService, SaasPlansService, TypeOrmModule],
})
export class SaasModule {}
