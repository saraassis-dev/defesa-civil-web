import { Router } from 'express';
import { getTerritorySummary } from '../controllers/territory.controller';
import { asyncHandler } from '../middlewares/async-handler.middleware';

export function createTerritoryRouter(): Router {
  const router = Router();
  router.get('/territorios/:id/resumo', asyncHandler(getTerritorySummary));
  return router;
}
