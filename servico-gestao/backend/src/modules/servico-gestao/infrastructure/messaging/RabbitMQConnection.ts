import amqp from 'amqplib';

export class RabbitMQConnection {

  private static connection: amqp.ChannelModel;

  static async getConnection() {

    if (!this.connection) {

      this.connection = await amqp.connect(
        process.env.RABBITMQ_URL!
      );

    }

    return this.connection;

  }

}