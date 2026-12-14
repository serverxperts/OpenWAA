import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn, Index } from 'typeorm';
import { dateColumnType } from '../../common/utils/column-types';
import { DateTransformer } from '../../common/transformers/date.transformer';

@Entity('saas_device_usage_monthly')
@Index('UQ_saas_device_usage_session_period', ['sessionId', 'periodKey'], { unique: true })
@Index('IDX_saas_device_usage_workspaceId', ['workspaceId'])
export class SaasDeviceUsageMonthly {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 36 })
  workspaceId!: string;

  @Column({ type: 'varchar', length: 36 })
  sessionId!: string;

  @Column({ type: 'varchar', length: 32 })
  periodKey!: string;

  @Column({ type: dateColumnType() })
  cycleStartsAt!: Date;

  @Column({ type: dateColumnType() })
  cycleEndsAt!: Date;

  @Column({ type: 'int', default: 0 })
  sentCount!: number;

  @Column({ type: 'int', default: 0 })
  sentReserved!: number;

  @Column({ type: 'int', default: 0 })
  receivedCount!: number;

  @UpdateDateColumn()
  updatedAt!: Date;
}
