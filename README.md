# LS IA — Plataforma jurídica do escritório LS Advogados

SaaS para gestão jurídica: CRM, atendimento por WhatsApp com IA, geração e
assinatura de documentos, financeiro e portal do cliente.

> **Status:** Fundação (Fases 0–2) — scaffold + banco/RLS + login/RBAC.
> As demais fases (CRM, WhatsApp/IA, documentos, financeiro, agenda, portal,
> automações) estão planejadas e indicadas na interface.

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · Supabase · PostgreSQL ·
Evolution API (WhatsApp) · OpenAI · n8n · Clicksign.

## Arquitetura (Clean Architecture)

```
src/
├── core/                 # Regras de negócio (independentes de framework)
│   ├── domain/           #   entidades, value-objects, enums, contratos de repositório
│   ├── application/      #   casos de uso + interfaces de gateways (integrações)
│   └── shared/           #   Result, erros, guards
├── infrastructure/       # Implementações concretas (Supabase, OpenAI, Evolution, ...)
├── app/                  # Next.js (páginas, layouts, rotas de API/webhooks, actions)
├── components/           # Design system (React + Tailwind)
├── lib/                  # clients Supabase, DI container, auth helpers, utils
└── config/               # env, navegação
```

**Regra de dependência:** `app → application → domain`. A `infrastructure`
implementa as interfaces do `domain`. O domínio não conhece Next/Supabase/OpenAI.

## Módulos (visão geral)

| # | Módulo | Fase |
|---|--------|------|
| 1 | Login + RBAC (5 perfis) | ✅ Fundação |
| 2 | CRM + Pipeline | Fase 3 |
| 3 | WhatsApp (Evolution) | Fase 5 |
| 4 | IA Jurídica (RAG, nunca inventa) | Fase 5 |
| 5 | Serviços + Checklists | Fase 4 (leitura ✅) |
| 6 | Documentos + Clicksign | Fase 6 |
| 7 | Financeiro + Comissões | Fase 7 |
| 8 | Agenda + Lembretes | Fase 8 |
| 9 | Portal do Cliente | Fase 8 |
| 10 | Automações (n8n) | Fase 9 |
| 11 | Painel Administrativo | ✅ Fundação (base) |

## Perfis e permissões

`admin`, `lawyer`, `finance`, `sdr`, `closer`. A matriz de permissões vive em
`src/core/domain/enums/permissions.ts` (UI/route-guards) e é reforçada pelas
políticas **RLS** no banco (defesa final).

## Como rodar

1. **Dependências**
   ```bash
   npm install
   ```
2. **Variáveis de ambiente**
   ```bash
   cp .env.example .env.local   # preencha Supabase/OpenAI/etc.
   ```
3. **Banco de dados** (Supabase CLI)
   ```bash
   supabase start                       # ambiente local
   supabase db reset                    # aplica migrations + seed
   # ou, em projeto remoto:
   supabase db push
   ```
   As migrações estão em `supabase/migrations/` e o seed (7 serviços +
   checklists) em `supabase/seed.sql`.
4. **App**
   ```bash
   npm run dev        # http://localhost:3000
   npm run typecheck  # checagem de tipos
   npm run build
   ```

## Primeiro usuário (admin)

Como `enable_signup` está desativado, crie o primeiro admin pelo painel do
Supabase (Authentication → Add user) informando, em *User metadata*:

```json
{ "full_name": "Administrador LS", "role": "admin" }
```

O trigger `handle_new_user` cria o `profile` automaticamente. Depois, faça
login em `/login`.

## Banco de dados

- Migrações versionadas e idempotentes em `supabase/migrations/`.
- **RLS ativada em todas as tabelas** (`0010_rls_policies.sql`).
- Funções de autorização (`is_admin`, `has_role`, `is_staff`, `is_client_owner`)
  com `security definer` para evitar recursão de políticas.
- Busca semântica da IA via `pgvector` (`match_knowledge`).
