import { Request, Response } from 'express';

import { PrismaPagamentoRepository }
from '../../infrastructure/repositories/PrismaPagamentoRepository';

import { CriarPagamentoUseCase }
from '../../application/use-cases/CriarPagamentoUseCase';

export class PagamentoController {

  async criar(
    req: Request,
    res: Response
  ) {

    const {
      codigoAssinatura,
      valorPago,
      dataPagamento
    } = req.body;

    const repository =
      new PrismaPagamentoRepository();

    const useCase =
      new CriarPagamentoUseCase(
        repository
      );

    const pagamento =
      await useCase.execute({

        codigoAssinatura,

        valorPago,

        dataPagamento:
          new Date(dataPagamento)

      });

    return res.status(201).json(
      pagamento
    );

  }

}