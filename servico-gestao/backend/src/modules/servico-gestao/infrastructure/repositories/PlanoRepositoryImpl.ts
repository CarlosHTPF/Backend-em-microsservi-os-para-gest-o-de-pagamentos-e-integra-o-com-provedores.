import { prisma } from '../database/prisma';

import { Plano } from '../../domain/entities/Plano';

import { IPlanoRepository } from '../../domain/repositories/IPlanoRepository';

export class PlanoRepositoryImpl implements IPlanoRepository {

  async findAll(): Promise<Plano[]> {

    return prisma.plano.findMany();

  }

  async updateCost(id: string, custoMensal: number): Promise<Plano> {

    return prisma.plano.update({
      where: {
        id
      },
      data: {
        custoMensal
      }
    });

  }
}