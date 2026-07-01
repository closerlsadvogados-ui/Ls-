import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@lib/supabase/server';

/** Encerra a sessão e volta para o login. */
export async function POST(request: NextRequest) {
  const supabase = createSupabaseServerClient();
  await supabase.auth.signOut();
  return NextResponse.redirect(new URL('/login', request.url));
}
