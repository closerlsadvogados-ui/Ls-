-- ============================================================
-- 0005 — Templates de documentos e contratos (geração + Clicksign)
-- ============================================================
-- Módulo 6.

-- --- Templates de documentos (contrato/procuração/recibo) ---
create table if not exists public.document_templates (
  id          uuid primary key default gen_random_uuid(),
  type        document_type not null,
  name        text not null,
  -- conteúdo com variáveis {{cliente.nome}}, {{cliente.cpf}}, etc.
  body        text not null,
  service_id  uuid references public.services (id) on delete set null,
  active      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.document_templates is
  'Modelos preenchidos automaticamente com dados do cliente.';

drop trigger if exists trg_document_templates_updated_at on public.document_templates;
create trigger trg_document_templates_updated_at
  before update on public.document_templates
  for each row execute function public.set_updated_at();

-- --- Contratos gerados ---
create table if not exists public.contracts (
  id                    uuid primary key default gen_random_uuid(),
  client_id             uuid not null references public.clients (id) on delete cascade,
  case_id               uuid references public.cases (id) on delete set null,
  template_id           uuid references public.document_templates (id) on delete set null,
  type                  document_type not null default 'contract',
  status                contract_status not null default 'draft',
  pdf_path              text,                -- PDF gerado (não assinado)
  signed_pdf_path       text,                -- PDF assinado (pós-Clicksign)
  clicksign_document_key text,
  sign_url              text,
  sent_at               timestamptz,
  signed_at             timestamptz,
  created_by            uuid references public.profiles (id) on delete set null,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

comment on table public.contracts is 'Documentos gerados e seu ciclo de assinatura na Clicksign.';
create index if not exists idx_contracts_client on public.contracts (client_id);
create index if not exists idx_contracts_status on public.contracts (status);
create unique index if not exists idx_contracts_clicksign_key
  on public.contracts (clicksign_document_key)
  where clicksign_document_key is not null;

drop trigger if exists trg_contracts_updated_at on public.contracts;
create trigger trg_contracts_updated_at
  before update on public.contracts
  for each row execute function public.set_updated_at();
