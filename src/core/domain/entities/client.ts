import type { PipelineStage } from '@core/domain/enums';
import { PIPELINE_ORDER } from '@core/domain/enums';
import { BusinessRuleError } from '@core/shared/errors';
import { err, ok, type Result } from '@core/shared/result';

/** Endereço estruturado (armazenado como jsonb). */
export interface Address {
  street: string;
  number: string;
  complement?: string;
  district: string;
  city: string;
  state: string;
  zipCode: string;
}

/**
 * Client — cadastro completo do cliente (Módulo 2 — CRM).
 * Espelha `public.clients`.
 */
export interface ClientProps {
  id: string;
  fullName: string;
  cpf: string; // armazenado só com dígitos
  rg: string | null;
  email: string | null;
  phone: string; // E.164
  address: Address | null;
  inssBenefit: string | null; // número do benefício INSS
  bank: string | null;
  notes: string | null;
  pipelineStage: PipelineStage;
  ownerId: string | null; // profile responsável (closer/sdr/advogado)
  createdAt: Date;
  updatedAt: Date;
}

export class Client {
  private constructor(private props: ClientProps) {}

  static fromPersistence(props: ClientProps): Client {
    return new Client(props);
  }

  get id(): string {
    return this.props.id;
  }
  get fullName(): string {
    return this.props.fullName;
  }
  get pipelineStage(): PipelineStage {
    return this.props.pipelineStage;
  }
  get ownerId(): string | null {
    return this.props.ownerId;
  }

  /**
   * Move o estágio do pipeline. Regra: só permite avançar/retroceder
   * um passo por vez (evita pular etapas indevidamente).
   */
  moveToStage(target: PipelineStage): Result<void> {
    const current = PIPELINE_ORDER.indexOf(this.props.pipelineStage);
    const next = PIPELINE_ORDER.indexOf(target);
    if (next === -1) {
      return err(new BusinessRuleError('Estágio de pipeline inválido.'));
    }
    if (Math.abs(next - current) !== 1) {
      return err(
        new BusinessRuleError(
          'Só é possível mover o pipeline um estágio por vez.',
        ),
      );
    }
    this.props.pipelineStage = target;
    this.props.updatedAt = new Date();
    return ok(undefined);
  }

  toJSON(): ClientProps {
    return { ...this.props };
  }
}
