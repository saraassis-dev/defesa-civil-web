import { Router } from 'express';
import { createFamilyRouter } from './familia.routes';
import { createHealthRouter } from './saude.routes';
import { createReportRouter } from './relatorio.routes';
import { createTerritoryRouter } from './territorio.routes';
import { createUserRouter } from './usuario.routes';
import { createVisualizationRouter } from './visualizacao.routes';

const routeModules = [
  createVisualizationRouter,
  createHealthRouter,
  createFamilyRouter,
  createReportRouter,
  createTerritoryRouter,
  createUserRouter
];

// Junta todos os arquivos de rota em um unico Router usado pelo app.ts.
// A ordem importa quando existem caminhos parecidos, como /familias/mapa e /familias/:id.
export function createApiRouter(): Router {
  const router = Router();

  // Ordem unica de montagem da API.
  // 1. telas/infra de suporte; 2. dominio de familias; 3. leituras gerenciais.
  routeModules.forEach((createRouteModule) => router.use(createRouteModule()));

  return router;
}
