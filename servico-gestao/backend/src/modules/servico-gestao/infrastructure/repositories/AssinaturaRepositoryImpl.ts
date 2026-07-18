import { prisma }
from '../database/prisma';

import { Assinatura }
from '../../domain/entities/Assinatura';

import { IAssinaturaRepository }
from '../../domain/repositories/IAssinaturaRepository';

export class AssinaturaRepositoryImpl
implements IAssinaturaRepository {

  async create(
    data: Assinatura
  ): Promise<Assinatura> {

    return prisma.assinatura.create({
      data
    });

  }

  async findAll(): Promise<Assinatura[]> {

    return prisma.assinatura.findMany();

  }

  async findByCliente(
    clienteId: string
  ): Promise<Assinatura[]> {

    return prisma.assinatura.findMany({
      where: {
        clienteId
      }
    });

  }

  async findByPlano(
    planoId: string
  ): Promise<Assinatura[]> {

    return prisma.assinatura.findMany({
      where: {
        planoId
      }
    });

  }

  async findByCodigo(
    codigoAssinatura: string
  ): Promise<Assinatura | null> {

    return prisma.assinatura.findUnique({

      where: {
        codigoAssinatura
      }

    });

  }

  async atualizarValidade(
    codigoAssinatura: string,
    novaDataFim: Date
  ): Promise<Assinatura> {

    return prisma.assinatura.update({

      where: {
        codigoAssinatura
      },

      data: {
        dataFim: novaDataFim,
        status: 'ATIVO'
      }

    });

  }

}