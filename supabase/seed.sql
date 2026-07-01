-- ============================================================
-- SEED — Serviços do escritório + checklists de documentos
-- ============================================================
-- Idempotente: pode ser reexecutado (on conflict do nothing / upsert).

insert into public.services (slug, name, description) values
  ('superendividamento', 'Superendividamento',
   'Repactuação de dívidas de pessoas superendividadas (Lei 14.181/2021).'),
  ('revisao-bancaria', 'Revisão Bancária',
   'Revisão de contratos e juros abusivos junto a instituições financeiras.'),
  ('cartao-consignado', 'Cartão Consignado (RMC/RCC)',
   'Discussão de RMC/RCC indevidas em benefícios e folha de pagamento.'),
  ('planejamento-previdenciario', 'Planejamento Previdenciário',
   'Análise e estratégia para a melhor aposentadoria.'),
  ('revisao-beneficio', 'Revisão de Benefício',
   'Revisão de valores e concessão de benefícios do INSS.'),
  ('icms-energia-solar', 'ICMS Energia Solar',
   'Recuperação/discussão de ICMS sobre energia solar.'),
  ('notificacao-extrajudicial', 'Notificação Extrajudicial',
   'Elaboração e envio de notificações extrajudiciais.')
on conflict (slug) do update
  set name = excluded.name, description = excluded.description;

-- --- Checklists por serviço ---
-- Reset dos itens para manter o seed determinístico.
delete from public.service_checklist_items
where service_id in (select id from public.services);

-- Documentos comuns (base) + específicos por serviço.
with s as (select id, slug from public.services)
insert into public.service_checklist_items (service_id, label, description, required, sort_order)
select s.id, i.label, i.description, i.required, i.sort_order
from s
join (values
  -- Superendividamento
  ('superendividamento', 'Documento de identidade (RG/CNH)', 'Cópia legível', true, 1),
  ('superendividamento', 'CPF', 'Cópia', true, 2),
  ('superendividamento', 'Comprovante de residência', 'Últimos 3 meses', true, 3),
  ('superendividamento', 'Comprovante de renda', 'Holerite/extrato', true, 4),
  ('superendividamento', 'Faturas e contratos das dívidas', 'Todas as dívidas atuais', true, 5),
  ('superendividamento', 'Extratos bancários', 'Últimos 3 meses', true, 6),

  -- Revisão Bancária
  ('revisao-bancaria', 'Documento de identidade (RG/CNH)', 'Cópia legível', true, 1),
  ('revisao-bancaria', 'CPF', 'Cópia', true, 2),
  ('revisao-bancaria', 'Contrato bancário', 'Contrato a ser revisado', true, 3),
  ('revisao-bancaria', 'Extratos/parcelas pagas', 'Comprovantes de pagamento', true, 4),
  ('revisao-bancaria', 'Comprovante de residência', 'Últimos 3 meses', true, 5),

  -- Cartão Consignado (RMC/RCC)
  ('cartao-consignado', 'Documento de identidade (RG/CNH)', 'Cópia legível', true, 1),
  ('cartao-consignado', 'CPF', 'Cópia', true, 2),
  ('cartao-consignado', 'Extrato do benefício (HISCON/INSS)', 'Histórico de créditos', true, 3),
  ('cartao-consignado', 'Extrato de empréstimos consignados', 'Detalhamento de descontos', true, 4),
  ('cartao-consignado', 'Comprovante de residência', 'Últimos 3 meses', true, 5),

  -- Planejamento Previdenciário
  ('planejamento-previdenciario', 'Documento de identidade (RG/CNH)', 'Cópia legível', true, 1),
  ('planejamento-previdenciario', 'CPF', 'Cópia', true, 2),
  ('planejamento-previdenciario', 'CNIS', 'Extrato do CNIS atualizado', true, 3),
  ('planejamento-previdenciario', 'Carteira de trabalho', 'Todas as páginas com registro', true, 4),
  ('planejamento-previdenciario', 'Carnês/GPS', 'Contribuições como autônomo, se houver', false, 5),

  -- Revisão de Benefício
  ('revisao-beneficio', 'Documento de identidade (RG/CNH)', 'Cópia legível', true, 1),
  ('revisao-beneficio', 'CPF', 'Cópia', true, 2),
  ('revisao-beneficio', 'Carta de concessão do benefício', 'Documento do INSS', true, 3),
  ('revisao-beneficio', 'CNIS', 'Extrato do CNIS atualizado', true, 4),
  ('revisao-beneficio', 'Comprovante de residência', 'Últimos 3 meses', true, 5),

  -- ICMS Energia Solar
  ('icms-energia-solar', 'Documento de identidade (RG/CNH)', 'Cópia legível', true, 1),
  ('icms-energia-solar', 'CPF/CNPJ', 'Titular da conta de energia', true, 2),
  ('icms-energia-solar', 'Faturas de energia elétrica', 'Últimos 12 meses', true, 3),
  ('icms-energia-solar', 'Comprovante de residência', 'Últimos 3 meses', true, 4),

  -- Notificação Extrajudicial
  ('notificacao-extrajudicial', 'Documento de identidade (RG/CNH)', 'Cópia legível', true, 1),
  ('notificacao-extrajudicial', 'CPF/CNPJ', 'Do solicitante', true, 2),
  ('notificacao-extrajudicial', 'Dados do notificado', 'Nome e endereço completos', true, 3),
  ('notificacao-extrajudicial', 'Documentos que embasam a notificação', 'Contratos, provas, etc.', true, 4)
) as i(slug, label, description, required, sort_order)
  on i.slug = s.slug;
