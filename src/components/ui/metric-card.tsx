import { cn } from '@lib/utils/cn';

interface MetricCardProps {
  label: string;
  value: string | number;
  hint?: string;
  soon?: boolean;
}

/** Cartão de métrica do dashboard. */
export function MetricCard({ label, value, hint, soon }: MetricCardProps) {
  return (
    <div className={cn('card p-5', soon && 'opacity-60')}>
      <p className="text-sm font-medium text-brand-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-brand-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-brand-400">{hint}</p>}
      {soon && (
        <span className="mt-2 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
          disponível nas próximas fases
        </span>
      )}
    </div>
  );
}
