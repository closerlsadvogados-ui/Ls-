'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@lib/utils/cn';
import type { NavItem } from '@config/navigation';

/** Barra lateral do painel. Recebe apenas os itens permitidos ao perfil. */
export function Sidebar({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-brand-800 bg-brand-900 md:flex">
      <div className="flex h-16 items-center gap-2 border-b border-brand-800 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-400 text-sm font-bold text-brand-900">
          LS
        </div>
        <span className="text-lg font-semibold text-white">LS IA</span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {items.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-brand-700 text-white'
                  : 'text-brand-200 hover:bg-brand-800 hover:text-white',
              )}
            >
              <span aria-hidden>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
