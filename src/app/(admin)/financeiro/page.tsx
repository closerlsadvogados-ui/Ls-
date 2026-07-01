import { requirePermission } from '@lib/auth/session';
import { Action, Resource } from '@core/domain/enums/permissions';
import { ComingSoon } from '@components/ui/coming-soon';

export default async function FinancePage() {
  await requirePermission(Action.VIEW, Resource.FINANCE);
  return <ComingSoon title="Financeiro" phase="Fase 7 (Honorários + Pagamentos)" />;
}
