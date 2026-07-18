import { Router } from 'express';

import { RedisCacheService } from '../../infrastructure/cache/RedisCacheService';
import { GestaoApiClient } from '../../infrastructure/http/GestaoApiClient';

import { ConsultarPlanoAtivoUseCase } from '../../application/use-cases/ConsultarPlanoAtivoUseCase';
import { PlanoAtivoController } from '../controllers/PlanoAtivoController';

const router = Router();

const cacheService = new RedisCacheService();

const gestaoApiClient = new GestaoApiClient();

const consultarPlanoAtivoUseCase =
  new ConsultarPlanoAtivoUseCase(
    cacheService,
    gestaoApiClient
  );

const planoAtivoController =
  new PlanoAtivoController(
    consultarPlanoAtivoUseCase
  );

router.get(
  '/planosativos/:codass',
  (
    req,
    res
  ) => planoAtivoController.handle(
    req,
    res
  )
);

export default router;