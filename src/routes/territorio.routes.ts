import { Router } from 'express';
import { getTerritorySummary } from '../controllers/territorio.controller';
import { asyncHandler } from '../middlewares/manipulador-assincrono.middleware';

// Rotas de leitura agregada por territorio, bairro ou area de risco.
export function createTerritoryRouter(): Router {
  const router = Router();
  // RF012/RN13 - resumo por area de risco ou bairro, enquanto nao existe tabela territorio.
  router.get('/territorios/:id/resumo', asyncHandler(getTerritorySummary));
  return router;
}
