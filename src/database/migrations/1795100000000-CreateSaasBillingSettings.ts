import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSaasBillingSettings1795100000000 implements MigrationInterface {
  name = 'CreateSaasBillingSettings1795100000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const isPg = queryRunner.connection.options.type === 'postgres';
    const tsType = isPg ? 'timestamp with time zone' : 'datetime';
    const nowExpr = 'CURRENT_TIMESTAMP';

    if (!(await queryRunner.hasTable('saas_billing_settings'))) {
      await queryRunner.query(`
        CREATE TABLE "saas_billing_settings" (
          "id" varchar(32) NOT NULL DEFAULT 'default',
          "upiId" varchar(120) NOT NULL DEFAULT '',
          "payeeName" varchar(120) NOT NULL DEFAULT 'WhatsMsg',
          "instructions" text NOT NULL DEFAULT '',
          "updatedAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          CONSTRAINT "PK_saas_billing_settings_id" PRIMARY KEY ("id")
        )
      `);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "saas_billing_settings"`);
  }
}
