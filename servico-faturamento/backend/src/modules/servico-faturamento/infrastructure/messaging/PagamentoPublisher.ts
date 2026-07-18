import { RabbitMQConnection } from './RabbitMQConnection';

export class PagamentoPublisher {

  static async publicarPagamento(payload: any) {

    const connection =
      await RabbitMQConnection.getConnection();

    const channel =
      await connection.createChannel();

    const queueGestao =
      'PagamentoPlanoServicoGestao';

    const queuePlanosAtivos =
      'PagamentoPlanoServicoPlanosAtivos';

    await channel.assertQueue(
      queueGestao,
      { durable: true }
    );

    await channel.assertQueue(
      queuePlanosAtivos,
      { durable: true }
    );

    const mensagem =
      Buffer.from(
        JSON.stringify(payload)
      );

    channel.sendToQueue(
      queueGestao,
      mensagem
    );

    channel.sendToQueue(
      queuePlanosAtivos,
      mensagem
    );

    console.log(
      'Evento enviado para Gestão e Planos Ativos'
    );
  }
}