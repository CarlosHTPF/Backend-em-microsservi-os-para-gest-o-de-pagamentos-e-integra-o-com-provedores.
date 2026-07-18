import { IPagamentoRepository }
from '../../domain/repositories/IPagamentoRepository';

import { CriarPagamentoDTO }
from '../dtos/CriarPagamentoDTO';

import { PagamentoPublisher }
from '../../infrastructure/messaging/PagamentoPublisher';

export class CriarPagamentoUseCase {

  constructor(
    private pagamentoRepository: IPagamentoRepository
  ) {}

  async execute(
    data: CriarPagamentoDTO
  ) {

    const pagamento =
      await this.pagamentoRepository.criar(data);

    await PagamentoPublisher.publicarPagamento({

      evento: 'PAGAMENTO_REALIZADO',

      pagamentoId:
        pagamento.id,

      codigoAssinatura:
        pagamento.codigoAssinatura,

      valorPago:
        pagamento.valorPago

    });

    return pagamento;

  }

}