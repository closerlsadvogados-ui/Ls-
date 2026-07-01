-- ============================================================
-- 0001 — Extensões, tipos (enums) e funções auxiliares
-- ============================================================
-- Estabelece a base: extensões necessárias, ENUMs do domínio
-- (espelham src/core/domain/enums) e funções usadas pelas RLS.

-- --- Extensões ---
create extension if not exists "pgcrypto";   -- gen_random_uuid()
create extension if not exists "vector";      -- embeddings RAG (Módulo 4)

-- --- ENUMs de domínio ---
do $$ begin
  create type user_role as enum ('admin', 'lawyer', 'finance', 'sdr', 'closer');
exception when duplicate_object then null; end $$;

do $$ begin
  create type pipeline_stage as enum
    ('lead', 'qualification', 'documentation', 'contract', 'in_progress', 'finished');
exception when duplicate_object then null; end $$;

do $$ begin
  create type contract_status as enum ('draft', 'sent', 'signed', 'cancelled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type document_type as enum ('contract', 'power_of_attorney', 'receipt');
exception when duplicate_object then null; end $$;

do $$ begin
  create type document_status as enum ('pending', 'received', 'approved', 'rejected');
exception when duplicate_object then null; end $$;

do $$ begin
  create type payment_status as enum ('pending', 'paid', 'overdue', 'cancelled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type payment_method as enum ('pix', 'boleto', 'card', 'transfer', 'cash');
exception when duplicate_object then null; end $$;

do $$ begin
  create type appointment_status as enum ('scheduled', 'confirmed', 'done', 'cancelled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type message_direction as enum ('inbound', 'outbound');
exception when duplicate_object then null; end $$;

do $$ begin
  create type automation_event_type as enum
    ('new_client', 'contract_signed', 'payment_received',
     'document_pending', 'hearing_scheduled', 'procedural_deadline');
exception when duplicate_object then null; end $$;

-- --- Função: updated_at automático ---
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- --- Funções auxiliares de autorização (usadas nas RLS) ---
-- IMPORTANTE: security definer + search_path fixo evita recursão de RLS
-- ao consultar a própria tabela profiles dentro das políticas.

create or replace function public.current_user_role()
returns user_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin' and active = true
  );
$$;

create or replace function public.has_role(roles user_role[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = any(roles) and active = true
  );
$$;

-- true se o usuário atual é um membro interno ativo (qualquer perfil).
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and active = true
  );
$$;
