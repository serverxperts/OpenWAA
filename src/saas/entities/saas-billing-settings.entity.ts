import { Entity, Column, PrimaryColumn, UpdateDateColumn } from 'typeorm';

@Entity('saas_billing_settings')
export class SaasBillingSettings {
  @PrimaryColumn({ type: 'varchar', length: 32, default: 'default' })
  id!: string;

  @Column({ type: 'varchar', length: 120, default: '' })
  upiId!: string;

  @Column({ type: 'varchar', length: 120, default: 'WhatsMsg' })
  payeeName!: string;

  @Column({ type: 'text', default: '' })
  instructions!: string;

  @UpdateDateColumn()
  updatedAt!: Date;
}
