import { Router } from 'express';
import { getOpenApiDocument, renderDocumentation, renderGeolocationTestPage } from '../controllers/visualizacao.controller';


// Rotas de documentação. Tudo fica sob /docs para não poluir a raiz da API.

export function createVisualizationRouter(): Router {
  const router = Router();

  // Documentação centralizada em /docs.
  router.get('/docs', renderDocumentation);
  router.get('/docs/swagger.json', getOpenApiDocument);
  router.get('/teste-geolocalizacao', renderGeolocationTestPage);

  return router;
}
