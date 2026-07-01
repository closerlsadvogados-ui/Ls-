import { requirePermission } from '@lib/auth/session';
import { Action, Resource } from '@core/domain/enums/permissions';
import { ComingSoon } from '@components/ui/coming-soon';

export default async function ReportsPage() {
  await requirePermission(Action.VIEW, Resource.REPORTS);
  return <ComingSoon title="Relatórios" phase="Fase 9 (Dashboard + Relatórios)" />;
}
