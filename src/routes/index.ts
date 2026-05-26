import { Router } from 'express';
import { createFamilyRouter } from './family.routes';
import { createHealthRouter } from './health.routes';
import { createReportRouter } from './report.routes';
import { createTerritoryRouter } from './territory.routes';
import { createUserRouter } from './user.routes';

export function createApiRouter(): Router {
  const router = Router();

  router.use(createHealthRouter());
  router.use(createFamilyRouter());
  router.use(createReportRouter());
  router.use(createTerritoryRouter());
  router.use(createUserRouter());

  return router;
}
