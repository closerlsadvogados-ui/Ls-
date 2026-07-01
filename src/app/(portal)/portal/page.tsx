/**
 * Portal do Cliente (Módulo 9) — área externa para o cliente acompanhar
 * andamento, baixar/enviar documentos e conversar com a IA.
 * Implementação completa na Fase 8. Aqui, um placeholder informativo.
 */
export default function PortalHomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="card max-w-lg p-10 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gold-400 text-xl font-bold text-brand-900">
          LS
        </div>
        <h1 className="text-2xl font-semibold text-brand-900">Portal do Cliente</h1>
        <p className="mt-2 text-brand-500">
          Em breve você poderá acompanhar seu processo, baixar e enviar documentos e
          falar com nosso atendimento inteligente.
        </p>
        <p className="mt-4 text-xs text-brand-400">Previsto para a Fase 8.</p>
      </div>
    </main>
  );
}
