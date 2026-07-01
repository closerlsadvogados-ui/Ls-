import { requireProfile } from '@lib/auth/session';
import { createSupabaseServerClient } from '@lib/supabase/server';
import { MetricCard } from '@components/ui/metric-card';
import { PIPELINE_LABELS, PIPELINE_ORDER } from '@core/domain/enums';

export const dynamic = 'force-dynamic';

/**
 * Dashboard administrativo (Módulo 11).
 * Nesta fundação exibe métricas de clientes/pipeline (dados reais) e reserva
 * os demais indicadores para as próximas fases (financeiro, contratos, msgs).
 */
export default async function DashboardPage() {
  const profile = await requireProfile();
  const supabase = createSupabaseServerClient();

  const { count: clientsCount } = await supabase
    .from('clients')
    .select('*', { count: 'exact', head: true });

  // Distribuição por estágio do pipeline.
  const stageCounts: Record<string, number> = {};
  await Promise.all(
    PIPELINE_ORDER.map(async (stage) => {
      const { count } = await supabase
        .from('clients')
        .select('*', { count: 'exact', head: true })
        .eq('pipeline_stage', stage);
      stageCounts[stage] = count ?? 0;
    }),
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-brand-900">
          Olá, {profile.fullName.split(' ')[0]} 👋
        </h1>
        <p className="text-sm text-brand-500">Visão geral do escritório LS Advogados.</p>
      </div>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-400">
          Indicadores
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard label="Clientes cadastrados" value={clientsCount ?? 0} />
          <MetricCard label="Contratos assinados" value="—" soon />
          <MetricCard label="Faturamento (mês)" value="—" soon />
          <MetricCard label="Mensagens enviadas" value="—" soon />
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-400">
          Funil de clientes
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {PIPELINE_ORDER.map((stage) => (
            <MetricCard
              key={stage}
              label={PIPELINE_LABELS[stage]}
              value={stageCounts[stage] ?? 0}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
