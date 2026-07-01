-- ============================================================
-- 0003 — CRM: clientes + histórico
-- ============================================================
-- Módulo 2.

create table if not exists public.clients (
  id            uuid primary key default gen_random_uuid(),
  full_name     text not null,
  cpf           text not null unique,            -- somente dígitos
  rg            text,
  email         text,
  phone         text not null,                   -- E.164 (ex.: 5511999998888)
  address       jsonb,
  inss_benefit  text,
  bank          text,
  notes         text,
  pipeline_stage pipeline_stage not null default 'lead',
  owner_id      uuid references public.profiles (id) on delete set null,
  -- Vínculo opcional com auth.users para acesso ao Portal do Cliente (Módulo 9).
  auth_user_id  uuid unique references auth.users (id) on delete set null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

comment on table public.clients is 'Cadastro completo de clientes (CRM).';
comment on column public.clients.cpf is 'CPF apenas com dígitos; validado na aplicação.';
comment on column public.clients.phone is 'Telefone E.164 — chave de match com a Evolution API.';
comment on column public.clients.auth_user_id is 'Usuário de login do Portal do Cliente, se houver.';

create index if not exists idx_clients_pipeline on public.clients (pipeline_stage);
create index if not exists idx_clients_owner on public.clients (owner_id);
create index if not exists idx_clients_phone on public.clients (phone);
create index if not exists idx_clients_full_name on public.clients using gin (to_tsvector('portuguese', full_name));

drop trigger if exists trg_clients_updated_at on public.clients;
create trigger trg_clients_updated_at
  before update on public.clients
  for each row execute function public.set_updated_at();

-- --- Histórico/timeline do cliente ---
create table if not exists public.client_history (
  id          uuid primary key default gen_random_uuid(),
  client_id   uuid not null references public.clients (id) on delete cascade,
  author_id   uuid references public.profiles (id) on delete set null,
  event_type  text not null,             -- ex.: 'stage_changed', 'note', 'document_received'
  description text not null,
  metadata    jsonb,
  created_at  timestamptz not null default now()
);

comment on table public.client_history is 'Linha do tempo de eventos por cliente.';
create index if not exists idx_client_history_client on public.client_history (client_id, created_at desc);
