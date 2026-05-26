import { Router } from 'express';
import { getTerritorySummary } from '../controllers/territorio.controller';
import { asyncHandler } from '../middlewares/manipulador-assincrono.middleware';

export function createTerritoryRouter(): Router {
  const router = Router();
  router.get('/territorios/:id/resumo', asyncHandler(getTerritorySummary));
  return router;
}
