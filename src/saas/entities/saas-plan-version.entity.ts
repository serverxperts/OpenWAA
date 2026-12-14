import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';
import { jsonColumnType, dateColumnType } from '../../common/utils/column-types';
import { DateTransformer } from '../../common/transformers/date.transformer';

export enum SaasPlanVersionStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

@Entity('saas_plan_versions')
@Index('IDX_saas_plan_versions_planId', ['planId'])
export class SaasPlanVersion {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 36 })
  planId!: string;

  @Column({ type: 'int', default: 1 })
  versionNumber!: number;

  @Column({ type: 'varchar', length: 24, default: SaasPlanVersionStatus.DRAFT })
  status!: SaasPlanVersionStatus;

  @Column({ type: 'int', default: 0 })
  priceInr!: number;

  @Column({ type: 'int', default: 1 })
  deviceLimit!: number;

  @Column({ type: 'int', default: 1000 })
  monthlySendLimitPerDevice!: number;

  @Column({ type: 'int', default: 1000 })
  monthlyReceiveLimitPerDevice!: number;

  @Column({ type: 'boolean', default: false })
  bulkMessagingEnabled!: boolean;

  @Column({ type: 'int', default: 0 })
  bulkMaxRecipients!: number;

  @Column({ type: jsonColumnType(), default: '{}' })
  featuresJson!: Record<string, boolean>;

  @Column({ type: jsonColumnType(), default: '{}' })
  pluginsJson!: Record<string, boolean>;

  @Column({ type: dateColumnType(), nullable: true, transformer: DateTransformer })
  publishedAt!: Date | null;

  @CreateDateColumn()
  createdAt!: Date;
}
