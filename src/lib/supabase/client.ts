'use client';
import { createBrowserClient } from '@supabase/ssr';
import { publicEnv } from '@config/env';
import type { Database } from '@infra/database/supabase/types';

/** Cliente Supabase para uso no browser (Client Components). Respeita RLS. */
export function createSupabaseBrowserClient() {
  return createBrowserClient<Database>(
    publicEnv.NEXT_PUBLIC_SUPABASE_URL,
    publicEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}
