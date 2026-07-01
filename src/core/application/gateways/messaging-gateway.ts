/**
 * MessagingGateway — abstrai o provedor de WhatsApp (Evolution API).
 * Módulo 3. Implementado em infrastructure/messaging/evolution.
 */
export interface OutboundMessage {
  toPhoneE164: string;
  text: string;
}

export interface InboundMessage {
  fromPhoneE164: string;
  text: string;
  providerMessageId: string;
  receivedAt: Date;
  /** Payload bruto do provedor, preservado para auditoria. */
  raw: unknown;
}

export interface MessagingGateway {
  sendText(message: OutboundMessage): Promise<{ providerMessageId: string }>;
  /** Normaliza o webhook bruto da Evolution em InboundMessage (ou null se não for mensagem de texto). */
  parseWebhook(payload: unknown): InboundMessage | null;
}
