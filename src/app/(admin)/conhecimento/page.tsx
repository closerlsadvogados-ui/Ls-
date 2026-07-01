import { requirePermission } from '@lib/auth/session';
import { Action, Resource } from '@core/domain/enums/permissions';
import { ComingSoon } from '@components/ui/coming-soon';

export default async function KnowledgePage() {
  await requirePermission(Action.VIEW, Resource.KNOWLEDGE_BASE);
  return <ComingSoon title="Base de Conhecimento" phase="Fase 5 (IA Jurídica / RAG)" />;
}
