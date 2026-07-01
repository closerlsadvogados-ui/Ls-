/**
 * Result<T> — padrão funcional para retorno de operações que podem falhar
 * sem usar exceções para fluxo de controle de regras de negócio.
 *
 * Usado por value-objects e use-cases. Mantém o domínio previsível e testável.
 */

import type { DomainError } from './errors';

export type Result<T> = Ok<T> | Err;

export interface Ok<T> {
  readonly ok: true;
  readonly value: T;
}

export interface Err {
  readonly ok: false;
  readonly error: DomainError;
}

export const ok = <T>(value: T): Ok<T> => ({ ok: true, value });

export const err = (error: DomainError): Err => ({ ok: false, error });

export const isOk = <T>(result: Result<T>): result is Ok<T> => result.ok;

export const isErr = <T>(result: Result<T>): result is Err => !result.ok;

/** Extrai o valor ou lança — usar apenas quando o erro já foi tratado. */
export const unwrap = <T>(result: Result<T>): T => {
  if (result.ok) return result.value;
  throw result.error;
};
