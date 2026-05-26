import cors from 'cors';
import express, { NextFunction, Request, Response } from 'express';
import { health } from './controllers/health.controller';
import { createFamilyRouter } from './routes/family.routes';
import { createReportRouter } from './routes/report.routes';
import { createUserRouter } from './routes/user.routes';
import { HttpError, sendJson } from './utils/http';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', health);
  app.use('/familias', createFamilyRouter());
  app.use('/usuarios', createUserRouter());
  app.use('/relatorios', createReportRouter());

  app.use((req: Request, res: Response) => {
    return sendJson(res, 404, {
      erro: 'Rota nao encontrada',
      metodo: req.method,
      rota: req.path
    });
  });

  app.use((error: HttpError, req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) return next(error);

    return sendJson(res, error.statusCode || 500, {
      erro: error.message || 'Erro interno do servidor',
      detalhes: error.details || undefined
    });
  });

  return app;
}
