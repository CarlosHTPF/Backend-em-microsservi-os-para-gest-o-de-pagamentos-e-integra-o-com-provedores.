import { RabbitMQConnection }
  from './RabbitMQConnection';

import { AssinaturaRepositoryImpl }
  from '../repositories/AssinaturaRepositoryImpl';

export class PagamentoConsumer {

  static async iniciar() {

    const connection =
      await RabbitMQConnection.getConnection();

    const channel =
      await connection.createChannel();

    const queue =
      'PagamentoPlanoServicoGestao';

    const assinaturaRepository =
      new AssinaturaRepositoryImpl();

    await channel.assertQueue(
      queue,
      { durable: true }
    );

    console.log(
      'Consumer aguardando pagamentos...'
    );

    channel.consume(

      queue,

      async (message) => {

        if (!message) return;

        try {

          const payload =
            JSON.parse(
              message.content.toString()
            );

          console.log(
            'Pagamento recebido:',
            payload
          );

          const assinatura =
            await assinaturaRepository
              .findByCodigo(
                payload.codigoAssinatura
              );

          if (!assinatura) {

            console.log(
              `Assinatura ${payload.codigoAssinatura} não encontrada`
            );

            channel.ack(message);
            return;

          }

          const novaDataFim =
            new Date(
              assinatura.dataFim
            );

          novaDataFim.setDate(
            novaDataFim.getDate() + 30
          );

          await assinaturaRepository
            .atualizarValidade(
              payload.codigoAssinatura,
              novaDataFim
            );

          console.log(
            `Assinatura ${payload.codigoAssinatura} renovada até ${novaDataFim.toISOString()}`
          );

          channel.ack(message);

        } catch (error) {

          console.error(
            'Erro ao processar pagamento:',
            error
          );

        }

      }

    );

  }

}