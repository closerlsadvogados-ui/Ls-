import type { Profile } from '@core/domain/entities/profile';

/**
 * Contrato de persistência de Profile. Implementado em
 * `infrastructure/database/supabase`. O domínio depende só desta interface.
 */
export interface ProfileRepository {
  findById(id: string): Promise<Profile | null>;
  findByEmail(email: string): Promise<Profile | null>;
  list(): Promise<Profile[]>;
}
