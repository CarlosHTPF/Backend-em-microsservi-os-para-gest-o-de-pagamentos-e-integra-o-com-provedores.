import { Request, Response } from 'express';

import { ClienteRepositoryImpl } from '../../infrastructure/repositories/ClienteRepositoryImpl';

import { ListarClientesUseCase } from '../../application/use-cases/ListarClientesUseCase';

export class ClienteController {

  async findAll(request: Request, response: Response) {

    const repository = new ClienteRepositoryImpl();

    const useCase = new ListarClientesUseCase(repository);

    const clientes = await useCase.execute();

    return response.json(clientes);

  }
}