/**
 * Tipos do banco (subconjunto tipado usado nas Fases 0–2).
 *
 * Em produção, gere o arquivo completo com:
 *   supabase gen types typescript --project-id <id> > src/infrastructure/database/supabase/types.ts
 *
 * Aqui mantemos manualmente as tabelas já consumidas pela aplicação
 * (auth/RBAC + CRM). As demais são adicionadas conforme os módulos evoluem.
 */

export type UserRole = 'admin' | 'lawyer' | 'finance' | 'sdr' | 'closer';
export type PipelineStageDb =
  | 'lead'
  | 'qualification'
  | 'documentation'
  | 'contract'
  | 'in_progress'
  | 'finished';

export interface ProfileRow {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  phone: string | null;
  avatar_url: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ClientRow {
  id: string;
  full_name: string;
  cpf: string;
  rg: string | null;
  email: string | null;
  phone: string;
  address: Record<string, unknown> | null;
  inss_benefit: string | null;
  bank: string | null;
  notes: string | null;
  pipeline_stage: PipelineStageDb;
  owner_id: string | null;
  auth_user_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface ServiceRow {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ServiceChecklistItemRow {
  id: string;
  service_id: string;
  label: string;
  description: string | null;
  required: boolean;
  sort_order: number;
  created_at: string;
}

type Table<Row, Insert = Partial<Row>, Update = Partial<Row>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
};

export interface Database {
  public: {
    Tables: {
      profiles: Table<ProfileRow>;
      clients: Table<ClientRow>;
      services: Table<ServiceRow>;
      service_checklist_items: Table<ServiceChecklistItemRow>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      pipeline_stage: PipelineStageDb;
    };
  };
}
