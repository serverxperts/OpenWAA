import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SaasWorkspace, SaasWorkspaceStatus } from './entities/saas-workspace.entity';
import { DEFAULT_OPERATOR_WORKSPACE_ID, DEFAULT_OPERATOR_WORKSPACE_SLUG } from './saas.constants';

@Injectable()
export class SaasService implements OnModuleInit {
  constructor(
    @InjectRepository(SaasWorkspace, 'data')
    private readonly workspaceRepo: Repository<SaasWorkspace>,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.ensureDefaultOperatorWorkspace();
  }

  async ensureDefaultOperatorWorkspace(): Promise<SaasWorkspace> {
    const existing = await this.workspaceRepo.findOne({
      where: { id: DEFAULT_OPERATOR_WORKSPACE_ID },
    });
    if (existing) return existing;

    const created = this.workspaceRepo.create({
      id: DEFAULT_OPERATOR_WORKSPACE_ID,
      name: 'Operator Workspace',
      slug: DEFAULT_OPERATOR_WORKSPACE_SLUG,
      ownerUserId: null,
      isDefaultOperator: true,
      status: SaasWorkspaceStatus.ACTIVE,
    });
    return this.workspaceRepo.save(created);
  }

  async findWorkspaceById(id: string): Promise<SaasWorkspace | null> {
    return this.workspaceRepo.findOne({ where: { id } });
  }
}
