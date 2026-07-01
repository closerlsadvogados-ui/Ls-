-- ============================================================
-- 0006 — Financeiro: honorários, parcelas, pagamentos e comissões
-- ============================================================
-- Módulo 7. Todos os valores em CENTAVOS (bigint) para evitar erro de float.

-- --- Honorários (fatura mãe) ---
create table if not exists public.invoices (
  id              uuid primary key default gen_random_uuid(),
  client_id       uuid not null references public.clients (id) on delete cascade,
  contract_id     uuid references public.contracts (id) on delete set null,
  case_id         uuid references public.cases (id) on delete set null,
  description     text not null,
  total_cents     bigint not null check (total_cents >= 0),
  installments    int not null default 1 check (installments >= 1),
  status          payment_status not null default 'pending',
  created_by      uuid references public.profiles (id) on delete set null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

comment on table public.invoices is 'Honorários contratados (Módulo 7).';
create index if not exists idx_invoices_client on public.invoices (client_id);
create index if not exists idx_invoices_status on public.invoices (status);

drop trigger if exists trg_invoices_updated_at on public.invoices;
create trigger trg_invoices_updated_at
  before update on public.invoices
  for each row execute function public.set_updated_at();

-- --- Parcelas ---
create table if not exists public.invoice_installments (
  id              uuid primary key default gen_random_uuid(),
  invoice_id      uuid not null references public.invoices (id) on delete cascade,
  number          int not null,                  -- 1, 2, 3...
  amount_cents    bigint not null check (amount_cents >= 0),
  due_date        date not null,
  status          payment_status not null default 'pending',
  method          payment_method,
  pix_code        text,                          -- copia-e-cola PIX
  boleto_url      text,
  boleto_barcode  text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  unique (invoice_id, number)
);

comment on table public.invoice_installments is 'Parcelas de honorários (PIX/boleto).';
create index if not exists idx_installments_invoice on public.invoice_installments (invoice_id);
create index if not exists idx_installments_due on public.invoice_installments (due_date) where status = 'pending';

drop trigger if exists trg_installments_updated_at on public.invoice_installments;
create trigger trg_installments_updated_at
  before update on public.invoice_installments
  for each row execute function public.set_updated_at();

-- --- Pagamentos registrados ---
create table if not exists public.payments (
  id              uuid primary key default gen_random_uuid(),
  installment_id  uuid not null references public.invoice_installments (id) on delete cascade,
  amount_cents    bigint not null check (amount_cents > 0),
  method          payment_method not null,
  paid_at         timestamptz not null default now(),
  reference       text,                          -- id da transação / comprovante
  registered_by   uuid references public.profiles (id) on delete set null,
  created_at      timestamptz not null default now()
);

comment on table public.payments is 'Pagamentos efetivados de parcelas.';
create index if not exists idx_payments_installment on public.payments (installment_id);

-- --- Comissões dos closers ---
create table if not exists public.commissions (
  id              uuid primary key default gen_random_uuid(),
  closer_id       uuid not null references public.profiles (id) on delete cascade,
  contract_id     uuid references public.contracts (id) on delete set null,
  invoice_id      uuid references public.invoices (id) on delete set null,
  percentage      numeric(5,2) not null check (percentage >= 0 and percentage <= 100),
  amount_cents    bigint not null check (amount_cents >= 0),
  status          payment_status not null default 'pending',
  paid_at         timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

comment on table public.commissions is 'Comissão dos closers por contrato/fatura.';
create index if not exists idx_commissions_closer on public.commissions (closer_id);

drop trigger if exists trg_commissions_updated_at on public.commissions;
create trigger trg_commissions_updated_at
  before update on public.commissions
  for each row execute function public.set_updated_at();
