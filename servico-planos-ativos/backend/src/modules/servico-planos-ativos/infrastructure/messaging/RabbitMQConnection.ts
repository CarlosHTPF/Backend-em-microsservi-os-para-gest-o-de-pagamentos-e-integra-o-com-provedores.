import amqp from 'amqplib';

let channel: amqp.Channel;

export async function connectRabbitMQ() {

  const connection =
    await amqp.connect(
      process.env.RABBITMQ_URL!
    );

  channel =
    await connection.createChannel();

  console.log(
    '✅ RabbitMQ conectado'
  );

  return channel;
}

export function getChannel() {

  return channel;
}