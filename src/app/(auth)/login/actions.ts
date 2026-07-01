'use server';

import { redirect } from 'next/navigation';
import { getContainer } from '@lib/di/container';
import { DomainError } from '@core/shared/errors';

export interface LoginState {
  error?: string;
}

/**
 * Server Action de login por e-mail e senha (Módulo 1).
 * Em caso de sucesso, redireciona para o destino solicitado ou o dashboard.
 */
export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const redirectTo = String(formData.get('redirectTo') ?? '/dashboard') || '/dashboard';

  if (!email || !password) {
    return { error: 'Informe e-mail e senha.' };
  }

  const { authService } = getContainer();
  try {
    await authService.signInWithPassword(email, password);
  } catch (err) {
    if (err instanceof DomainError) return { error: err.message };
    return { error: 'Não foi possível entrar. Tente novamente.' };
  }

  redirect(redirectTo.startsWith('/') ? redirectTo : '/dashboard');
}

/** Envia magic link (login sem senha) por e-mail. */
export async function magicLinkAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim();
  if (!email) return { error: 'Informe seu e-mail.' };

  const { authService } = getContainer();
  try {
    await authService.signInWithEmail(
      email,
      `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
    );
    return { error: undefined };
  } catch {
    return { error: 'Não foi possível enviar o link de acesso.' };
  }
}
