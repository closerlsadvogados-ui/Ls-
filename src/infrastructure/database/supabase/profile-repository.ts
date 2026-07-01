import type { SupabaseClient } from '@supabase/supabase-js';
import type { Profile } from '@core/domain/entities/profile';
import type { ProfileRepository } from '@core/domain/repositories/profile-repository';
import type { Database } from './types';
import { toProfile } from './mappers';

/** Implementação Supabase de ProfileRepository. */
export class SupabaseProfileRepository implements ProfileRepository {
  constructor(private readonly db: SupabaseClient<Database>) {}

  async findById(id: string): Promise<Profile | null> {
    const { data, error } = await this.db
      .from('profiles')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (error) throw error;
    return data ? toProfile(data) : null;
  }

  async findByEmail(email: string): Promise<Profile | null> {
    const { data, error } = await this.db
      .from('profiles')
      .select('*')
      .eq('email', email.toLowerCase())
      .maybeSingle();
    if (error) throw error;
    return data ? toProfile(data) : null;
  }

  async list(): Promise<Profile[]> {
    const { data, error } = await this.db
      .from('profiles')
      .select('*')
      .order('full_name');
    if (error) throw error;
    return (data ?? []).map(toProfile);
  }
}
