import cors from 'cors';
import express from 'express';
import path from 'path';
import { authProfileMiddleware } from './middlewares/perfil-autenticacao.middleware';
import { errorHandler, notFoundHandler } from './middlewares/erro.middleware';
import { createApiRouter } from './routes';

// Monta a aplicacao Express inteira.
// Aqui ficam apenas configuracoes globais; regras de negocio ficam em controllers/services.
export function createApp() {
  const app = express();

  // Middlewares globais: primeiro entrada HTTP, depois perfil prototipo e rotas.
  app.use(cors());
  app.use(express.json({ limit: '2mb' }));
  app.use(authProfileMiddleware);
  app.use(createApiRouter());

  if (process.env.NODE_ENV === 'production') {
    const frontendDistPath = path.resolve(process.cwd(), 'frontend', 'dist');

    app.use(express.static(frontendDistPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(frontendDistPath, 'index.html'));
    });
  }

  // Estes dois ficam por ultimo para capturar rota inexistente e erro das camadas.
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
