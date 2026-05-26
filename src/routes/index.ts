import { Router } from 'express';
import { createFamilyRouter } from './familia.routes';
import { createHealthRouter } from './saude.routes';
import { createReportRouter } from './relatorio.routes';
import { createTerritoryRouter } from './territorio.routes';
import { createUserRouter } from './usuario.routes';

export function createApiRouter(): Router {
  const router = Router();

  router.use(createHealthRouter());
  router.use(createFamilyRouter());
  router.use(createReportRouter());
  router.use(createTerritoryRouter());
  router.use(createUserRouter());

  return router;
}
