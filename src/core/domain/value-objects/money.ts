import { ValidationError } from '@core/shared/errors';
import { err, ok, type Result } from '@core/shared/result';

/**
 * Money — valor monetário em centavos (evita erros de ponto flutuante).
 * Moeda fixa em BRL para o escopo do escritório.
 */
export class Money {
  private constructor(private readonly cents: number) {}

  static create(cents: number): Result<Money> {
    if (!Number.isInteger(cents)) {
      return err(new ValidationError('Valor monetário deve ser inteiro (centavos).'));
    }
    if (cents < 0) {
      return err(new ValidationError('Valor monetário não pode ser negativo.'));
    }
    return ok(new Money(cents));
  }

  /** Cria a partir de reais (ex.: 1500.50 -> 150050 centavos). */
  static fromReais(reais: number): Result<Money> {
    return Money.create(Math.round(reais * 100));
  }

  get inCents(): number {
    return this.cents;
  }

  get inReais(): number {
    return this.cents / 100;
  }

  add(other: Money): Money {
    return new Money(this.cents + other.cents);
  }

  subtract(other: Money): Result<Money> {
    return Money.create(this.cents - other.cents);
  }

  /** Aplica percentual (ex.: comissão). 10 = 10%. */
  percentage(percent: number): Money {
    return new Money(Math.round((this.cents * percent) / 100));
  }

  formatted(): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(this.inReais);
  }
}
