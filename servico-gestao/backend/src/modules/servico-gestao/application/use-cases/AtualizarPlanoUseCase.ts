import { IPlanoRepository } from '../../domain/repositories/IPlanoRepository';

export class AtualizarPlanoUseCase {

  constructor(
    private planoRepository: IPlanoRepository
  ) {}

  async execute(id: string, custoMensal: number) {

    return this.planoRepository.updateCost(
      id,
      custoMensal
    );

  }
}