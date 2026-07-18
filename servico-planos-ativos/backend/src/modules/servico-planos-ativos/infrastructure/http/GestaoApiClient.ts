import axios from 'axios';

export class GestaoApiClient {

  async verificarAssinaturaAtiva(
    codAss: string
  ): Promise<boolean> {

    const response = await axios.get(
      'http://localhost:3001/gestao/assinaturas/ATIVOS'
    );

    const assinatura =
      response.data.find(
        (item: any) =>
          item.codigoAssinatura === codAss
      );

    return !!assinatura;

  }

}