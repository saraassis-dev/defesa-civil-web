import { NextFunction, Request, Response, Router } from 'express';
import { exportReport } from '../controllers/report.controller';

export const routes = [
  { method: 'GET', path: '/relatorios/exportar', rf: ['RF019'], description: 'Exporta familias em CSV' }
];

export function createReportRouter(): Router {
  const router = Router();
  router.get('/exportar', asyncHandler(exportReport));
  return router;
}

function asyncHandler(
  handler: (req: Request, res: Response, next: NextFunction) => Promise<Response>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    handler(req, res, next).catch(next);
  };
}
