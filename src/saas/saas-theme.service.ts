import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SaasSiteSettings } from './entities/saas-site-settings.entity';
import {
  FESTIVAL_THEME_IDS,
  type FestivalThemeId,
  resolveEffectiveTheme,
  type SiteThemeConfig,
} from './festival-themes';

export interface SaveThemeDto {
  action?: 'get' | 'save';
  active_theme?: string;
  theme_enabled?: boolean;
  banner_message?: string;
  scheduled_start?: string;
  scheduled_end?: string;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

@Injectable()
export class SaasThemeService {
  private tableEnsured = false;

  constructor(
    @InjectRepository(SaasSiteSettings, 'data')
    private readonly repo: Repository<SaasSiteSettings>,
  ) {}

  private async ensureTable(): Promise<void> {
    if (this.tableEnsured) return;
    const isPg = this.repo.manager.connection.options.type === 'postgres';
    const tsType = isPg ? 'timestamp with time zone' : 'datetime';
    const boolDefault = isPg ? 'true' : '1';
    await this.repo.query(`
      CREATE TABLE IF NOT EXISTS "saas_site_settings" (
        "id" varchar(32) NOT NULL DEFAULT 'global' PRIMARY KEY,
        "activeTheme" varchar(40) NOT NULL DEFAULT 'default',
        "themeEnabled" boolean NOT NULL DEFAULT ${boolDefault},
        "bannerMessage" varchar(140) NOT NULL DEFAULT '',
        "scheduledStart" varchar(16) NOT NULL DEFAULT '',
        "scheduledEnd" varchar(16) NOT NULL DEFAULT '',
        "updatedAt" ${tsType} NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
    this.tableEnsured = true;
  }

  private async ensureRow(): Promise<SaasSiteSettings> {
    await this.ensureTable();
    let row = await this.repo.findOne({ where: { id: 'global' } });
    if (!row) {
      row = this.repo.create({
        id: 'global',
        activeTheme: 'default',
        themeEnabled: true,
        bannerMessage: '',
        scheduledStart: '',
        scheduledEnd: '',
      });
      await this.repo.save(row);
    }
    return row;
  }

  private toResponse(row: SaasSiteSettings) {
    const activeTheme = (FESTIVAL_THEME_IDS as readonly string[]).includes(row.activeTheme)
      ? (row.activeTheme as FestivalThemeId)
      : 'default';
    const cfg: SiteThemeConfig = {
      active_theme: activeTheme,
      theme_enabled: Boolean(row.themeEnabled),
      banner_message: String(row.bannerMessage || '').slice(0, 140),
      scheduled_start: String(row.scheduledStart || ''),
      scheduled_end: String(row.scheduledEnd || ''),
      updated_at: row.updatedAt ? new Date(row.updatedAt).getTime() : Date.now(),
    };
    const resolved = resolveEffectiveTheme(cfg);
    return {
      ...cfg,
      ...resolved,
    };
  }

  async getPublicTheme() {
    const row = await this.ensureRow();
    return this.toResponse(row);
  }

  async handleAdminTheme(dto: SaveThemeDto) {
    if (!dto || dto.action === 'get' || !dto.action) {
      return this.getPublicTheme();
    }
    if (dto.action !== 'save') {
      throw new BadRequestException('Invalid action. Expected "get" or "save".');
    }

    const row = await this.ensureRow();

    if (dto.active_theme !== undefined) {
      const candidate = String(dto.active_theme).trim();
      if (!(FESTIVAL_THEME_IDS as readonly string[]).includes(candidate)) {
        throw new BadRequestException(`Invalid active_theme "${candidate}".`);
      }
      row.activeTheme = candidate;
    }

    if (dto.theme_enabled !== undefined) {
      if (typeof dto.theme_enabled !== 'boolean') {
        throw new BadRequestException('theme_enabled must be a boolean.');
      }
      row.themeEnabled = dto.theme_enabled;
    }

    if (dto.banner_message !== undefined) {
      row.bannerMessage = String(dto.banner_message).trim().slice(0, 140);
    }

    if (dto.scheduled_start !== undefined) {
      const s = String(dto.scheduled_start).trim();
      if (s && !DATE_RE.test(s)) {
        throw new BadRequestException('scheduled_start must be YYYY-MM-DD.');
      }
      row.scheduledStart = s;
    }

    if (dto.scheduled_end !== undefined) {
      const e = String(dto.scheduled_end).trim();
      if (e && !DATE_RE.test(e)) {
        throw new BadRequestException('scheduled_end must be YYYY-MM-DD.');
      }
      row.scheduledEnd = e;
    }

    if (row.scheduledStart && row.scheduledEnd && row.scheduledEnd < row.scheduledStart) {
      throw new BadRequestException('scheduled_end cannot be earlier than scheduled_start.');
    }

    const saved = await this.repo.save(row);
    return this.toResponse(saved);
  }
}
