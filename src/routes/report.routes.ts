import { Router } from 'express';
import { exportReport } from '../controllers/report.controller';
import { asyncHandler } from '../middlewares/async-handler.middleware';

export function createReportRouter(): Router {
  const router = Router();
  router.get('/relatorios/exportar', asyncHandler(exportReport));
  return router;
}
