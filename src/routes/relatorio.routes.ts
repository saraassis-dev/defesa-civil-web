import { Router } from 'express';
import { exportReport } from '../controllers/relatorio.controller';
import { asyncHandler } from '../middlewares/manipulador-assincrono.middleware';

export function createReportRouter(): Router {
  const router = Router();
  router.get('/relatorios/exportar', asyncHandler(exportReport));
  return router;
}
