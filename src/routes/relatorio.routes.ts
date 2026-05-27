import { Router } from 'express';
import { exportReport } from '../controllers/relatorio.controller';
import { asyncHandler } from '../middlewares/manipulador-assincrono.middleware';

export function createReportRouter(): Router {
  const router = Router();
  // RF019 - exportacao fica separada para aplicar permissao de gestor/analista.
  router.get('/relatorios/exportar', asyncHandler(exportReport));
  return router;
}
