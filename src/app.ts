import cors from 'cors';
import express from 'express';
import { authProfileMiddleware } from './middlewares/perfil-autenticacao.middleware';
import { errorHandler, notFoundHandler } from './middlewares/erro.middleware';
import { createApiRouter } from './routes';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '2mb' }));
  app.use(authProfileMiddleware);
  app.use(createApiRouter());
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
