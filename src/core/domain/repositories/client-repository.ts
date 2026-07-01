import type { Client } from '@core/domain/entities/client';
import type { PipelineStage } from '@core/domain/enums';

export interface ListClientsFilter {
  pipelineStage?: PipelineStage;
  ownerId?: string;
  search?: string; // nome, cpf ou telefone
  limit?: number;
  offset?: number;
}

/** Contrato de persistência de Client (Módulo 2 — CRM). */
export interface ClientRepository {
  findById(id: string): Promise<Client | null>;
  findByCpf(cpf: string): Promise<Client | null>;
  findByPhone(phoneE164: string): Promise<Client | null>;
  list(filter?: ListClientsFilter): Promise<Client[]>;
  save(client: Client): Promise<void>;
}
