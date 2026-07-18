import { Request, Response } from 'express';

import { PlanoRepositoryImpl } from '../../infrastructure/repositories/PlanoRepositoryImpl';

import { ListarPlanosUseCase } from '../../application/use-cases/ListarPlanosUseCase';

import { AtualizarPlanoUseCase } from '../../application/use-cases/AtualizarPlanoUseCase';

export class PlanoController {

  async findAll(
    request: Request,
    response: Response
  ) {

    const repository =
      new PlanoRepositoryImpl();

    const useCase =
      new ListarPlanosUseCase(repository);

    const planos =
      await useCase.execute();

    return response.json(planos);

  }

  async update(
    request: Request,
    response: Response
  ) {

    const repository =
      new PlanoRepositoryImpl();

    const useCase =
      new AtualizarPlanoUseCase(repository);

    const plano =
      await useCase.execute(
        String(request.params.idPlano),
        request.body.custoMensal
      );

    return response.json(plano);

  }
}