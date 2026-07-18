import { Router } from 'express';

import { ClienteController } from '../controllers/ClienteController';

const clienteRoutes = Router();

const controller =
  new ClienteController();

clienteRoutes.get(
  '/',
  controller.findAll
);

export { clienteRoutes };