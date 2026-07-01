/**
 * Matriz de permissões (RBAC) — Módulo 1.
 *
 * Fonte única de verdade do que cada perfil pode fazer na aplicação.
 * É espelhada (em granularidade mais grossa) pelas políticas RLS no banco,
 * que são a defesa final. Aqui controlamos UI/route-guards.
 */

import { Role } from './index';

/** Recursos (módulos) protegidos. */
export const Resource = {
  DASHBOARD: 'dashboard',
  CRM: 'crm',
  SERVICES: 'services',
  DOCUMENTS: 'documents',
  WHATSAPP: 'whatsapp',
  AI: 'ai',
  FINANCE: 'finance',
  COMMISSIONS: 'commissions',
  AGENDA: 'agenda',
  USERS: 'users',
  KNOWLEDGE_BASE: 'knowledge_base',
  REPORTS: 'reports',
} as const;
export type Resource = (typeof Resource)[keyof typeof Resource];

/** Ações possíveis sobre um recurso. */
export const Action = {
  VIEW: 'view',
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  MANAGE: 'manage', // = todas as ações
} as const;
export type Action = (typeof Action)[keyof typeof Action];

type ResourcePermissions = Partial<Record<Resource, Action[]>>;

const ALL: Action[] = [Action.MANAGE];

/**
 * Permissões por perfil. `MANAGE` implica todas as ações sobre o recurso.
 * Recurso ausente = nenhum acesso.
 */
export const PERMISSIONS: Record<Role, ResourcePermissions> = {
  [Role.ADMIN]: {
    [Resource.DASHBOARD]: ALL,
    [Resource.CRM]: ALL,
    [Resource.SERVICES]: ALL,
    [Resource.DOCUMENTS]: ALL,
    [Resource.WHATSAPP]: ALL,
    [Resource.AI]: ALL,
    [Resource.FINANCE]: ALL,
    [Resource.COMMISSIONS]: ALL,
    [Resource.AGENDA]: ALL,
    [Resource.USERS]: ALL,
    [Resource.KNOWLEDGE_BASE]: ALL,
    [Resource.REPORTS]: ALL,
  },

  [Role.LAWYER]: {
    [Resource.DASHBOARD]: [Action.VIEW],
    [Resource.CRM]: [Action.VIEW, Action.UPDATE],
    [Resource.SERVICES]: [Action.VIEW],
    [Resource.DOCUMENTS]: [Action.VIEW, Action.CREATE, Action.UPDATE],
    [Resource.WHATSAPP]: [Action.VIEW, Action.CREATE],
    [Resource.AI]: [Action.VIEW, Action.UPDATE],
    [Resource.AGENDA]: [Action.VIEW, Action.CREATE, Action.UPDATE],
    [Resource.KNOWLEDGE_BASE]: [Action.VIEW, Action.CREATE, Action.UPDATE],
  },

  [Role.FINANCE]: {
    [Resource.DASHBOARD]: [Action.VIEW],
    [Resource.CRM]: [Action.VIEW],
    [Resource.FINANCE]: ALL,
    [Resource.COMMISSIONS]: ALL,
    [Resource.REPORTS]: [Action.VIEW],
  },

  [Role.SDR]: {
    [Resource.DASHBOARD]: [Action.VIEW],
    [Resource.CRM]: [Action.VIEW, Action.CREATE, Action.UPDATE],
    [Resource.SERVICES]: [Action.VIEW],
    [Resource.WHATSAPP]: [Action.VIEW, Action.CREATE],
    [Resource.AGENDA]: [Action.VIEW, Action.CREATE],
  },

  [Role.CLOSER]: {
    [Resource.DASHBOARD]: [Action.VIEW],
    [Resource.CRM]: [Action.VIEW, Action.CREATE, Action.UPDATE],
    [Resource.SERVICES]: [Action.VIEW],
    [Resource.DOCUMENTS]: [Action.VIEW, Action.CREATE],
    [Resource.WHATSAPP]: [Action.VIEW, Action.CREATE],
    [Resource.COMMISSIONS]: [Action.VIEW],
    [Resource.AGENDA]: [Action.VIEW, Action.CREATE],
  },
};

/** Verifica se um perfil pode executar uma ação sobre um recurso. */
export function can(role: Role, action: Action, resource: Resource): boolean {
  const resourcePerms = PERMISSIONS[role]?.[resource];
  if (!resourcePerms) return false;
  return resourcePerms.includes(Action.MANAGE) || resourcePerms.includes(action);
}

/** Lista os recursos visíveis (com ao menos VIEW) para um perfil — usado no menu. */
export function visibleResources(role: Role): Resource[] {
  return (Object.keys(PERMISSIONS[role] ?? {}) as Resource[]).filter((r) =>
    can(role, Action.VIEW, r),
  );
}
