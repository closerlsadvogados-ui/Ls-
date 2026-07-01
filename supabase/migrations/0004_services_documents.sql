-- ============================================================
-- 0004 — Serviços, checklists, casos e documentos do cliente
-- ============================================================
-- Módulos 5 e 6 (parte de documentos enviados pelo cliente).

-- --- Serviços do escritório ---
create table if not exists public.services (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  description text,
  active      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.services is 'Catálogo de serviços jurídicos (Módulo 5).';

drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

-- --- Itens de checklist por serviço (documentos exigidos) ---
create table if not exists public.service_checklist_items (
  id          uuid primary key default gen_random_uuid(),
  service_id  uuid not null references public.services (id) on delete cascade,
  label       text not null,
  description text,
  required    boolean not null default true,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

comment on table public.service_checklist_items is
  'Documentos exigidos por serviço — base para coleta automática no WhatsApp.';
create index if not exists idx_checklist_service on public.service_checklist_items (service_id, sort_order);

-- --- Casos (cliente x serviço) ---
create table if not exists public.cases (
  id              uuid primary key default gen_random_uuid(),
  client_id       uuid not null references public.clients (id) on delete cascade,
  service_id      uuid not null references public.services (id) on delete restrict,
  responsible_id  uuid references public.profiles (id) on delete set null, -- advogado
  pipeline_stage  pipeline_stage not null default 'lead',
  process_number  text,                  -- número do processo (quando judicial)
  notes           text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

comment on table public.cases is 'Atendimento de um serviço para um cliente.';
create index if not exists idx_cases_client on public.cases (client_id);
create index if not exists idx_cases_service on public.cases (service_id);
create index if not exists idx_cases_responsible on public.cases (responsible_id);

drop trigger if exists trg_cases_updated_at on public.cases;
create trigger trg_cases_updated_at
  before update on public.cases
  for each row execute function public.set_updated_at();

-- --- Documentos enviados pelo cliente (vinculados ao checklist) ---
create table if not exists public.client_documents (
  id                uuid primary key default gen_random_uuid(),
  client_id         uuid not null references public.clients (id) on delete cascade,
  case_id           uuid references public.cases (id) on delete cascade,
  checklist_item_id uuid references public.service_checklist_items (id) on delete set null,
  file_path         text,                -- caminho no Supabase Storage
  file_name         text,
  status            document_status not null default 'pending',
  uploaded_by       uuid references public.profiles (id) on delete set null,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

comment on table public.client_documents is 'Documentos do cliente e status do checklist.';
create index if not exists idx_client_documents_client on public.client_documents (client_id);
create index if not exists idx_client_documents_case on public.client_documents (case_id);

drop trigger if exists trg_client_documents_updated_at on public.client_documents;
create trigger trg_client_documents_updated_at
  before update on public.client_documents
  for each row execute function public.set_updated_at();
