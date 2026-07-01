import type { SupabaseClient } from '@supabase/supabase-js';
import type { Client } from '@core/domain/entities/client';
import type {
  ClientRepository,
  ListClientsFilter,
} from '@core/domain/repositories/client-repository';
import type { Database } from './types';
import { fromClient, toClient } from './mappers';

/** Implementação Supabase de ClientRepository (Módulo 2). */
export class SupabaseClientRepository implements ClientRepository {
  constructor(private readonly db: SupabaseClient<Database>) {}

  async findById(id: string): Promise<Client | null> {
    const { data, error } = await this.db
      .from('clients')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (error) throw error;
    return data ? toClient(data) : null;
  }

  async findByCpf(cpf: string): Promise<Client | null> {
    const { data, error } = await this.db
      .from('clients')
      .select('*')
      .eq('cpf', cpf)
      .maybeSingle();
    if (error) throw error;
    return data ? toClient(data) : null;
  }

  async findByPhone(phoneE164: string): Promise<Client | null> {
    const { data, error } = await this.db
      .from('clients')
      .select('*')
      .eq('phone', phoneE164)
      .maybeSingle();
    if (error) throw error;
    return data ? toClient(data) : null;
  }

  async list(filter: ListClientsFilter = {}): Promise<Client[]> {
    let query = this.db.from('clients').select('*');

    if (filter.pipelineStage) query = query.eq('pipeline_stage', filter.pipelineStage);
    if (filter.ownerId) query = query.eq('owner_id', filter.ownerId);
    if (filter.search) {
      const term = `%${filter.search}%`;
      query = query.or(`full_name.ilike.${term},cpf.ilike.${term},phone.ilike.${term}`);
    }

    query = query
      .order('created_at', { ascending: false })
      .range(filter.offset ?? 0, (filter.offset ?? 0) + (filter.limit ?? 50) - 1);

    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map(toClient);
  }

  async save(client: Client): Promise<void> {
    const row = fromClient(client);
    // auth_user_id não é gerenciado por este caso de uso; preserva o existente.
    const { auth_user_id: _ignored, ...upsertable } = row;
    const { error } = await this.db.from('clients').upsert(upsertable);
    if (error) throw error;
  }
}
