export interface Assinatura {
  id: string;
  codigoAssinatura: string;
  clienteId: string;
  planoId: string;
  custoFinal: number;
  descricao: string;
  dataInicio: Date;
  dataFim: Date;
  status: string;
}