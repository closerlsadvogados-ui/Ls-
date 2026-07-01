-- ============================================================
-- 0010 — Row Level Security (RLS)
-- ============================================================
-- Defesa final por perfil. A camada de aplicação (permissions.ts) espelha
-- estas regras para UI, mas o banco é a fonte de verdade da autorização.
--
-- Observação: o SUPABASE_SERVICE_ROLE_KEY (webhooks/jobs) ignora RLS por
-- design — usado apenas no servidor para Evolution/Clicksign/n8n.

-- Helper: o usuário atual é o dono (portal) do cliente informado?
create or replace function public.is_client_owner(client_uuid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.clients
    where id = client_uuid and auth_user_id = auth.uid()
  );
$$;

-- Habilita RLS em todas as tabelas.
alter table public.profiles                enable row level security;
alter table public.clients                 enable row level security;
alter table public.client_history          enable row level security;
alter table public.services                enable row level security;
alter table public.service_checklist_items enable row level security;
alter table public.cases                   enable row level security;
alter table public.client_documents        enable row level security;
alter table public.document_templates      enable row level security;
alter table public.contracts               enable row level security;
alter table public.invoices                enable row level security;
alter table public.invoice_installments    enable row level security;
alter table public.payments                enable row level security;
alter table public.commissions             enable row level security;
alter table public.appointments            enable row level security;
alter table public.whatsapp_conversations  enable row level security;
alter table public.whatsapp_messages       enable row level security;
alter table public.ai_knowledge_base       enable row level security;
alter table public.ai_conversations        enable row level security;
alter table public.ai_messages             enable row level security;
alter table public.automation_events       enable row level security;
alter table public.audit_log               enable row level security;

-- ============================================================
-- PROFILES
-- ============================================================
create policy "profiles_select_staff" on public.profiles
  for select using (public.is_staff());
create policy "profiles_update_self" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());
create policy "profiles_admin_all" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- CLIENTS  (staff conforme perfil + portal do próprio cliente)
-- ============================================================
create policy "clients_select_staff" on public.clients
  for select using (public.is_staff());
create policy "clients_select_portal" on public.clients
  for select using (auth_user_id = auth.uid());
create policy "clients_insert_staff" on public.clients
  for insert with check (public.has_role(array['admin','sdr','closer','lawyer']::user_role[]));
create policy "clients_update_staff" on public.clients
  for update using (public.has_role(array['admin','sdr','closer','lawyer']::user_role[]))
  with check (public.has_role(array['admin','sdr','closer','lawyer']::user_role[]));
create policy "clients_delete_admin" on public.clients
  for delete using (public.is_admin());

-- ============================================================
-- CLIENT_HISTORY
-- ============================================================
create policy "client_history_select" on public.client_history
  for select using (public.is_staff() or public.is_client_owner(client_id));
create policy "client_history_insert_staff" on public.client_history
  for insert with check (public.is_staff());

-- ============================================================
-- SERVICES + CHECKLIST  (leitura ampla; escrita admin)
-- ============================================================
create policy "services_select_all" on public.services
  for select using (public.is_staff() or auth.uid() is not null);
create policy "services_admin_write" on public.services
  for all using (public.is_admin()) with check (public.is_admin());

create policy "checklist_select_all" on public.service_checklist_items
  for select using (public.is_staff() or auth.uid() is not null);
create policy "checklist_admin_write" on public.service_checklist_items
  for all using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- CASES
-- ============================================================
create policy "cases_select" on public.cases
  for select using (public.is_staff() or public.is_client_owner(client_id));
create policy "cases_write_staff" on public.cases
  for all using (public.has_role(array['admin','lawyer','closer','sdr']::user_role[]))
  with check (public.has_role(array['admin','lawyer','closer','sdr']::user_role[]));

-- ============================================================
-- CLIENT_DOCUMENTS  (portal pode ver e enviar os próprios)
-- ============================================================
create policy "client_docs_select" on public.client_documents
  for select using (public.is_staff() or public.is_client_owner(client_id));
create policy "client_docs_insert" on public.client_documents
  for insert with check (public.is_staff() or public.is_client_owner(client_id));
create policy "client_docs_update_staff" on public.client_documents
  for update using (public.is_staff()) with check (public.is_staff());

-- ============================================================
-- DOCUMENT_TEMPLATES  (admin/advogado gerenciam)
-- ============================================================
create policy "templates_select_staff" on public.document_templates
  for select using (public.is_staff());
create policy "templates_write" on public.document_templates
  for all using (public.has_role(array['admin','lawyer']::user_role[]))
  with check (public.has_role(array['admin','lawyer']::user_role[]));

-- ============================================================
-- CONTRACTS
-- ============================================================
create policy "contracts_select" on public.contracts
  for select using (public.is_staff() or public.is_client_owner(client_id));
create policy "contracts_write_staff" on public.contracts
  for all using (public.has_role(array['admin','lawyer','closer']::user_role[]))
  with check (public.has_role(array['admin','lawyer','closer']::user_role[]));

-- ============================================================
-- FINANCEIRO  (financeiro + admin; closer vê comissões próprias;
--              portal vê faturas/parcelas próprias)
-- ============================================================
create policy "invoices_select" on public.invoices
  for select using (
    public.has_role(array['admin','finance']::user_role[])
    or public.is_client_owner(client_id)
  );
create policy "invoices_write_finance" on public.invoices
  for all using (public.has_role(array['admin','finance']::user_role[]))
  with check (public.has_role(array['admin','finance']::user_role[]));

create policy "installments_select" on public.invoice_installments
  for select using (
    public.has_role(array['admin','finance']::user_role[])
    or exists (
      select 1 from public.invoices i
      where i.id = invoice_id and public.is_client_owner(i.client_id)
    )
  );
create policy "installments_write_finance" on public.invoice_installments
  for all using (public.has_role(array['admin','finance']::user_role[]))
  with check (public.has_role(array['admin','finance']::user_role[]));

create policy "payments_finance" on public.payments
  for all using (public.has_role(array['admin','finance']::user_role[]))
  with check (public.has_role(array['admin','finance']::user_role[]));

create policy "commissions_select" on public.commissions
  for select using (
    public.has_role(array['admin','finance']::user_role[])
    or closer_id = auth.uid()
  );
create policy "commissions_write_finance" on public.commissions
  for all using (public.has_role(array['admin','finance']::user_role[]))
  with check (public.has_role(array['admin','finance']::user_role[]));

-- ============================================================
-- AGENDA
-- ============================================================
create policy "appointments_select" on public.appointments
  for select using (public.is_staff() or public.is_client_owner(client_id));
create policy "appointments_write_staff" on public.appointments
  for all using (public.is_staff()) with check (public.is_staff());

-- ============================================================
-- WHATSAPP  (somente staff; inbound/outbound gravado via service role)
-- ============================================================
create policy "wa_conversations_staff" on public.whatsapp_conversations
  for all using (public.is_staff()) with check (public.is_staff());
create policy "wa_messages_staff" on public.whatsapp_messages
  for all using (public.is_staff()) with check (public.is_staff());

-- ============================================================
-- IA JURÍDICA
-- ============================================================
create policy "kb_select_staff" on public.ai_knowledge_base
  for select using (public.is_staff());
create policy "kb_write" on public.ai_knowledge_base
  for all using (public.has_role(array['admin','lawyer']::user_role[]))
  with check (public.has_role(array['admin','lawyer']::user_role[]));

create policy "ai_conversations_select" on public.ai_conversations
  for select using (public.is_staff() or public.is_client_owner(client_id));
create policy "ai_conversations_write" on public.ai_conversations
  for all using (public.is_staff() or public.is_client_owner(client_id))
  with check (public.is_staff() or public.is_client_owner(client_id));

create policy "ai_messages_select" on public.ai_messages
  for select using (
    public.is_staff()
    or exists (
      select 1 from public.ai_conversations c
      where c.id = conversation_id and public.is_client_owner(c.client_id)
    )
  );
create policy "ai_messages_insert" on public.ai_messages
  for insert with check (
    public.is_staff()
    or exists (
      select 1 from public.ai_conversations c
      where c.id = conversation_id and public.is_client_owner(c.client_id)
    )
  );

-- ============================================================
-- AUTOMAÇÕES + AUDITORIA  (somente admin via cliente autenticado;
--                          gravação normal via service role)
-- ============================================================
create policy "automation_admin" on public.automation_events
  for all using (public.is_admin()) with check (public.is_admin());
create policy "audit_select_admin" on public.audit_log
  for select using (public.is_admin());
