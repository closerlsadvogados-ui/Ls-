import Link from 'next/link';
import { Button } from '@components/ui/button';

export default function AccessDeniedPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-4 text-center">
      <h1 className="text-3xl font-semibold text-brand-900">Acesso negado</h1>
      <p className="max-w-md text-brand-600">
        Seu perfil não tem permissão para acessar esta área. Se acredita que isso é um
        engano, fale com um administrador.
      </p>
      <Link href="/dashboard">
        <Button variant="secondary">Voltar ao início</Button>
      </Link>
    </main>
  );
}
