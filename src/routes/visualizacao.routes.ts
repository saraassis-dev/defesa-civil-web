import { Router } from 'express';
import { getOpenApiDocument, renderDocumentation } from '../controllers/visualizacao.controller';

export function createVisualizationRouter(): Router {
  const router = Router();

  // Documentacao centralizada em /docs.
  router.get('/docs', renderDocumentation);
  router.get('/docs/swagger.json', getOpenApiDocument);

  return router;
}
