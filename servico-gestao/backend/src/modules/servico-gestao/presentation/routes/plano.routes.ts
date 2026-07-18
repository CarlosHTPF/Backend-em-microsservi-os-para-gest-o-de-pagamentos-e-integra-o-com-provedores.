import { Router } from 'express';

import { PlanoController } from '../controllers/PlanoController';

const planoRoutes = Router();

const controller =
  new PlanoController();

planoRoutes.get(
  '/',
  controller.findAll
);

planoRoutes.patch(
  '/:idPlano',
  controller.update
);

export { planoRoutes };