import { describe, expect, it } from 'vitest';
import { CPF } from './cpf';
import { isErr, isOk } from '@core/shared/result';

describe('CPF', () => {
  it('aceita CPF válido e normaliza para dígitos', () => {
    const result = CPF.create('529.982.247-25');
    expect(isOk(result)).toBe(true);
    if (isOk(result)) {
      expect(result.value.value).toBe('52998224725');
      expect(result.value.formatted()).toBe('529.982.247-25');
    }
  });

  it('rejeita CPF com dígito verificador inválido', () => {
    expect(isErr(CPF.create('529.982.247-20'))).toBe(true);
  });

  it('rejeita sequências repetidas', () => {
    expect(isErr(CPF.create('111.111.111-11'))).toBe(true);
  });

  it('rejeita tamanho incorreto', () => {
    expect(isErr(CPF.create('123'))).toBe(true);
  });
});
