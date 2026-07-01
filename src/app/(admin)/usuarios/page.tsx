import { requirePermission } from '@lib/auth/session';
import { getContainer } from '@lib/di/container';
import { Action, Resource } from '@core/domain/enums/permissions';
import { ROLE_LABELS } from '@core/domain/enums';

export const dynamic = 'force-dynamic';

/**
 * Usuários (Módulo 1) — lista os perfis internos. Somente Admin (VIEW USERS).
 * Criação/edição de usuários (admin.createUser) entra junto com a Fase 2+.
 */
export default async function UsersPage() {
  await requirePermission(Action.VIEW, Resource.USERS);
  const { profileRepository } = getContainer();
  const profiles = await profileRepository.list();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-brand-900">Usuários</h1>
        <p className="text-sm text-brand-500">Equipe interna e seus perfis de acesso.</p>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-brand-500">
            <tr>
              <th className="px-4 py-3 font-medium">Nome</th>
              <th className="px-4 py-3 font-medium">E-mail</th>
              <th className="px-4 py-3 font-medium">Perfil</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {profiles.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-medium text-brand-900">{p.fullName}</td>
                <td className="px-4 py-3 text-brand-600">{p.email}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-700">
                    {ROLE_LABELS[p.role]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={
                      p.active
                        ? 'text-green-600'
                        : 'text-slate-400'
                    }
                  >
                    {p.active ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
              </tr>
            ))}
            {profiles.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-brand-400">
                  Nenhum usuário cadastrado ainda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
