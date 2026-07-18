import 'dotenv/config';

import express from 'express';
import cors from 'cors';

import planoAtivoRoutes from './modules/servico-planos-ativos/presentation/routes/planoAtivoRoutes';

import { connectRedis }
from './modules/servico-planos-ativos/infrastructure/cache/redisClient';

import {
  connectRabbitMQ
} from './modules/servico-planos-ativos/infrastructure/messaging/RabbitMQConnection';

import {
  startPagamentoConsumer
} from './modules/servico-planos-ativos/infrastructure/messaging/PagamentoPlanoConsumer';

const app = express();

app.use(cors());
app.use(express.json());

app.use(planoAtivoRoutes);

async function bootstrap() {

  try {

    await connectRedis();

    await connectRabbitMQ();

    await startPagamentoConsumer();

    app.listen(3003, () => {

      console.log(
        'ServicoPlanosAtivos Online'
      );

    });

  } catch (error) {

    console.error(
      'Erro ao iniciar aplicação:',
      error
    );

    process.exit(1);

  }

}

bootstrap();