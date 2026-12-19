import { Entity, Column, PrimaryColumn, UpdateDateColumn } from 'typeorm';

@Entity('saas_site_settings')
export class SaasSiteSettings {
  @PrimaryColumn({ type: 'varchar', length: 32, default: 'global' })
  id!: string;

  @Column({ type: 'varchar', length: 40, default: 'default' })
  activeTheme!: string;

  @Column({ type: 'boolean', default: true })
  themeEnabled!: boolean;

  @Column({ type: 'varchar', length: 140, default: '' })
  bannerMessage!: string;

  @Column({ type: 'varchar', length: 16, default: '' })
  scheduledStart!: string;

  @Column({ type: 'varchar', length: 16, default: '' })
  scheduledEnd!: string;

  @UpdateDateColumn()
  updatedAt!: Date;
}
