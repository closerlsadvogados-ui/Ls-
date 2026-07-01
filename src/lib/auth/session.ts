import 'server-only';
import { redirect } from 'next/navigation';
import { getContainer } from '@lib/di/container';
import type { Profile } from '@core/domain/entities/profile';
import type { Role } from '@core/domain/enums';
import { Action, Resource } from '@core/domain/enums/permissions';

/**
 * Helpers de sessão/autorização para Server Components, layouts e Server Actions.
 * A segurança final está nas RLS; aqui garantimos UX correta e route-guards.
 */

/** Retorna o Profile do usuário autenticado ou null. */
export async function getCurrentProfile(): Promise<Profile | null> {
  const { authService, profileRepository } = getContainer();
  const session = await authService.getSession();
  if (!session) return null;
  return profileRepository.findById(session.userId);
}

/** Exige autenticação (staff). Redireciona para /login se ausente/inativo. */
export async function requireProfile(): Promise<Profile> {
  const profile = await getCurrentProfile();
  if (!profile || !profile.active) {
    redirect('/login');
  }
  return profile;
}

/** Exige um dos perfis informados. Redireciona para /acesso-negado caso contrário. */
export async function requireRole(roles: Role[]): Promise<Profile> {
  const profile = await requireProfile();
  if (!roles.includes(profile.role)) {
    redirect('/acesso-negado');
  }
  return profile;
}

/** Exige permissão de ação sobre um recurso. */
export async function requirePermission(
  action: Action,
  resource: Resource,
): Promise<Profile> {
  const profile = await requireProfile();
  if (!profile.can(action, resource)) {
    redirect('/acesso-negado');
  }
  return profile;
}
