export const DEFAULT_OPERATOR_WORKSPACE_ID = '00000000-0000-0000-0000-000000000001';
export const DEFAULT_OPERATOR_WORKSPACE_SLUG = 'operator-default';

export const SAAS_CUSTOMER_FEATURES = [
  'api_access',
  'webhooks',
  'templates',
  'automation',
  'chats',
  'analytics',
  'bulk_messaging',
  'plugins',
] as const;

export type SaasCustomerFeature = (typeof SAAS_CUSTOMER_FEATURES)[number];

export const SAAS_APPROVED_PLUGINS = [
  { id: 'webhook-bridge', name: 'Webhook Bridge', description: 'Forward incoming/outgoing events to external HTTP endpoints' },
  { id: 'auto-responder', name: 'Auto Responder', description: 'Keyword and schedule-based automated replies' },
  { id: 'crm-sync', name: 'CRM Contact Sync', description: 'Sync WhatsApp contacts and labels with external CRMs' },
  { id: 'sheets-export', name: 'Sheets & CSV Export', description: 'Export chat logs and campaign reports' },
] as const;

export interface PlanDependencyInput {
  priceInr: number;
  deviceLimit: number;
  monthlySendLimitPerDevice: number;
  monthlyReceiveLimitPerDevice: number;
  bulkMessagingEnabled: boolean;
  bulkMaxRecipients: number;
  features: Record<string, boolean>;
  plugins: Record<string, boolean>;
}

export function validatePlanDependencies(input: PlanDependencyInput): string[] {
  const errors: string[] = [];
  const f = input.features || {};
  const p = input.plugins || {};

  if (!Number.isFinite(input.priceInr) || input.priceInr < 0) {
    errors.push('Price (INR) must be 0 or greater.');
  }
  if (!Number.isInteger(input.deviceLimit) || input.deviceLimit < 1) {
    errors.push('Device limit must be at least 1.');
  }
  if (!Number.isInteger(input.monthlySendLimitPerDevice) || input.monthlySendLimitPerDevice < -1) {
    errors.push('Monthly Send limit per device must be -1 (Unlimited) or 0+.');
  }
  if (!Number.isInteger(input.monthlyReceiveLimitPerDevice) || input.monthlyReceiveLimitPerDevice < -1) {
    errors.push('Monthly Receive limit per device must be -1 (Unlimited) or 0+.');
  }
  if (input.bulkMessagingEnabled) {
    if (!Number.isInteger(input.bulkMaxRecipients) || input.bulkMaxRecipients < 1) {
      errors.push('Bulk Messaging is ON, so per-campaign recipient cap must be at least 1.');
    }
    if (!f.bulk_messaging) {
      errors.push('Bulk Messaging toggle is ON, so feature "bulk_messaging" must also be enabled.');
    }
  }
  if (f.bulk_messaging && !input.bulkMessagingEnabled) {
    errors.push('Feature "bulk_messaging" is enabled, so Bulk Messaging toggle must be ON with a recipient cap.');
  }
  if (f.webhooks && !f.api_access) {
    errors.push('Webhooks requires "api_access" to be enabled.');
  }
  if (f.automation && !f.chats && !f.api_access) {
    errors.push('Automation requires either "chats" or "api_access" to be enabled.');
  }
  const anyPluginEnabled = Object.values(p).some(Boolean);
  if (anyPluginEnabled && !f.plugins) {
    errors.push('One or more plugins are enabled, so the "plugins" feature switch must be ON.');
  }
  if (p['webhook-bridge'] && !f.webhooks) {
    errors.push('Plugin "webhook-bridge" requires "webhooks" (and "api_access") to be enabled.');
  }
  return errors;
}
