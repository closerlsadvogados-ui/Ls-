/**
 * Enums de domínio — fontes únicas de verdade para os estados do sistema.
 * Devem espelhar exatamente os tipos/CHECKs criados nas migrações do Postgres.
 */

/** Perfis de usuário interno (RBAC). O cliente do portal NÃO é um Role interno. */
export const Role = {
  ADMIN: 'admin',
  LAWYER: 'lawyer',
  FINANCE: 'finance',
  SDR: 'sdr',
  CLOSER: 'closer',
} as const;
export type Role = (typeof Role)[keyof typeof Role];

export const ALL_ROLES: Role[] = Object.values(Role);

export const ROLE_LABELS: Record<Role, string> = {
  [Role.ADMIN]: 'Administrador',
  [Role.LAWYER]: 'Advogado',
  [Role.FINANCE]: 'Financeiro',
  [Role.SDR]: 'SDR',
  [Role.CLOSER]: 'Closer',
};

/** Estágios do funil comercial (Módulo 2 — CRM). */
export const PipelineStage = {
  LEAD: 'lead',
  QUALIFICATION: 'qualification',
  DOCUMENTATION: 'documentation',
  CONTRACT: 'contract',
  IN_PROGRESS: 'in_progress',
  FINISHED: 'finished',
} as const;
export type PipelineStage = (typeof PipelineStage)[keyof typeof PipelineStage];

export const PIPELINE_ORDER: PipelineStage[] = [
  PipelineStage.LEAD,
  PipelineStage.QUALIFICATION,
  PipelineStage.DOCUMENTATION,
  PipelineStage.CONTRACT,
  PipelineStage.IN_PROGRESS,
  PipelineStage.FINISHED,
];

export const PIPELINE_LABELS: Record<PipelineStage, string> = {
  [PipelineStage.LEAD]: 'Lead',
  [PipelineStage.QUALIFICATION]: 'Qualificação',
  [PipelineStage.DOCUMENTATION]: 'Documentação',
  [PipelineStage.CONTRACT]: 'Contrato',
  [PipelineStage.IN_PROGRESS]: 'Em andamento',
  [PipelineStage.FINISHED]: 'Finalizado',
};

/** Serviços do escritório (Módulo 5). slug = chave estável. */
export const ServiceSlug = {
  SUPERENDIVIDAMENTO: 'superendividamento',
  REVISAO_BANCARIA: 'revisao-bancaria',
  CARTAO_CONSIGNADO: 'cartao-consignado',
  PLANEJAMENTO_PREVIDENCIARIO: 'planejamento-previdenciario',
  REVISAO_BENEFICIO: 'revisao-beneficio',
  ICMS_ENERGIA_SOLAR: 'icms-energia-solar',
  NOTIFICACAO_EXTRAJUDICIAL: 'notificacao-extrajudicial',
} as const;
export type ServiceSlug = (typeof ServiceSlug)[keyof typeof ServiceSlug];

/** Status do contrato + ciclo Clicksign (Módulo 6). */
export const ContractStatus = {
  DRAFT: 'draft',
  SENT: 'sent',
  SIGNED: 'signed',
  CANCELLED: 'cancelled',
} as const;
export type ContractStatus = (typeof ContractStatus)[keyof typeof ContractStatus];

/** Tipos de documento gerado automaticamente (Módulo 6). */
export const DocumentType = {
  CONTRACT: 'contract',
  POWER_OF_ATTORNEY: 'power_of_attorney',
  RECEIPT: 'receipt',
} as const;
export type DocumentType = (typeof DocumentType)[keyof typeof DocumentType];

/** Status de item de checklist / documento enviado (Módulos 5 e 6). */
export const DocumentStatus = {
  PENDING: 'pending',
  RECEIVED: 'received',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const;
export type DocumentStatus = (typeof DocumentStatus)[keyof typeof DocumentStatus];

/** Status financeiro (Módulo 7). */
export const PaymentStatus = {
  PENDING: 'pending',
  PAID: 'paid',
  OVERDUE: 'overdue',
  CANCELLED: 'cancelled',
} as const;
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];

export const PaymentMethod = {
  PIX: 'pix',
  BOLETO: 'boleto',
  CARD: 'card',
  TRANSFER: 'transfer',
  CASH: 'cash',
} as const;
export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod];

/** Status de agendamento (Módulo 8). */
export const AppointmentStatus = {
  SCHEDULED: 'scheduled',
  CONFIRMED: 'confirmed',
  DONE: 'done',
  CANCELLED: 'cancelled',
} as const;
export type AppointmentStatus = (typeof AppointmentStatus)[keyof typeof AppointmentStatus];

/** Direção da mensagem de WhatsApp (Módulo 3). */
export const MessageDirection = {
  INBOUND: 'inbound',
  OUTBOUND: 'outbound',
} as const;
export type MessageDirection = (typeof MessageDirection)[keyof typeof MessageDirection];

/** Tipos de evento de automação enviados ao n8n (Módulo 10). */
export const AutomationEventType = {
  NEW_CLIENT: 'new_client',
  CONTRACT_SIGNED: 'contract_signed',
  PAYMENT_RECEIVED: 'payment_received',
  DOCUMENT_PENDING: 'document_pending',
  HEARING_SCHEDULED: 'hearing_scheduled',
  PROCEDURAL_DEADLINE: 'procedural_deadline',
} as const;
export type AutomationEventType =
  (typeof AutomationEventType)[keyof typeof AutomationEventType];
