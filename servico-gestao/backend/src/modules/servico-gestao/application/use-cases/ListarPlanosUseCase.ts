import { IPlanoRepository } from '../../domain/repositories/IPlanoRepository';

export class ListarPlanosUseCase {

  constructor(
    private planoRepository: IPlanoRepository
  ) {}

  async execute() {

    return this.planoRepository.findAll();

  }
}