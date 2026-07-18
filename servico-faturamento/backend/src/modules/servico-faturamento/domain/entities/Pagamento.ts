export class Pagamento {

  constructor(
    public readonly id: string,
    public readonly codigoAssinatura: string,
    public readonly valorPago: number,
    public readonly dataPagamento: Date,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

}