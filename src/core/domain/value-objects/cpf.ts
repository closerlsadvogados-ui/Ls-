import { Guard } from '@core/shared/guard';
import { ValidationError } from '@core/shared/errors';
import { err, ok, type Result } from '@core/shared/result';

/**
 * CPF — value object com validação dos dígitos verificadores.
 * Armazenado internamente apenas com dígitos; formata sob demanda.
 */
export class CPF {
  private constructor(private readonly digits: string) {}

  static create(raw: string): Result<CPF> {
    if (Guard.isEmptyString(raw)) {
      return err(new ValidationError('CPF é obrigatório.'));
    }
    const digits = Guard.onlyDigits(raw);
    if (!CPF.isValid(digits)) {
      return err(new ValidationError('CPF inválido.'));
    }
    return ok(new CPF(digits));
  }

  /** Valida tamanho, sequências repetidas e dígitos verificadores. */
  static isValid(input: string): boolean {
    const cpf = Guard.onlyDigits(input);
    if (cpf.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(cpf)) return false; // 000.000.000-00 etc.

    const calcCheckDigit = (slice: string, factor: number): number => {
      let total = 0;
      for (const char of slice) {
        total += Number(char) * factor--;
      }
      const remainder = (total * 10) % 11;
      return remainder === 10 ? 0 : remainder;
    };

    const d1 = calcCheckDigit(cpf.slice(0, 9), 10);
    if (d1 !== Number(cpf[9])) return false;

    const d2 = calcCheckDigit(cpf.slice(0, 10), 11);
    if (d2 !== Number(cpf[10])) return false;

    return true;
  }

  get value(): string {
    return this.digits;
  }

  /** Retorna no formato 000.000.000-00 */
  formatted(): string {
    return this.digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }

  equals(other: CPF): boolean {
    return this.digits === other.digits;
  }
}
