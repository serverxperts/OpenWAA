import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { ApiKeyCapability } from '../modules/auth/api-key-permissions';
import {
  CAPABILITIES_KEY,
  PUBLIC_KEY,
  SESSION_SCOPED_KEY,
} from '../modules/auth/decorators/auth.decorators';
import { SaasEnforcementService } from './saas-enforcement.service';
import type { SaasCustomerFeature } from './saas.constants';

function mapCapabilityToFeature(cap: ApiKeyCapability): SaasCustomerFeature | null {
  switch (cap) {
    case ApiKeyCapability.MESSAGES_SEND:
    case ApiKeyCapability.MESSAGES_READ:
    case ApiKeyCapability.MESSAGES_EDIT:
    case ApiKeyCapability.MESSAGES_DELETE:
    case ApiKeyCapability.MESSAGES_MODERATE:
    case ApiKeyCapability.CONTACTS_READ:
    case ApiKeyCapability.CONTACTS_WRITE:
    case ApiKeyCapability.MEDIA_CONVERT:
      return 'api_access';
    case ApiKeyCapability.WEBHOOKS_READ:
    case ApiKeyCapability.WEBHOOKS_WRITE:
      return 'webhooks';
    case ApiKeyCapability.TEMPLATES_READ:
    case ApiKeyCapability.TEMPLATES_WRITE:
      return 'templates';
    case ApiKeyCapability.AUTOMATION_READ:
    case ApiKeyCapability.AUTOMATION_WRITE:
      return 'automation';
    case ApiKeyCapability.CHATS_READ:
    case ApiKeyCapability.CHATS_MANAGE:
    case ApiKeyCapability.GROUPS_READ:
    case ApiKeyCapability.GROUPS_MANAGE:
    case ApiKeyCapability.GROUPS_INVITE:
      return 'chats';
    case ApiKeyCapability.STATS_READ:
      return 'analytics';
    case ApiKeyCapability.PLUGINS_READ:
    case ApiKeyCapability.PLUGINS_WRITE:
      return 'plugins';
    default:
      return null;
  }
}

@Injectable()
export class SaasEnforcementGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly enforcement: SaasEnforcementService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const req = context.switchToHttp().getRequest<Request & { apiKey?: { workspaceId?: string | null } }>();
    const workspaceId = req?.apiKey?.workspaceId;
    if (this.enforcement.isOperatorWorkspace(workspaceId)) {
      return true;
    }

    await this.enforcement.getActiveEntitlement(workspaceId);

    const isSessionScoped = this.reflector.getAllAndOverride<boolean>(SESSION_SCOPED_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    const sessionId = (req.params?.sessionId || req.params?.id) as string | undefined;
    if (isSessionScoped && sessionId) {
      await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    }

    const caps =
      this.reflector.getAllAndOverride<ApiKeyCapability[]>(CAPABILITIES_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) || [];

    for (const cap of caps) {
      const feature = mapCapabilityToFeature(cap);
      if (feature) {
        await this.enforcement.assertFeatureEnabled(workspaceId, feature);
      }
      if (cap === ApiKeyCapability.SESSIONS_CREATE && req.method === 'POST') {
        await this.enforcement.checkCanCreateDevice(workspaceId);
      }
    }

    if (req.path?.toLowerCase().includes('send-bulk') && Array.isArray((req.body as { messages?: unknown[] })?.messages)) {
      await this.enforcement.assertBulkAllowed(workspaceId, (req.body as { messages: unknown[] }).messages.length);
    }

    return true;
  }
}
