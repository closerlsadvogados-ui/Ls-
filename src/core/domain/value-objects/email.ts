import { Guard } from '@core/shared/guard';
import { ValidationError } from '@core/shared/errors';
import { err, ok, type Result } from '@core/shared/result';

/** Email — value object normalizado (lowercase, trim). */
export class Email {
  private constructor(private readonly address: string) {}

  static create(raw: string): Result<Email> {
    if (Guard.isEmptyString(raw)) {
      return err(new ValidationError('E-mail é obrigatório.'));
    }
    const normalized = raw.trim().toLowerCase();
    if (!Guard.isValidEmail(normalized)) {
      return err(new ValidationError('E-mail inválido.'));
    }
    return ok(new Email(normalized));
  }

  get value(): string {
    return this.address;
  }

  equals(other: Email): boolean {
    return this.address === other.address;
  }
}
