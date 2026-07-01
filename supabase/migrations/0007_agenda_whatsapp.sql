-- ============================================================
-- 0007 — Agenda e WhatsApp (Evolution API)
-- ============================================================
-- Módulos 8 e 3.

-- --- Agenda / compromissos ---
create table if not exists public.appointments (
  id              uuid primary key default gen_random_uuid(),
  title           text not null,
  description     text,
  client_id       uuid references public.clients (id) on delete cascade,
  case_id         uuid references public.cases (id) on delete set null,
  owner_id        uuid references public.profiles (id) on delete set null,
  starts_at       timestamptz not null,
  ends_at         timestamptz,
  status          appointment_status not null default 'scheduled',
  is_hearing      boolean not null default false,   -- audiência
  remind_at       timestamptz,                      -- quando lembrar (WhatsApp)
  reminder_sent   boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

comment on table public.appointments is 'Agenda integrada com lembretes (Módulo 8).';
create index if not exists idx_appointments_starts on public.appointments (starts_at);
create index if not exists idx_appointments_owner on public.appointments (owner_id);
create index if not exists idx_appointments_remind
  on public.appointments (remind_at) where reminder_sent = false;

drop trigger if exists trg_appointments_updated_at on public.appointments;
create trigger trg_appointments_updated_at
  before update on public.appointments
  for each row execute function public.set_updated_at();

-- --- Conversas de WhatsApp ---
create table if not exists public.whatsapp_conversations (
  id            uuid primary key default gen_random_uuid(),
  client_id     uuid references public.clients (id) on delete set null,
  phone         text not null,                 -- E.164
  -- estado da coleta de cadastro para leads novos (Módulo 3)
  onboarding_state jsonb not null default '{}'::jsonb,
  assigned_to   uuid references public.profiles (id) on delete set null,
  escalated     boolean not null default false,
  last_message_at timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  unique (phone)
);

comment on table public.whatsapp_conversations is 'Sessões de atendimento WhatsApp por telefone.';
create index if not exists idx_wa_conversations_client on public.whatsapp_conversations (client_id);

drop trigger if exists trg_wa_conversations_updated_at on public.whatsapp_conversations;
create trigger trg_wa_conversations_updated_at
  before update on public.whatsapp_conversations
  for each row execute function public.set_updated_at();

-- --- Mensagens de WhatsApp ---
create table if not exists public.whatsapp_messages (
  id                uuid primary key default gen_random_uuid(),
  conversation_id   uuid not null references public.whatsapp_conversations (id) on delete cascade,
  direction         message_direction not null,
  body              text not null,
  provider_message_id text,
  is_ai             boolean not null default false,   -- resposta gerada pela IA
  raw               jsonb,
  created_at        timestamptz not null default now()
);

comment on table public.whatsapp_messages is 'Histórico de mensagens trocadas no WhatsApp.';
create index if not exists idx_wa_messages_conversation
  on public.whatsapp_messages (conversation_id, created_at);
