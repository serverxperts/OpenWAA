import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSaasSiteSettings1795200000000 implements MigrationInterface {
  name = 'CreateSaasSiteSettings1795200000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const isPg = queryRunner.connection.options.type === 'postgres';
    const tsType = isPg ? 'timestamp with time zone' : 'datetime';
    const boolDefault = isPg ? 'true' : '1';

    if (!(await queryRunner.hasTable('saas_site_settings'))) {
      await queryRunner.query(`
        CREATE TABLE "saas_site_settings" (
          "id" varchar(32) NOT NULL DEFAULT 'global',
          "activeTheme" varchar(40) NOT NULL DEFAULT 'default',
          "themeEnabled" boolean NOT NULL DEFAULT ${boolDefault},
          "bannerMessage" varchar(140) NOT NULL DEFAULT '',
          "scheduledStart" varchar(16) NOT NULL DEFAULT '',
          "scheduledEnd" varchar(16) NOT NULL DEFAULT '',
          "updatedAt" ${tsType} NOT NULL DEFAULT CURRENT_TIMESTAMP,
          CONSTRAINT "PK_saas_site_settings_id" PRIMARY KEY ("id")
        )
      `);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "saas_site_settings"`);
  }
}
