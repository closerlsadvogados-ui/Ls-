import { requirePermission } from '@lib/auth/session';
import { Action, Resource } from '@core/domain/enums/permissions';
import { ComingSoon } from '@components/ui/coming-soon';

export default async function CommissionsPage() {
  await requirePermission(Action.VIEW, Resource.COMMISSIONS);
  return <ComingSoon title="Comissões" phase="Fase 7 (Financeiro)" />;
}
