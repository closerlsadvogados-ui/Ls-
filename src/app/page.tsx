import { redirect } from 'next/navigation';

/** Raiz — encaminha para o dashboard (middleware trata autenticação). */
export default function HomePage() {
  redirect('/dashboard');
}
