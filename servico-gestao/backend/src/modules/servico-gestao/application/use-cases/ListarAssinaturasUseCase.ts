import { IAssinaturaRepository } from '../../domain/repositories/IAssinaturaRepository';

export class ListarAssinaturasUseCase {

  constructor(
    private assinaturaRepository: IAssinaturaRepository
  ) {}

  async execute(tipo: string) {

    const assinaturas =
      await this.assinaturaRepository.findAll();

    if (tipo === 'TODOS') {
      return assinaturas;
    }

    return assinaturas.filter((assinatura) => {

      const ativa =
        new Date(assinatura.dataFim) > new Date();

      if (tipo === 'ATIVOS') {
        return ativa;
      }

      return !ativa;

    });

  }
}