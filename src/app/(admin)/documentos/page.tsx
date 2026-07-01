import { requirePermission } from '@lib/auth/session';
import { Action, Resource } from '@core/domain/enums/permissions';
import { ComingSoon } from '@components/ui/coming-soon';

export default async function DocumentsPage() {
  await requirePermission(Action.VIEW, Resource.DOCUMENTS);
  return <ComingSoon title="Documentos" phase="Fase 6 (Geração + Clicksign)" />;
}
