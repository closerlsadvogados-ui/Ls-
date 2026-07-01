import type { Role } from '@core/domain/enums';
import { Action, Resource, can } from '@core/domain/enums/permissions';

/**
 * Profile — usuário interno do escritório (espelha `public.profiles`,
 * vinculado 1:1 ao usuário do Supabase Auth via `id`).
 *
 * Centraliza a lógica de autorização do domínio.
 */
export interface ProfileProps {
  id: string; // = auth.users.id
  email: string;
  fullName: string;
  role: Role;
  phone: string | null;
  avatarUrl: string | null;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class Profile {
  private constructor(private readonly props: ProfileProps) {}

  static fromPersistence(props: ProfileProps): Profile {
    return new Profile(props);
  }

  get id(): string {
    return this.props.id;
  }
  get email(): string {
    return this.props.email;
  }
  get fullName(): string {
    return this.props.fullName;
  }
  get role(): Role {
    return this.props.role;
  }
  get phone(): string | null {
    return this.props.phone;
  }
  get avatarUrl(): string | null {
    return this.props.avatarUrl;
  }
  get active(): boolean {
    return this.props.active;
  }
  get createdAt(): Date {
    return this.props.createdAt;
  }
  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  /** Autorização: este usuário pode executar a ação sobre o recurso? */
  can(action: Action, resource: Resource): boolean {
    return this.active && can(this.props.role, action, resource);
  }

  isAdmin(): boolean {
    return this.props.role === 'admin';
  }

  toJSON(): ProfileProps {
    return { ...this.props };
  }
}
