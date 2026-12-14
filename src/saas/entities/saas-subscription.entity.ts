import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { dateColumnType } from '../../common/utils/column-types';
import { DateTransformer } from '../../common/transformers/date.transformer';

export enum SaasSubscriptionStatus {
  PENDING_PAYMENT = 'pending_payment',
  ACTIVE = 'active',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
}

@Entity('saas_subscriptions')
@Index('IDX_saas_subscriptions_workspaceId', ['workspaceId'])
export class SaasSubscription {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 36 })
  workspaceId!: string;

  @Column({ type: 'varchar', length: 36 })
  planId!: string;

  @Column({ type: 'varchar', length: 36 })
  planVersionId!: string;

  @Column({ type: 'varchar', length: 24, default: SaasSubscriptionStatus.PENDING_PAYMENT })
  status!: SaasSubscriptionStatus;

  @Column({ type: dateColumnType(), nullable: true, transformer: DateTransformer })
  startsAt!: Date | null;

  @Column({ type: dateColumnType(), nullable: true, transformer: DateTransformer })
  expiresAt!: Date | null;

  @Column({ type: 'int', default: 1 })
  quotaAnchorDay!: number;

  @Column({ type: 'varchar', length: 36, nullable: true })
  lastOrderId!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
