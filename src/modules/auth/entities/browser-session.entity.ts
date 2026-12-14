import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';
import { mainDateColumnType } from '../../../common/utils/column-types';

@Entity('browser_sessions')
@Index('UQ_browser_sessions_tokenHash', ['tokenHash'], { unique: true })
@Index('IDX_browser_sessions_apiKeyId', ['apiKeyId'])
@Index('IDX_browser_sessions_expiresAt', ['expiresAt'])
export class BrowserSession {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 64 })
  tokenHash!: string;

  @Column({ type: 'varchar', length: 36 })
  apiKeyId!: string;

  @Column({ type: 'varchar', length: 36, nullable: true })
  workspaceId!: string | null;

  @Column({ type: 'varchar', length: 36, nullable: true })
  userId!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @Column({ type: mainDateColumnType() })
  expiresAt!: Date;

  @Column({ type: mainDateColumnType(), nullable: true })
  revokedAt!: Date | null;
}
