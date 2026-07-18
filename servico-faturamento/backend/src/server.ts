import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import { pagamentoRoutes }
from './modules/servico-faturamento/presentation/routes/pagamento.routes';

import { RabbitMQConnection }
from './modules/servico-faturamento/infrastructure/messaging/RabbitMQConnection';

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  '/faturamento/pagamentos',
  pagamentoRoutes
);

app.listen(3002, async () => {

  console.log(
    'ServicoFaturamento Online'
  );

  try {

    await RabbitMQConnection.getConnection();

    console.log(
      'RabbitMQ conectado com sucesso'
    );

  } catch (error) {

    console.error(
      'Erro ao conectar no RabbitMQ:',
      error
    );

  }

});