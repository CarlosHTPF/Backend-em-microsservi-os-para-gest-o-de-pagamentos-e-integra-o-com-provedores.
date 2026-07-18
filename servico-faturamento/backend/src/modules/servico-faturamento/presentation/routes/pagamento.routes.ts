import { Router }
from 'express';

import { PagamentoController }
from '../controllers/PagamentoController';

const pagamentoRoutes =
  Router();

const controller =
  new PagamentoController();

pagamentoRoutes.post(
  '/',
  controller.criar
);

export {
  pagamentoRoutes
};