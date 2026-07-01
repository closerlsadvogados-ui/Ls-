import type { Role } from '@core/domain/enums';

/** Sessão autenticada mínima conhecida pelo domínio. */
export interface AuthSession {
  userId: string;
  email: string;
}

/**
 * AuthService — abstrai o provedor de autenticação (Supabase Auth).
 * Mantém a aplicação independente do SDK específico.
 */
export interface AuthService {
  /** Envia magic link / OTP por e-mail (login sem senha). */
  signInWithEmail(email: string, redirectTo?: string): Promise<void>;

  /** Login por e-mail e senha. */
  signInWithPassword(email: string, password: string): Promise<AuthSession>;

  signOut(): Promise<void>;

  /** Retorna a sessão atual (servidor) ou null. */
  getSession(): Promise<AuthSession | null>;

  /** Cria um usuário interno (somente Admin). */
  createUser(params: {
    email: string;
    fullName: string;
    role: Role;
    password?: string;
  }): Promise<string>; // retorna o id do usuário criado
}
