import { describe, expect, it } from 'vitest';
import { Action, Resource, can, visibleResources } from './permissions';
import { Role } from './index';

describe('RBAC — matriz de permissões', () => {
  it('admin pode gerenciar tudo', () => {
    expect(can(Role.ADMIN, Action.DELETE, Resource.FINANCE)).toBe(true);
    expect(can(Role.ADMIN, Action.MANAGE, Resource.USERS)).toBe(true);
  });

  it('financeiro acessa financeiro mas não usuários', () => {
    expect(can(Role.FINANCE, Action.CREATE, Resource.FINANCE)).toBe(true);
    expect(can(Role.FINANCE, Action.VIEW, Resource.USERS)).toBe(false);
  });

  it('SDR cria clientes mas não vê financeiro', () => {
    expect(can(Role.SDR, Action.CREATE, Resource.CRM)).toBe(true);
    expect(can(Role.SDR, Action.VIEW, Resource.FINANCE)).toBe(false);
  });

  it('closer vê as próprias comissões (view) mas não gerencia', () => {
    expect(can(Role.CLOSER, Action.VIEW, Resource.COMMISSIONS)).toBe(true);
    expect(can(Role.CLOSER, Action.DELETE, Resource.COMMISSIONS)).toBe(false);
  });

  it('visibleResources retorna apenas recursos com VIEW', () => {
    const sdr = visibleResources(Role.SDR);
    expect(sdr).toContain(Resource.CRM);
    expect(sdr).not.toContain(Resource.FINANCE);
  });
});
