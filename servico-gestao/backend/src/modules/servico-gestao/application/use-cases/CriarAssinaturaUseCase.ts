import { randomUUID } from 'crypto';

import { IAssinaturaRepository } from '../../domain/repositories/IAssinaturaRepository';

export class CriarAssinaturaUseCase {

  constructor(
    private assinaturaRepository: IAssinaturaRepository
  ) { }

  async execute(data: any) {

    const assinaturas =
      await this.assinaturaRepository.findAll();

    const proximoNumero =
      assinaturas.length + 1;

    const codigoAssinatura =
      `ASS-${String(proximoNumero).padStart(3, '0')}`;

    const dataInicio = new Date();

    const dataFim = new Date();

    dataFim.setDate(
      dataFim.getDate() + 365
    );

    return this.assinaturaRepository.create({

      id: randomUUID(),

      codigoAssinatura,

      clienteId: data.clienteId,

      planoId: data.planoId,

      custoFinal: data.custoFinal,

      descricao: data.descricao,

      dataInicio,

      dataFim,

      status: 'ATIVO'

    });

  }
}