import { MigrationInterface, QueryRunner } from 'typeorm';
import { DEFAULT_OPERATOR_WORKSPACE_ID } from '../../saas/saas.constants';

export class AddWorkspaceIdToAuthTables1795000000000 implements MigrationInterface {
  name = 'AddWorkspaceIdToAuthTables1795000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    if ((await queryRunner.hasTable('api_keys')) && !(await queryRunner.hasColumn('api_keys', 'workspaceId'))) {
      await queryRunner.query(`ALTER TABLE "api_keys" ADD COLUMN "workspaceId" varchar(36)`);
      await queryRunner.query(
        `UPDATE "api_keys" SET "workspaceId" = '${DEFAULT_OPERATOR_WORKSPACE_ID}' WHERE "workspaceId" IS NULL`,
      );
    }

    if (await queryRunner.hasTable('browser_sessions')) {
      if (!(await queryRunner.hasColumn('browser_sessions', 'workspaceId'))) {
        await queryRunner.query(`ALTER TABLE "browser_sessions" ADD COLUMN "workspaceId" varchar(36)`);
        await queryRunner.query(
          `UPDATE "browser_sessions" SET "workspaceId" = '${DEFAULT_OPERATOR_WORKSPACE_ID}' WHERE "workspaceId" IS NULL`,
        );
      }
      if (!(await queryRunner.hasColumn('browser_sessions', 'userId'))) {
        await queryRunner.query(`ALTER TABLE "browser_sessions" ADD COLUMN "userId" varchar(36)`);
      }
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    if (await queryRunner.hasTable('browser_sessions')) {
      if (await queryRunner.hasColumn('browser_sessions', 'userId')) {
        await queryRunner.query(`ALTER TABLE "browser_sessions" DROP COLUMN "userId"`);
      }
      if (await queryRunner.hasColumn('browser_sessions', 'workspaceId')) {
        await queryRunner.query(`ALTER TABLE "browser_sessions" DROP COLUMN "workspaceId"`);
      }
    }
    if ((await queryRunner.hasTable('api_keys')) && (await queryRunner.hasColumn('api_keys', 'workspaceId'))) {
      await queryRunner.query(`ALTER TABLE "api_keys" DROP COLUMN "workspaceId"`);
    }
  }
}
