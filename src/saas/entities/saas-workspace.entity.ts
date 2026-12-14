import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';

export enum SaasWorkspaceStatus {
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
}

@Entity('saas_workspaces')
export class SaasWorkspace {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Index('UQ_saas_workspaces_slug', { unique: true })
  @Column({ type: 'varchar', length: 120 })
  slug!: string;

  @Column({ type: 'varchar', length: 36, nullable: true })
  ownerUserId!: string | null;

  @Column({ type: 'boolean', default: false })
  isDefaultOperator!: boolean;

  @Column({ type: 'varchar', length: 24, default: SaasWorkspaceStatus.ACTIVE })
  status!: SaasWorkspaceStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
