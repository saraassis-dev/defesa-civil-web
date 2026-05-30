import { Router } from 'express';
import { getOpenApiDocument, renderDocumentation } from '../controllers/visualizacao.controller';

// Rotas de documentacao. Tudo fica sob /docs para nao poluir a raiz da API.
export function createVisualizationRouter(): Router {
  const router = Router();

  // Documentacao centralizada em /docs.
  router.get('/docs', renderDocumentation);
  router.get('/docs/swagger.json', getOpenApiDocument);

  return router;
}
