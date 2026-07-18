import { Assinatura }
from '../entities/Assinatura';

export interface IAssinaturaRepository {

  create(
    data: Assinatura
  ): Promise<Assinatura>;

  findAll(): Promise<Assinatura[]>;

  findByCliente(
    clienteId: string
  ): Promise<Assinatura[]>;

  findByPlano(
    planoId: string
  ): Promise<Assinatura[]>;

  findByCodigo(
    codigoAssinatura: string
  ): Promise<Assinatura | null>;

  atualizarValidade(
    codigoAssinatura: string,
    novaDataFim: Date
  ): Promise<Assinatura>;

}