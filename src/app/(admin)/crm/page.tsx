import { requirePermission } from '@lib/auth/session';
import { Action, Resource } from '@core/domain/enums/permissions';
import { ComingSoon } from '@components/ui/coming-soon';

export default async function CrmPage() {
  await requirePermission(Action.VIEW, Resource.CRM);
  return <ComingSoon title="CRM / Clientes" phase="Fase 3 (CRM + Pipeline)" />;
}
