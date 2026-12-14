import { MigrationInterface, QueryRunner } from 'typeorm';
import { DEFAULT_OPERATOR_WORKSPACE_ID, DEFAULT_OPERATOR_WORKSPACE_SLUG } from '../../saas/saas.constants';

export class CreateSaasFoundationTables1792600000000 implements MigrationInterface {
  name = 'CreateSaasFoundationTables1792600000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const isPg = queryRunner.connection.options.type === 'postgres';
    const tsType = isPg ? 'timestamp with time zone' : 'datetime';
    const nowExpr = isPg ? 'NOW()' : "datetime('now')";
    const uuidType = isPg ? 'uuid' : 'varchar(36)';
    const uuidDefault = isPg ? 'DEFAULT gen_random_uuid()' : '';
    const jsonType = isPg ? 'jsonb' : 'text';
    const boolTrue = isPg ? 'true' : '1';
    const boolFalse = isPg ? 'false' : '0';

    if (!(await queryRunner.hasTable('saas_workspaces'))) {
      await queryRunner.query(`
        CREATE TABLE "saas_workspaces" (
          "id" ${uuidType} NOT NULL ${uuidDefault},
          "name" varchar(120) NOT NULL,
          "slug" varchar(120) NOT NULL,
          "ownerUserId" varchar(36),
          "isDefaultOperator" boolean NOT NULL DEFAULT ${boolFalse},
          "status" varchar(24) NOT NULL DEFAULT 'active',
          "createdAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          "updatedAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          CONSTRAINT "PK_saas_workspaces_id" PRIMARY KEY ("id")
        )
      `);
      await queryRunner.query(`CREATE UNIQUE INDEX "UQ_saas_workspaces_slug" ON "saas_workspaces" ("slug")`);
    }

    await queryRunner.query(
      `INSERT INTO "saas_workspaces" ("id", "name", "slug", "isDefaultOperator", "status")
       SELECT '${DEFAULT_OPERATOR_WORKSPACE_ID}', 'Operator Workspace', '${DEFAULT_OPERATOR_WORKSPACE_SLUG}', ${boolTrue}, 'active'
       WHERE NOT EXISTS (SELECT 1 FROM "saas_workspaces" WHERE "id" = '${DEFAULT_OPERATOR_WORKSPACE_ID}')`,
    );

    if (!(await queryRunner.hasTable('saas_users'))) {
      await queryRunner.query(`
        CREATE TABLE "saas_users" (
          "id" ${uuidType} NOT NULL ${uuidDefault},
          "workspaceId" varchar(36) NOT NULL,
          "name" varchar(120) NOT NULL,
          "email" varchar(190) NOT NULL,
          "businessName" varchar(150) NOT NULL DEFAULT '',
          "phone" varchar(30),
          "passwordHash" varchar(255) NOT NULL,
          "role" varchar(24) NOT NULL DEFAULT 'customer',
          "emailVerified" boolean NOT NULL DEFAULT ${boolFalse},
          "emailVerifyToken" varchar(128),
          "emailVerifyExpiresAt" ${tsType},
          "status" varchar(32) NOT NULL DEFAULT 'pending_verification',
          "createdAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          "updatedAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          CONSTRAINT "PK_saas_users_id" PRIMARY KEY ("id")
        )
      `);
      await queryRunner.query(`CREATE UNIQUE INDEX "UQ_saas_users_email" ON "saas_users" ("email")`);
      await queryRunner.query(`CREATE INDEX "IDX_saas_users_workspaceId" ON "saas_users" ("workspaceId")`);
    }

    if (!(await queryRunner.hasTable('saas_plans'))) {
      await queryRunner.query(`
        CREATE TABLE "saas_plans" (
          "id" ${uuidType} NOT NULL ${uuidDefault},
          "slug" varchar(100) NOT NULL,
          "name" varchar(120) NOT NULL,
          "description" text NOT NULL DEFAULT '',
          "billingPeriod" varchar(16) NOT NULL DEFAULT 'monthly',
          "isPublic" boolean NOT NULL DEFAULT ${boolFalse},
          "currentPublishedVersionId" varchar(36),
          "sortOrder" integer NOT NULL DEFAULT 0,
          "createdAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          "updatedAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          CONSTRAINT "PK_saas_plans_id" PRIMARY KEY ("id")
        )
      `);
      await queryRunner.query(`CREATE UNIQUE INDEX "UQ_saas_plans_slug" ON "saas_plans" ("slug")`);
    }

    if (!(await queryRunner.hasTable('saas_plan_versions'))) {
      await queryRunner.query(`
        CREATE TABLE "saas_plan_versions" (
          "id" ${uuidType} NOT NULL ${uuidDefault},
          "planId" varchar(36) NOT NULL,
          "versionNumber" integer NOT NULL DEFAULT 1,
          "status" varchar(24) NOT NULL DEFAULT 'draft',
          "priceInr" integer NOT NULL DEFAULT 0,
          "deviceLimit" integer NOT NULL DEFAULT 1,
          "monthlySendLimitPerDevice" integer NOT NULL DEFAULT 1000,
          "monthlyReceiveLimitPerDevice" integer NOT NULL DEFAULT 1000,
          "bulkMessagingEnabled" boolean NOT NULL DEFAULT ${boolFalse},
          "bulkMaxRecipients" integer NOT NULL DEFAULT 0,
          "featuresJson" ${jsonType} NOT NULL DEFAULT '{}',
          "pluginsJson" ${jsonType} NOT NULL DEFAULT '{}',
          "publishedAt" ${tsType},
          "createdAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          CONSTRAINT "PK_saas_plan_versions_id" PRIMARY KEY ("id")
        )
      `);
      await queryRunner.query(`CREATE INDEX "IDX_saas_plan_versions_planId" ON "saas_plan_versions" ("planId")`);
    }

    if (!(await queryRunner.hasTable('saas_subscriptions'))) {
      await queryRunner.query(`
        CREATE TABLE "saas_subscriptions" (
          "id" ${uuidType} NOT NULL ${uuidDefault},
          "workspaceId" varchar(36) NOT NULL,
          "planId" varchar(36) NOT NULL,
          "planVersionId" varchar(36) NOT NULL,
          "status" varchar(24) NOT NULL DEFAULT 'pending_payment',
          "startsAt" ${tsType},
          "expiresAt" ${tsType},
          "quotaAnchorDay" integer NOT NULL DEFAULT 1,
          "lastOrderId" varchar(36),
          "createdAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          "updatedAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          CONSTRAINT "PK_saas_subscriptions_id" PRIMARY KEY ("id")
        )
      `);
      await queryRunner.query(`CREATE INDEX "IDX_saas_subscriptions_workspaceId" ON "saas_subscriptions" ("workspaceId")`);
    }

    if (!(await queryRunner.hasTable('saas_payment_orders'))) {
      await queryRunner.query(`
        CREATE TABLE "saas_payment_orders" (
          "id" ${uuidType} NOT NULL ${uuidDefault},
          "workspaceId" varchar(36) NOT NULL,
          "subscriptionId" varchar(36),
          "planId" varchar(36) NOT NULL,
          "planVersionId" varchar(36) NOT NULL,
          "orderRef" varchar(80) NOT NULL,
          "gatewayPaymentId" varchar(120),
          "amountInr" integer NOT NULL,
          "amountPaise" bigint NOT NULL,
          "currency" varchar(10) NOT NULL DEFAULT 'INR',
          "status" varchar(32) NOT NULL DEFAULT 'created',
          "gatewayStatus" varchar(64),
          "bankReference" varchar(120),
          "checkoutUrl" varchar(1024),
          "paidAt" ${tsType},
          "webhookPayloadJson" ${jsonType},
          "createdAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          "updatedAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          CONSTRAINT "PK_saas_payment_orders_id" PRIMARY KEY ("id")
        )
      `);
      await queryRunner.query(`CREATE UNIQUE INDEX "UQ_saas_payment_orders_orderRef" ON "saas_payment_orders" ("orderRef")`);
      await queryRunner.query(`CREATE INDEX "IDX_saas_payment_orders_workspaceId" ON "saas_payment_orders" ("workspaceId")`);
    }

    if (!(await queryRunner.hasTable('saas_device_usage_monthly'))) {
      await queryRunner.query(`
        CREATE TABLE "saas_device_usage_monthly" (
          "id" ${uuidType} NOT NULL ${uuidDefault},
          "workspaceId" varchar(36) NOT NULL,
          "sessionId" varchar(36) NOT NULL,
          "periodKey" varchar(32) NOT NULL,
          "cycleStartsAt" ${tsType} NOT NULL,
          "cycleEndsAt" ${tsType} NOT NULL,
          "sentCount" integer NOT NULL DEFAULT 0,
          "sentReserved" integer NOT NULL DEFAULT 0,
          "receivedCount" integer NOT NULL DEFAULT 0,
          "updatedAt" ${tsType} NOT NULL DEFAULT ${nowExpr},
          CONSTRAINT "PK_saas_device_usage_monthly_id" PRIMARY KEY ("id")
        )
      `);
      await queryRunner.query(
        `CREATE UNIQUE INDEX "UQ_saas_device_usage_session_period" ON "saas_device_usage_monthly" ("sessionId", "periodKey")`,
      );
      await queryRunner.query(
        `CREATE INDEX "IDX_saas_device_usage_workspaceId" ON "saas_device_usage_monthly" ("workspaceId")`,
      );
    }

    if ((await queryRunner.hasTable('sessions')) && !(await queryRunner.hasColumn('sessions', 'workspaceId'))) {
      await queryRunner.query(`ALTER TABLE "sessions" ADD COLUMN "workspaceId" varchar(36)`);
      await queryRunner.query(
        `UPDATE "sessions" SET "workspaceId" = '${DEFAULT_OPERATOR_WORKSPACE_ID}' WHERE "workspaceId" IS NULL`,
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    if ((await queryRunner.hasTable('sessions')) && (await queryRunner.hasColumn('sessions', 'workspaceId'))) {
      await queryRunner.query(`ALTER TABLE "sessions" DROP COLUMN "workspaceId"`);
    }
    await queryRunner.query(`DROP TABLE IF EXISTS "saas_device_usage_monthly"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "saas_payment_orders"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "saas_subscriptions"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "saas_plan_versions"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "saas_plans"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "saas_users"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "saas_workspaces"`);
  }
}
