/**
 * Validação e tipagem das variáveis de ambiente (fail-fast).
 * Separa o que é público (client) do que é secreto (server).
 */
import { z } from 'zod';

const publicSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_APP_NAME: z.string().default('LS IA'),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
});

/** Variáveis públicas — seguras para o browser. */
export const publicEnv = publicSchema.parse({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
});

const serverSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_CHAT_MODEL: z.string().default('gpt-4o-mini'),
  OPENAI_EMBEDDING_MODEL: z.string().default('text-embedding-3-small'),
  EVOLUTION_API_URL: z.string().optional(),
  EVOLUTION_API_KEY: z.string().optional(),
  EVOLUTION_INSTANCE_NAME: z.string().optional(),
  EVOLUTION_WEBHOOK_TOKEN: z.string().optional(),
  CLICKSIGN_API_URL: z.string().optional(),
  CLICKSIGN_ACCESS_TOKEN: z.string().optional(),
  CLICKSIGN_WEBHOOK_SECRET: z.string().optional(),
  N8N_WEBHOOK_BASE_URL: z.string().optional(),
  N8N_WEBHOOK_TOKEN: z.string().optional(),
});

/**
 * Variáveis de servidor. Só devem ser lidas em código server-side.
 * Lazy para não quebrar o build do client.
 */
export function serverEnv() {
  return serverSchema.parse(process.env);
}
