import type { SupabaseClient } from '@supabase/supabase-js';
import type {
  AuthService,
  AuthSession,
} from '@core/application/gateways/auth-service';
import type { Role } from '@core/domain/enums';
import { IntegrationError, UnauthorizedError } from '@core/shared/errors';
import type { Database } from '@infra/database/supabase/types';

/**
 * Implementação do AuthService sobre o Supabase Auth.
 *
 * Recebe:
 *  - `client`: cliente com a sessão do usuário (login/logout/leitura de sessão);
 *  - `admin` (opcional): cliente service-role para criar usuários internos.
 */
export class SupabaseAuthService implements AuthService {
  constructor(
    private readonly client: SupabaseClient<Database>,
    private readonly admin?: SupabaseClient<Database>,
  ) {}

  async signInWithEmail(email: string, redirectTo?: string): Promise<void> {
    const { error } = await this.client.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: redirectTo },
    });
    if (error) throw new IntegrationError('SupabaseAuth', error.message);
  }

  async signInWithPassword(email: string, password: string): Promise<AuthSession> {
    const { data, error } = await this.client.auth.signInWithPassword({
      email,
      password,
    });
    if (error || !data.user) {
      throw new UnauthorizedError('E-mail ou senha inválidos.');
    }
    return { userId: data.user.id, email: data.user.email ?? email };
  }

  async signOut(): Promise<void> {
    const { error } = await this.client.auth.signOut();
    if (error) throw new IntegrationError('SupabaseAuth', error.message);
  }

  async getSession(): Promise<AuthSession | null> {
    const { data, error } = await this.client.auth.getUser();
    if (error || !data.user) return null;
    return { userId: data.user.id, email: data.user.email ?? '' };
  }

  async createUser(params: {
    email: string;
    fullName: string;
    role: Role;
    password?: string;
  }): Promise<string> {
    if (!this.admin) {
      throw new IntegrationError(
        'SupabaseAuth',
        'Criação de usuário requer cliente service-role.',
      );
    }
    const { data, error } = await this.admin.auth.admin.createUser({
      email: params.email,
      password: params.password,
      email_confirm: true,
      user_metadata: { full_name: params.fullName, role: params.role },
    });
    if (error || !data.user) {
      throw new IntegrationError('SupabaseAuth', error?.message ?? 'Falha ao criar usuário.');
    }
    return data.user.id;
  }
}
