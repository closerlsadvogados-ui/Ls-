import { requirePermission } from '@lib/auth/session';
import { Action, Resource } from '@core/domain/enums/permissions';
import { ComingSoon } from '@components/ui/coming-soon';

export default async function AgendaPage() {
  await requirePermission(Action.VIEW, Resource.AGENDA);
  return <ComingSoon title="Agenda" phase="Fase 8 (Agenda + Lembretes)" />;
}
