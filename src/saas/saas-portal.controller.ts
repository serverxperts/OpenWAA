import { Body, Controller, Delete, Get, Param, Post, Query, Req, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Request } from 'express';
import { Repository } from 'typeorm';
import { Public } from '../modules/auth/decorators/auth.decorators';
import { Session } from '../modules/session/entities/session.entity';
import { SessionService } from '../modules/session/session.service';
import { MessageService } from '../modules/message/message.service';
import { WebhookService } from '../modules/webhook/webhook.service';
import { ContactService } from '../modules/contact/contact.service';
import { TemplateService } from '../modules/template/template.service';
import type { CreateWebhookDto } from '../modules/webhook/dto/webhook.dto';
import { SaasAuthService } from './saas-auth.service';
import { SaasEnforcementService } from './saas-enforcement.service';
import { extractSaasToken } from './saas-public.controller';

@Public()
@Controller('saas/portal')
export class SaasPortalController {
  constructor(
    private readonly saasAuth: SaasAuthService,
    private readonly enforcement: SaasEnforcementService,
    private readonly sessionService: SessionService,
    private readonly messageService: MessageService,
    private readonly webhookService: WebhookService,
    private readonly contactService: ContactService,
    private readonly templateService: TemplateService,
    @InjectRepository(Session, 'data')
    private readonly sessionRepo: Repository<Session>,
  ) {}

  private requireUser(req: Request) {
    const token = extractSaasToken(req);
    const payload = this.saasAuth.verifySessionToken(token);
    if (!payload) {
      throw new UnauthorizedException('Please sign in to your WhatsMsg customer account.');
    }
    return payload;
  }

  @Get('sessions')
  async listSessions(@Req() req: Request) {
    const { workspaceId } = this.requireUser(req);
    const sessions = await this.sessionRepo.find({
      where: { workspaceId },
      order: { createdAt: 'DESC' },
    });
    return {
      sessions: sessions.map((s) => ({
        id: s.id,
        name: s.name,
        status: s.status,
        phoneNumber: s.phone || null,
        pushName: s.pushName || null,
        createdAt: s.createdAt,
        updatedAt: s.updatedAt,
      })),
    };
  }

  @Post('sessions')
  async createSession(@Req() req: Request, @Body() body: { name?: string }) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.checkCanCreateDevice(workspaceId);
    const name = String(body?.name || '').trim();
    if (!name || name.length < 2) {
      throw new BadRequestException('Device name must be at least 2 characters.');
    }
    const created = await this.sessionService.create({ name }, workspaceId);
    const started = await this.sessionService.start(created.id, { explicit: true }).catch(() => created);
    return {
      session: {
        id: started.id,
        name: started.name,
        status: started.status,
        phoneNumber: started.phone || null,
        pushName: started.pushName || null,
        createdAt: started.createdAt,
      },
    };
  }

  @Post('sessions/:sessionId/start')
  async startSession(@Req() req: Request, @Param('sessionId') sessionId: string) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const session = await this.sessionService.start(sessionId, { explicit: true });
    return { id: session.id, status: session.status };
  }

  @Post('sessions/:sessionId/stop')
  async stopSession(@Req() req: Request, @Param('sessionId') sessionId: string) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const session = await this.sessionService.stop(sessionId);
    return { id: session.id, status: session.status };
  }

  @Post('sessions/:sessionId/logout')
  async logoutSession(@Req() req: Request, @Param('sessionId') sessionId: string) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const session = await this.sessionService.logout(sessionId);
    return { id: session.id, status: session.status };
  }

  @Post('sessions/:sessionId/force-kill')
  async forceKillSession(@Req() req: Request, @Param('sessionId') sessionId: string) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const session = await this.sessionService.forceKill(sessionId);
    return { id: session.id, status: session.status };
  }

  @Delete('sessions/:sessionId')
  async deleteSession(@Req() req: Request, @Param('sessionId') sessionId: string) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    await this.sessionService.delete(sessionId);
    return { deleted: true };
  }

  @Get('sessions/:sessionId/qr')
  async getQr(@Req() req: Request, @Param('sessionId') sessionId: string) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    return this.sessionService.getQRCode(sessionId);
  }

  @Post('sessions/:sessionId/pairing-code')
  async requestPairingCode(
    @Req() req: Request,
    @Param('sessionId') sessionId: string,
    @Body() body: { phoneNumber?: string },
  ) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const phone = String(body?.phoneNumber || '').trim();
    if (!phone) {
      throw new BadRequestException('Phone number with country code is required.');
    }
    return this.sessionService.requestPairingCode(sessionId, phone);
  }

  @Post('sessions/:sessionId/send-text')
  async sendText(
    @Req() req: Request,
    @Param('sessionId') sessionId: string,
    @Body() body: { chatId?: string; text?: string },
  ) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertFeatureEnabled(workspaceId, 'api_access');
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const rawChatId = String(body?.chatId || '').trim();
    const text = String(body?.text || '').trim();
    if (!rawChatId || !text) {
      throw new BadRequestException('Recipient number/chatId and message text are required.');
    }
    const chatId = rawChatId.includes('@')
      ? rawChatId
      : `${rawChatId.replace(/[^\d]/g, '')}@c.us`;
    if (!chatId || chatId === '@c.us') {
      throw new BadRequestException('Enter a valid phone number with country code or WhatsApp chatId.');
    }
    const reservation = await this.enforcement.reserveSendQuota(workspaceId, sessionId, 1);
    try {
      const result = await this.messageService.sendText(sessionId, { chatId, text });
      if (reservation.periodKey) {
        await this.enforcement.commitSendQuota(sessionId, reservation.periodKey, 1);
      }
      return result;
    } catch (err) {
      if (reservation.periodKey) {
        await this.enforcement.releaseSendQuota(sessionId, reservation.periodKey, 1).catch(() => {});
      }
      throw err;
    }
  }

  @Get('sessions/:sessionId/webhooks')
  async listWebhooks(@Req() req: Request, @Param('sessionId') sessionId: string) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertFeatureEnabled(workspaceId, 'webhooks');
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const hooks = await this.webhookService.findBySession(sessionId);
    return {
      webhooks: hooks.map((w) => ({
        id: w.id,
        url: w.url,
        events: w.events,
        isActive: w.active,
        createdAt: w.createdAt,
      })),
    };
  }

  @Post('sessions/:sessionId/webhooks')
  async createWebhook(
    @Req() req: Request,
    @Param('sessionId') sessionId: string,
    @Body() body: { url?: string; events?: string[] },
  ) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertFeatureEnabled(workspaceId, 'webhooks');
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const url = String(body?.url || '').trim();
    if (!url) {
      throw new BadRequestException('Webhook URL is required.');
    }
    const events = (Array.isArray(body?.events) && body.events.length
      ? body.events
      : ['message.received']) as CreateWebhookDto['events'];
    const created = await this.webhookService.create(sessionId, { url, events });
    return {
      webhook: {
        id: created.id,
        url: created.url,
        events: created.events,
        isActive: created.active,
        secret: created.secret,
      },
    };
  }

  @Post('sessions/:sessionId/webhooks/:webhookId/test')
  async testWebhook(
    @Req() req: Request,
    @Param('sessionId') sessionId: string,
    @Param('webhookId') webhookId: string,
  ) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertFeatureEnabled(workspaceId, 'webhooks');
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    return this.webhookService.test(sessionId, webhookId);
  }

  @Delete('sessions/:sessionId/webhooks/:webhookId')
  async deleteWebhook(
    @Req() req: Request,
    @Param('sessionId') sessionId: string,
    @Param('webhookId') webhookId: string,
  ) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    await this.webhookService.delete(sessionId, webhookId);
    return { deleted: true };
  }

  @Get('sessions/:sessionId/chats')
  async listChats(@Req() req: Request, @Param('sessionId') sessionId: string) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertFeatureEnabled(workspaceId, 'chats');
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const chats = await this.sessionService.getChats(sessionId, { limit: 30 });
    return { chats };
  }

  @Get('sessions/:sessionId/chats/:chatId/messages')
  async getChatMessages(
    @Req() req: Request,
    @Param('sessionId') sessionId: string,
    @Param('chatId') chatId: string,
  ) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertFeatureEnabled(workspaceId, 'chats');
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const dbRes = await this.messageService.getMessages(sessionId, { chatId, limit: 50 }).catch(() => null);
    const dbMsgs = Array.isArray(dbRes?.messages) ? dbRes.messages : [];
    if (dbMsgs.length > 0) {
      return { messages: [...dbMsgs].reverse() };
    }
    const liveMsgs = await this.messageService.getChatHistory(sessionId, chatId, 30).catch(() => []);
    return { messages: liveMsgs };
  }

  @Get('sessions/:sessionId/check-number')
  async checkNumber(
    @Req() req: Request,
    @Param('sessionId') sessionId: string,
    @Query('number') number: string,
  ) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertFeatureEnabled(workspaceId, 'api_access');
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const num = String(number || '').replace(/[^\d]/g, '');
    if (!num || num.length < 7) {
      throw new BadRequestException('Enter a valid phone number with country code.');
    }
    const whatsappId = await this.contactService.getNumberId(sessionId, num);
    return { number: num, exists: whatsappId !== null, whatsappId };
  }

  @Get('sessions/:sessionId/templates')
  async listTemplates(@Req() req: Request, @Param('sessionId') sessionId: string) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertFeatureEnabled(workspaceId, 'templates');
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const templates = await this.templateService.findBySession(sessionId);
    return { templates };
  }

  @Post('sessions/:sessionId/templates')
  async createTemplate(
    @Req() req: Request,
    @Param('sessionId') sessionId: string,
    @Body() body: { name?: string; body?: string },
  ) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.getActiveEntitlement(workspaceId);
    await this.enforcement.assertFeatureEnabled(workspaceId, 'templates');
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    const name = String(body?.name || '').trim();
    const content = String(body?.body || '').trim();
    if (!name || !content) {
      throw new BadRequestException('Template name and message body are required.');
    }
    const template = await this.templateService.create(sessionId, { name, body: content } as never);
    return { template };
  }

  @Delete('sessions/:sessionId/templates/:templateId')
  async deleteTemplate(
    @Req() req: Request,
    @Param('sessionId') sessionId: string,
    @Param('templateId') templateId: string,
  ) {
    const { workspaceId } = this.requireUser(req);
    await this.enforcement.assertSessionOwnership(workspaceId, sessionId);
    await this.templateService.delete(sessionId, templateId);
    return { deleted: true };
  }
}
