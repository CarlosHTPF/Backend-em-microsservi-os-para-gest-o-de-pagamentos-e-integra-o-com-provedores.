import { prisma } from '../database/prisma';

import { Cliente } from '../../domain/entities/Cliente';

import { IClienteRepository } from '../../domain/repositories/IClienteRepository';

export class ClienteRepositoryImpl implements IClienteRepository {

  async findAll(): Promise<Cliente[]> {

    return prisma.cliente.findMany();

  }
}