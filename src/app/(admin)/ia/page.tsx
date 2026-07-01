import { requirePermission } from '@lib/auth/session';
import { Action, Resource } from '@core/domain/enums/permissions';
import { ComingSoon } from '@components/ui/coming-soon';

export default async function AiPage() {
  await requirePermission(Action.VIEW, Resource.AI);
  return <ComingSoon title="IA Jurídica" phase="Fase 5 (RAG + Guardrails)" />;
}
