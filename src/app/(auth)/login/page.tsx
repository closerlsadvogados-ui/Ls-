import { LoginForm } from './login-form';

export default function LoginPage({
  searchParams,
}: {
  searchParams: { redirectTo?: string };
}) {
  const redirectTo = searchParams.redirectTo ?? '/dashboard';

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-900 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-gold-400 text-2xl font-bold text-brand-900">
            LS
          </div>
          <h1 className="text-2xl font-semibold text-white">LS IA</h1>
          <p className="mt-1 text-sm text-brand-200">Plataforma jurídica — LS Advogados</p>
        </div>

        <div className="card p-6 sm:p-8">
          <h2 className="mb-6 text-lg font-semibold text-brand-900">Acessar sua conta</h2>
          <LoginForm redirectTo={redirectTo} />
        </div>

        <p className="mt-6 text-center text-xs text-brand-300">
          Acesso restrito à equipe LS Advogados.
        </p>
      </div>
    </main>
  );
}
