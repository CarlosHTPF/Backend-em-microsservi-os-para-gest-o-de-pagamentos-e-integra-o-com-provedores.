import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import { clienteRoutes }
from './modules/servico-gestao/presentation/routes/cliente.routes';

import { planoRoutes }
from './modules/servico-gestao/presentation/routes/plano.routes';

import { assinaturaRoutes }
from './modules/servico-gestao/presentation/routes/assinatura.routes';

import { PagamentoConsumer }
from './modules/servico-gestao/infrastructure/messaging/PagamentoConsumer';

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  '/gestao/clientes',
  clienteRoutes
);

app.use(
  '/gestao/planos',
  planoRoutes
);

app.use(
  '/gestao/assinaturas',
  assinaturaRoutes
);

app.listen(3001, async () => {

  console.log(
    'ServicoGestao Online'
  );

  try {

    await PagamentoConsumer.iniciar();

    console.log(
      'RabbitMQ Consumer conectado com sucesso'
    );

  } catch (error) {

    console.error(
      'Erro ao conectar Consumer RabbitMQ:',
      error
    );

  }

});