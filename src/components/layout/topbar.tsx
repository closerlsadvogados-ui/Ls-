import { ROLE_LABELS } from '@core/domain/enums';
import type { Role } from '@core/domain/enums';

/** Cabeçalho do painel com identificação do usuário e logout. */
export function Topbar({ name, role }: { name: string; role: Role }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="md:hidden text-lg font-semibold text-brand-900">LS IA</div>
      <div className="ml-auto flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-brand-900">{name}</p>
          <p className="text-xs text-brand-500">{ROLE_LABELS[role]}</p>
        </div>
        <form action="/logout" method="post">
          <button
            type="submit"
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-brand-700 hover:bg-slate-50"
          >
            Sair
          </button>
        </form>
      </div>
    </header>
  );
}
