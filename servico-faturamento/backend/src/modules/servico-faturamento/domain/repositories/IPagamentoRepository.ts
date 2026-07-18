import { Pagamento } from '../entities/Pagamento';

export interface IPagamentoRepository {

  criar(
    pagamento: Omit<
      Pagamento,
      'id' | 'createdAt' | 'updatedAt'
    >
  ): Promise<Pagamento>;

}