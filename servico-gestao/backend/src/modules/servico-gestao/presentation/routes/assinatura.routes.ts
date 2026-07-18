import { Router } from 'express';

import { AssinaturaController } from '../controllers/AssinaturaController';

const assinaturaRoutes = Router();

const controller =
  new AssinaturaController();

assinaturaRoutes.post(
  '/',
  controller.create
);

assinaturaRoutes.get(
  '/:tipo',
  controller.findAll
);

assinaturaRoutes.get(
  '/cliente/:codcli',
  controller.findByCliente
);

assinaturaRoutes.get(
  '/plano/:codplano',
  controller.findByPlano
);

export { assinaturaRoutes };