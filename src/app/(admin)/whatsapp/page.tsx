import { requirePermission } from '@lib/auth/session';
import { Action, Resource } from '@core/domain/enums/permissions';
import { ComingSoon } from '@components/ui/coming-soon';

export default async function WhatsappPage() {
  await requirePermission(Action.VIEW, Resource.WHATSAPP);
  return <ComingSoon title="WhatsApp" phase="Fase 5 (Evolution API + IA)" />;
}
