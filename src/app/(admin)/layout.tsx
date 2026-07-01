import { requireProfile } from '@lib/auth/session';
import { visibleResources } from '@core/domain/enums/permissions';
import { NAV_ITEMS } from '@config/navigation';
import { Sidebar } from '@components/layout/sidebar';
import { Topbar } from '@components/layout/topbar';

/**
 * Layout do painel interno. Exige usuário autenticado (staff) e monta a
 * navegação filtrada pelas permissões do perfil (RBAC — Módulo 1).
 */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await requireProfile();

  const allowed = new Set(visibleResources(profile.role));
  const items = NAV_ITEMS.filter((item) => allowed.has(item.resource));

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar items={items} />
      <div className="flex flex-1 flex-col">
        <Topbar name={profile.fullName} role={profile.role} />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
