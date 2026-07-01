import { Resource } from '@core/domain/enums/permissions';

/** Item de navegação do painel, associado a um recurso protegido. */
export interface NavItem {
  label: string;
  href: string;
  resource: Resource;
  icon: string; // emoji simples para o MVP; trocável por ícone SVG depois
}

/**
 * Navegação do painel interno. A visibilidade é filtrada por
 * `visibleResources(role)` na renderização (Módulos mapeados aos recursos).
 */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', resource: Resource.DASHBOARD, icon: '📊' },
  { label: 'CRM / Clientes', href: '/crm', resource: Resource.CRM, icon: '👥' },
  { label: 'Serviços', href: '/servicos', resource: Resource.SERVICES, icon: '⚖️' },
  { label: 'Documentos', href: '/documentos', resource: Resource.DOCUMENTS, icon: '📄' },
  { label: 'WhatsApp', href: '/whatsapp', resource: Resource.WHATSAPP, icon: '💬' },
  { label: 'IA Jurídica', href: '/ia', resource: Resource.AI, icon: '🤖' },
  { label: 'Financeiro', href: '/financeiro', resource: Resource.FINANCE, icon: '💰' },
  { label: 'Comissões', href: '/comissoes', resource: Resource.COMMISSIONS, icon: '📈' },
  { label: 'Agenda', href: '/agenda', resource: Resource.AGENDA, icon: '📅' },
  { label: 'Base de Conhecimento', href: '/conhecimento', resource: Resource.KNOWLEDGE_BASE, icon: '📚' },
  { label: 'Relatórios', href: '/relatorios', resource: Resource.REPORTS, icon: '📑' },
  { label: 'Usuários', href: '/usuarios', resource: Resource.USERS, icon: '🔐' },
];
