import { Request, Response } from 'express';
import { ConsultarPlanoAtivoUseCase } from '../../application/use-cases/ConsultarPlanoAtivoUseCase';

export class PlanoAtivoController {

  constructor(
    private useCase: ConsultarPlanoAtivoUseCase
  ) {}

  async handle(
    req: Request,
    res: Response
  ): Promise<void> {

    const codass = req.params.codass as string;

    const resultado =
      await this.useCase.execute(codass);

    res.status(200).json(resultado);
  }
}