import { Request, Response } from 'express';

import { AssinaturaRepositoryImpl } from '../../infrastructure/repositories/AssinaturaRepositoryImpl';

import { CriarAssinaturaUseCase } from '../../application/use-cases/CriarAssinaturaUseCase';

import { ListarAssinaturasUseCase } from '../../application/use-cases/ListarAssinaturasUseCase';

export class AssinaturaController {

  async create(
    request: Request,
    response: Response
  ) {

    const repository =
      new AssinaturaRepositoryImpl();

    const useCase =
      new CriarAssinaturaUseCase(repository);

    const assinatura =
      await useCase.execute(request.body);

    return response
      .status(201)
      .json(assinatura);

  }

  async findAll(
    request: Request,
    response: Response
  ) {

    const tipo =
      String(request.params.tipo);

    const repository =
      new AssinaturaRepositoryImpl();

    const useCase =
      new ListarAssinaturasUseCase(repository);

    const assinaturas =
      await useCase.execute(tipo);

    return response.json(assinaturas);

  }

  async findByCliente(
    request: Request,
    response: Response
  ) {

    const repository =
      new AssinaturaRepositoryImpl();

    const assinaturas =
      await repository.findByCliente(
        String(request.params.codcli)
      );

    return response.json(assinaturas);

  }

  async findByPlano(
    request: Request,
    response: Response
  ) {

    const repository =
      new AssinaturaRepositoryImpl();

    const assinaturas =
      await repository.findByPlano(
        String(request.params.codplano)
      );

    return response.json(assinaturas);

  }
}