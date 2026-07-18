import { Pagamento }
from '../../domain/entities/Pagamento';

import { IPagamentoRepository }
from '../../domain/repositories/IPagamentoRepository';

import { prisma }
from '../database/prismaClient';

export class PrismaPagamentoRepository
implements IPagamentoRepository {

  async criar(
    pagamento: Omit<
      Pagamento,
      'id' | 'createdAt' | 'updatedAt'
    >
  ): Promise<Pagamento> {

    const novoPagamento =
      await prisma.pagamento.create({

        data: {

          codigoAssinatura:
            pagamento.codigoAssinatura,

          valorPago:
            pagamento.valorPago,

          dataPagamento:
            pagamento.dataPagamento

        }

      });

    return novoPagamento;

  }

}