-- ============================================================
-- 0008 — IA Jurídica: base de conhecimento (RAG) e conversas
-- ============================================================
-- Módulo 4. A IA responde SOMENTE com base nesta base (nunca inventa).

-- Dimensão 1536 = text-embedding-3-small (OPENAI_EMBEDDING_MODEL).
create table if not exists public.ai_knowledge_base (
  id          uuid primary key default gen_random_uuid(),
  service_id  uuid references public.services (id) on delete set null,
  title       text not null,
  content     text not null,
  embedding   vector(1536),
  active      boolean not null default true,
  created_by  uuid references public.profiles (id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.ai_knowledge_base is
  'Conhecimento curado do escritório. Fonte ÚNICA das respostas da IA (RAG).';

-- Índice ANN para busca por similaridade (cosine).
create index if not exists idx_kb_embedding
  on public.ai_knowledge_base using ivfflat (embedding vector_cosine_ops)
  with (lists = 100);

drop trigger if exists trg_kb_updated_at on public.ai_knowledge_base;
create trigger trg_kb_updated_at
  before update on public.ai_knowledge_base
  for each row execute function public.set_updated_at();

-- --- Função de busca semântica (consumida pelo AIGateway) ---
create or replace function public.match_knowledge(
  query_embedding vector(1536),
  match_threshold float default 0.7,
  match_count int default 5
)
returns table (id uuid, title text, content text, similarity float)
language sql
stable
as $$
  select
    kb.id,
    kb.title,
    kb.content,
    1 - (kb.embedding <=> query_embedding) as similarity
  from public.ai_knowledge_base kb
  where kb.active = true
    and kb.embedding is not null
    and 1 - (kb.embedding <=> query_embedding) > match_threshold
  order by kb.embedding <=> query_embedding
  limit match_count;
$$;

-- --- Conversas com a IA (portal/whatsapp) ---
create table if not exists public.ai_conversations (
  id            uuid primary key default gen_random_uuid(),
  client_id     uuid references public.clients (id) on delete cascade,
  channel       text not null default 'portal',   -- 'portal' | 'whatsapp'
  escalated     boolean not null default false,
  escalated_to  uuid references public.profiles (id) on delete set null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists idx_ai_conversations_client on public.ai_conversations (client_id);

drop trigger if exists trg_ai_conversations_updated_at on public.ai_conversations;
create trigger trg_ai_conversations_updated_at
  before update on public.ai_conversations
  for each row execute function public.set_updated_at();

create table if not exists public.ai_messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations (id) on delete cascade,
  role            text not null check (role in ('user', 'assistant', 'system')),
  content         text not null,
  sources         jsonb,                 -- trechos da base usados na resposta
  created_at      timestamptz not null default now()
);

create index if not exists idx_ai_messages_conversation
  on public.ai_messages (conversation_id, created_at);
