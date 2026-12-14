import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { dateColumnType } from '../../common/utils/column-types';
import { DateTransformer } from '../../common/transformers/date.transformer';

export enum SaasUserRole {
  SUPER_ADMIN = 'super_admin',
  CUSTOMER = 'customer',
}

export enum SaasUserStatus {
  PENDING_VERIFICATION = 'pending_verification',
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
}

@Entity('saas_users')
export class SaasUser {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index('IDX_saas_users_workspaceId')
  @Column({ type: 'varchar', length: 36 })
  workspaceId!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Index('UQ_saas_users_email', { unique: true })
  @Column({ type: 'varchar', length: 190 })
  email!: string;

  @Column({ type: 'varchar', length: 150, default: '' })
  businessName!: string;

  @Column({ type: 'varchar', length: 30, nullable: true })
  phone!: string | null;

  @Column({ type: 'varchar', length: 255 })
  passwordHash!: string;

  @Column({ type: 'varchar', length: 24, default: SaasUserRole.CUSTOMER })
  role!: SaasUserRole;

  @Column({ type: 'boolean', default: false })
  emailVerified!: boolean;

  @Column({ type: 'varchar', length: 128, nullable: true })
  emailVerifyToken!: string | null;

  @Column({ type: dateColumnType(), nullable: true, transformer: DateTransformer })
  emailVerifyExpiresAt!: Date | null;

  @Column({ type: 'varchar', length: 32, default: SaasUserStatus.PENDING_VERIFICATION })
  status!: SaasUserStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
