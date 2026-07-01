import { Guard } from '@core/shared/guard';
import { ValidationError } from '@core/shared/errors';
import { err, ok, type Result } from '@core/shared/result';

/**
 * Phone — telefone brasileiro no padrão E.164 (ex.: 5511999998888).
 * Essencial para casar mensagens da Evolution API com o cadastro do cliente.
 */
export class Phone {
  private constructor(private readonly e164: string) {}

  static create(raw: string): Result<Phone> {
    if (Guard.isEmptyString(raw)) {
      return err(new ValidationError('Telefone é obrigatório.'));
    }
    const normalized = Phone.normalize(raw);
    // 55 (país) + DDD (2) + número (8 ou 9) = 12 ou 13 dígitos
    if (normalized.length < 12 || normalized.length > 13) {
      return err(new ValidationError('Telefone inválido. Use DDD + número.'));
    }
    return ok(new Phone(normalized));
  }

  /** Garante o prefixo 55 (Brasil) e remove formatação. */
  static normalize(raw: string): string {
    let digits = Guard.onlyDigits(raw);
    if (!digits.startsWith('55') && (digits.length === 10 || digits.length === 11)) {
      digits = `55${digits}`;
    }
    return digits;
  }

  get value(): string {
    return this.e164;
  }

  /** Formato (00) 00000-0000 para exibição. */
  formatted(): string {
    const local = this.e164.startsWith('55') ? this.e164.slice(2) : this.e164;
    if (local.length === 11) {
      return local.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return local.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  }

  equals(other: Phone): boolean {
    return this.e164 === other.e164;
  }
}
