/** Placeholder para módulos que serão entregues nas próximas fases. */
export function ComingSoon({ title, phase }: { title: string; phase: string }) {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-brand-900">{title}</h1>
      <div className="card flex flex-col items-center justify-center gap-2 p-12 text-center">
        <span className="text-4xl">🚧</span>
        <p className="text-brand-700">Módulo em construção.</p>
        <p className="text-sm text-brand-400">Previsto para a {phase}.</p>
      </div>
    </div>
  );
}
