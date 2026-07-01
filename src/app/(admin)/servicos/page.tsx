import { requirePermission } from '@lib/auth/session';
import { createSupabaseServerClient } from '@lib/supabase/server';
import { Action, Resource } from '@core/domain/enums/permissions';

export const dynamic = 'force-dynamic';

/**
 * Serviços (Módulo 5) — lista o catálogo com a contagem de itens de checklist.
 * Leitura já funcional sobre o seed. CRUD completo entra na Fase 4.
 */
export default async function ServicesPage() {
  await requirePermission(Action.VIEW, Resource.SERVICES);
  const supabase = createSupabaseServerClient();

  const { data: services } = await supabase
    .from('services')
    .select('id, name, slug, description, active')
    .order('name');

  // Contagem de itens de checklist por serviço.
  const counts: Record<string, number> = {};
  await Promise.all(
    (services ?? []).map(async (s) => {
      const { count } = await supabase
        .from('service_checklist_items')
        .select('*', { count: 'exact', head: true })
        .eq('service_id', s.id);
      counts[s.id] = count ?? 0;
    }),
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-brand-900">Serviços</h1>
        <p className="text-sm text-brand-500">
          Catálogo de serviços do escritório e seus checklists de documentos.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {(services ?? []).map((s) => (
          <div key={s.id} className="card p-5">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-brand-900">{s.name}</h3>
              <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-600">
                {counts[s.id] ?? 0} docs
              </span>
            </div>
            {s.description && (
              <p className="mt-2 text-sm text-brand-500">{s.description}</p>
            )}
          </div>
        ))}
        {(!services || services.length === 0) && (
          <p className="text-sm text-brand-400">
            Nenhum serviço cadastrado. Rode o seed do banco (supabase/seed.sql).
          </p>
        )}
      </div>
    </div>
  );
}
