-- ============================================================
-- 0009 — Automações (n8n) e trilha de auditoria
-- ============================================================
-- Módulos 10 e padrão de auditoria.

-- --- Fila de eventos de domínio enviados ao n8n ---
create table if not exists public.automation_events (
  id              uuid primary key default gen_random_uuid(),
  type            automation_event_type not null,
  payload         jsonb not null default '{}'::jsonb,
  correlation_id  uuid,                  -- cliente/contrato relacionado
  dispatched      boolean not null default false,
  dispatched_at   timestamptz,
  error           text,
  created_at      timestamptz not null default now()
);

comment on table public.automation_events is
  'Eventos de domínio publicados para o n8n (novo cliente, contrato assinado, etc.).';
create index if not exists idx_automation_pending
  on public.automation_events (created_at) where dispatched = false;

-- --- Trilha de auditoria global ---
create table if not exists public.audit_log (
  id          uuid primary key default gen_random_uuid(),
  actor_id    uuid references public.profiles (id) on delete set null,
  action      text not null,            -- ex.: 'client.created', 'contract.signed'
  entity      text not null,            -- ex.: 'clients'
  entity_id   uuid,
  metadata    jsonb,
  created_at  timestamptz not null default now()
);

comment on table public.audit_log is 'Trilha de auditoria de todas as ações relevantes.';
create index if not exists idx_audit_entity on public.audit_log (entity, entity_id);
create index if not exists idx_audit_actor on public.audit_log (actor_id, created_at desc);
