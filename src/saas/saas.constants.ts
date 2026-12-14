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
