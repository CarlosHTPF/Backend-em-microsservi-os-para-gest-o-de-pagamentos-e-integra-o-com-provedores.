import { IClienteRepository } from '../../domain/repositories/IClienteRepository';

export class ListarClientesUseCase {

  constructor(
    private clienteRepository: IClienteRepository
  ) {}

  async execute() {

    return this.clienteRepository.findAll();

  }
}