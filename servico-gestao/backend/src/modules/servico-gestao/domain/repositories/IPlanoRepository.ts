import { Plano } from '../entities/Plano';

export interface IPlanoRepository {

  findAll(): Promise<Plano[]>;

  updateCost(id: string, custoMensal: number): Promise<Plano>;

}