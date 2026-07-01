import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { createSupabaseServerClient } from '@lib/supabase/server';
import type { Database } from '@infra/database/supabase/types';
import { SupabaseProfileRepository } from '@infra/database/supabase/profile-repository';
import { SupabaseClientRepository } from '@infra/database/supabase/client-repository';
import { SupabaseAuthService } from '@infra/auth/supabase-auth-service';
import { CreateClientUseCase } from '@core/application/use-cases/crm/create-client';

/**
 * Container de dependências (composition root) — lado servidor.
 *
 * Instancia repositórios/serviços a partir do cliente Supabase da requisição
 * (respeitando RLS) e monta os casos de uso. Mantém a Presentation desacoplada
 * das implementações concretas.
 */
export function buildContainer(db: SupabaseClient<Database>) {
  const profileRepository = new SupabaseProfileRepository(db);
  const clientRepository = new SupabaseClientRepository(db);
  const authService = new SupabaseAuthService(db);

  return {
    db,
    // Repositórios
    profileRepository,
    clientRepository,
    authService,
    // Casos de uso
    useCases: {
      createClient: new CreateClientUseCase(clientRepository),
    },
  };
}

export type Container = ReturnType<typeof buildContainer>;

/** Atalho: monta o container com o cliente Supabase da requisição atual. */
export function getContainer(): Container {
  return buildContainer(createSupabaseServerClient());
}
