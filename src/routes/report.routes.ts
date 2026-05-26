import { Router } from 'express';
import { exportReport } from '../controllers/report.controller';

export const routes = [
  { method: 'GET', path: '/relatorios/exportar', rf: ['RF019'], description: 'Exporta familias em CSV' }
];

export function createReportRouter(): Router {
  const router = Router();
  router.get('/exportar', exportReport);
  return router;
}
