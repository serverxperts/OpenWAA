import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { jsonColumnType, dateColumnType } from '../../common/utils/column-types';
import { DateTransformer } from '../../common/transformers/date.transformer';

export enum SaasPaymentOrderStatus {
  CREATED = 'created',
  PENDING = 'pending',
  OBSERVED_SUCCESS = 'observed_success',
  RECONCILED = 'reconciled',
  FAILED = 'failed',
  EXPIRED = 'expired',
}

@Entity('saas_payment_orders')
@Index('IDX_saas_payment_orders_workspaceId', ['workspaceId'])
export class SaasPaymentOrder {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 36 })
  workspaceId!: string;

  @Column({ type: 'varchar', length: 36, nullable: true })
  subscriptionId!: string | null;

  @Column({ type: 'varchar', length: 36 })
  planId!: string;

  @Column({ type: 'varchar', length: 36 })
  planVersionId!: string;

  @Index('UQ_saas_payment_orders_orderRef', { unique: true })
  @Column({ type: 'varchar', length: 80 })
  orderRef!: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  gatewayPaymentId!: string | null;

  @Column({ type: 'int' })
  amountInr!: number;

  @Column({ type: 'bigint' })
  amountPaise!: string;

  @Column({ type: 'varchar', length: 10, default: 'INR' })
  currency!: string;

  @Column({ type: 'varchar', length: 32, default: SaasPaymentOrderStatus.CREATED })
  status!: SaasPaymentOrderStatus;

  @Column({ type: 'varchar', length: 64, nullable: true })
  gatewayStatus!: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  bankReference!: string | null;

  @Column({ type: 'varchar', length: 1024, nullable: true })
  checkoutUrl!: string | null;

  @Column({ type: dateColumnType(), nullable: true, transformer: DateTransformer })
  paidAt!: Date | null;

  @Column({ type: jsonColumnType(), nullable: true })
  webhookPayloadJson!: Record<string, unknown> | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
