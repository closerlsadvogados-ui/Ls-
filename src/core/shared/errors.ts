/**
 * Hierarquia de erros de domínio. Cada erro carrega um `code` estável
 * (útil para i18n/telemetria) e uma mensagem legível em português.
 */

export abstract class DomainError extends Error {
  abstract readonly code: string;
  abstract readonly httpStatus: number;

  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

/** Dados de entrada inválidos (ex.: CPF malformado). */
export class ValidationError extends DomainError {
  readonly code = 'VALIDATION_ERROR';
  readonly httpStatus = 422;
}

/** Recurso não encontrado. */
export class NotFoundError extends DomainError {
  readonly code = 'NOT_FOUND';
  readonly httpStatus = 404;

  constructor(resource: string, id?: string) {
    super(id ? `${resource} não encontrado: ${id}` : `${resource} não encontrado`);
  }
}

/** Usuário autenticado mas sem permissão para a ação. */
export class ForbiddenError extends DomainError {
  readonly code = 'FORBIDDEN';
  readonly httpStatus = 403;

  constructor(message = 'Você não tem permissão para realizar esta ação.') {
    super(message);
  }
}

/** Não autenticado. */
export class UnauthorizedError extends DomainError {
  readonly code = 'UNAUTHORIZED';
  readonly httpStatus = 401;

  constructor(message = 'Autenticação necessária.') {
    super(message);
  }
}

/** Violação de regra de negócio (ex.: mover pipeline para estágio inválido). */
export class BusinessRuleError extends DomainError {
  readonly code = 'BUSINESS_RULE_VIOLATION';
  readonly httpStatus = 409;
}

/** Falha em integração externa (Evolution, OpenAI, Clicksign, n8n). */
export class IntegrationError extends DomainError {
  readonly code = 'INTEGRATION_ERROR';
  readonly httpStatus = 502;

  constructor(
    readonly provider: string,
    message: string,
  ) {
    super(`[${provider}] ${message}`);
  }
}
