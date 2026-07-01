import type { AutomationEventType } from '@core/domain/enums';

/**
 * AutomationDispatcher — publica eventos de domínio para o n8n. Módulo 10.
 * O n8n consome e dispara fluxos (mensagens WhatsApp, lembretes, etc.).
 */
export interface AutomationDispatcher {
  dispatch(event: {
    type: AutomationEventType;
    payload: Record<string, unknown>;
    /** id correlacionado (cliente, contrato...) para rastreabilidade. */
    correlationId?: string;
  }): Promise<void>;
}
