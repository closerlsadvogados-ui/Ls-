import { Client, type Address } from '@core/domain/entities/client';
import type { Profile } from '@core/domain/entities/profile';
import type { ClientRepository } from '@core/domain/repositories/client-repository';
import { PipelineStage } from '@core/domain/enums';
import { Action, Resource } from '@core/domain/enums/permissions';
import { CPF } from '@core/domain/value-objects/cpf';
import { Phone } from '@core/domain/value-objects/phone';
import { Email } from '@core/domain/value-objects/email';
import { BusinessRuleError, ForbiddenError } from '@core/shared/errors';
import { err, isErr, ok, type Result } from '@core/shared/result';

export interface CreateClientInput {
  fullName: string;
  cpf: string;
  phone: string;
  rg?: string;
  email?: string;
  address?: Address;
  inssBenefit?: string;
  bank?: string;
  notes?: string;
}

/**
 * CreateClientUseCase — cria um cliente no CRM (Módulo 2).
 * Valida autorização, value-objects e unicidade de CPF.
 *
 * Observação: a persistência gera o id (uuid no banco). Aqui usamos um id
 * temporário e delegamos a geração definitiva ao repositório.
 */
export class CreateClientUseCase {
  constructor(private readonly clients: ClientRepository) {}

  async execute(actor: Profile, input: CreateClientInput): Promise<Result<Client>> {
    if (!actor.can(Action.CREATE, Resource.CRM)) {
      return err(new ForbiddenError('Seu perfil não pode cadastrar clientes.'));
    }

    const cpf = CPF.create(input.cpf);
    if (isErr(cpf)) return cpf;

    const phone = Phone.create(input.phone);
    if (isErr(phone)) return phone;

    if (input.email) {
      const email = Email.create(input.email);
      if (isErr(email)) return email;
    }

    const existing = await this.clients.findByCpf(cpf.value.value);
    if (existing) {
      return err(new BusinessRuleError('Já existe um cliente com este CPF.'));
    }

    const now = new Date();
    const client = Client.fromPersistence({
      id: crypto.randomUUID(),
      fullName: input.fullName.trim(),
      cpf: cpf.value.value,
      rg: input.rg ?? null,
      email: input.email ?? null,
      phone: phone.value.value,
      address: input.address ?? null,
      inssBenefit: input.inssBenefit ?? null,
      bank: input.bank ?? null,
      notes: input.notes ?? null,
      pipelineStage: PipelineStage.LEAD,
      ownerId: actor.id,
      createdAt: now,
      updatedAt: now,
    });

    await this.clients.save(client);
    return ok(client);
  }
}
