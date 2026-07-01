/** Mapeadores entre linhas do banco (snake_case) e entidades de domínio. */
import { Profile } from '@core/domain/entities/profile';
import { Client, type Address } from '@core/domain/entities/client';
import type { Role, PipelineStage } from '@core/domain/enums';
import type { ProfileRow, ClientRow } from './types';

export function toProfile(row: ProfileRow): Profile {
  return Profile.fromPersistence({
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    role: row.role as Role,
    phone: row.phone,
    avatarUrl: row.avatar_url,
    active: row.active,
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
  });
}

export function toClient(row: ClientRow): Client {
  return Client.fromPersistence({
    id: row.id,
    fullName: row.full_name,
    cpf: row.cpf,
    rg: row.rg,
    email: row.email,
    phone: row.phone,
    address: (row.address as Address | null) ?? null,
    inssBenefit: row.inss_benefit,
    bank: row.bank,
    notes: row.notes,
    pipelineStage: row.pipeline_stage as PipelineStage,
    ownerId: row.owner_id,
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
  });
}

export function fromClient(client: Client): ClientRow {
  const p = client.toJSON();
  return {
    id: p.id,
    full_name: p.fullName,
    cpf: p.cpf,
    rg: p.rg,
    email: p.email,
    phone: p.phone,
    address: (p.address as Record<string, unknown> | null) ?? null,
    inss_benefit: p.inssBenefit,
    bank: p.bank,
    notes: p.notes,
    pipeline_stage: p.pipelineStage,
    owner_id: p.ownerId,
    auth_user_id: null,
    created_at: p.createdAt.toISOString(),
    updated_at: p.updatedAt.toISOString(),
  };
}
