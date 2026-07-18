import { Router } from 'express';

import { gestaoProxy }
  from '../proxy/gestaoProxy';

import { planosAtivosProxy }
  from '../proxy/planosAtivosProxy';

import { registrarPagamentoProxy }
  from '../proxy/registrarPagamentoProxy';

const router = Router();

router.use((req, _res, next) => {
  console.log(
    `[GATEWAY] ${req.method} ${req.originalUrl}`
  );

  next();
});

router.use(
  '/gestao',
  gestaoProxy
);

router.use(
  '/gerenciaplanos',
  gestaoProxy
);

router.use(
  '/registrarpagamento',
  registrarPagamentoProxy
);

router.use(
  '/planosativos',
  planosAtivosProxy
);

export default router;