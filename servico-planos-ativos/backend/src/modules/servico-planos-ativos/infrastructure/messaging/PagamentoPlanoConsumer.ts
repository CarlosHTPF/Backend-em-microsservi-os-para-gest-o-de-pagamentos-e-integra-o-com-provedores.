import { getChannel } from './RabbitMQConnection';
import { RedisCacheService } from '../cache/RedisCacheService';

export async function startPagamentoConsumer() {

  const channel = getChannel();

  const queue =
    'PagamentoPlanoServicoPlanosAtivos';

  await channel.assertQueue(
    queue,
    {
      durable: true
    }
  );

  const cacheService =
    new RedisCacheService();  

  channel.consume(
    queue,
    async (message) => {

      if (!message) {
        return;
      }

      const evento =
        JSON.parse(
          message.content.toString()
        );

      console.log(
        '📩 Pagamento recebido:',
        evento
      );

      const cacheKey =
        `assinatura:${evento.codigoAssinatura}`;

      await cacheService.del(
        cacheKey
      );

      console.log(
        '🗑️ Cache removido:',
        cacheKey
      );

      channel.ack(message);
    }
  );

  console.log(
    '🎧 Consumer iniciado'
  );
}