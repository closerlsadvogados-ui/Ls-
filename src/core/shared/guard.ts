/**
 * Guards — validações reutilizáveis usadas por value-objects e entidades.
 */

export const Guard = {
  isNullOrUndefined(value: unknown): boolean {
    return value === null || value === undefined;
  },

  isEmptyString(value: string | null | undefined): boolean {
    return Guard.isNullOrUndefined(value) || (value as string).trim().length === 0;
  },

  /** Remove tudo que não for dígito. */
  onlyDigits(value: string): string {
    return value.replace(/\D/g, '');
  },

  isValidEmail(value: string): boolean {
    // Validação pragmática (não RFC-completa, suficiente para login/CRM).
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  },
};
