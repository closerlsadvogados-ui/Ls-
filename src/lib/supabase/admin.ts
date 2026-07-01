import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { publicEnv } from '@config/env';
import { serverEnv } from '@config/env';
import type { Database } from '@infra/database/supabase/types';

/**
 * Cliente com SERVICE ROLE — IGNORA RLS.
 * Uso EXCLUSIVO em código de servidor confiável: webhooks (Evolution,
 * Clicksign), jobs do n8n e criação de usuários pelo Admin.
 * NUNCA importar em Client Components.
 */
export function createSupabaseAdminClient() {
  const env = serverEnv();
  if (!env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY não configurada.');
  }
  return createClient<Database>(
    publicEnv.NEXT_PUBLIC_SUPABASE_URL,
    env.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: { autoRefreshToken: false, persistSession: false },
    },
  );
}
