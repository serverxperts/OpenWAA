import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SaasWorkspace } from './entities/saas-workspace.entity';
import { SaasUser } from './entities/saas-user.entity';
import { SaasPlan } from './entities/saas-plan.entity';
import { SaasPlanVersion } from './entities/saas-plan-version.entity';
import { SaasSubscription } from './entities/saas-subscription.entity';
import { SaasPaymentOrder } from './entities/saas-payment-order.entity';
import { SaasDeviceUsageMonthly } from './entities/saas-device-usage.entity';
import { SaasService } from './saas.service';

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
      ],
      'data',
    ),
  ],
  providers: [SaasService],
  exports: [SaasService, TypeOrmModule],
})
export class SaasModule {}
