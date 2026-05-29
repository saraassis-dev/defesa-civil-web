import { Router } from 'express';
import { renderSupabasePanel } from '../controllers/visualizacao.controller';

export function createVisualizationRouter(): Router {
  const router = Router();

  // Tela local de apoio para testar insercao no Supabase durante o prototipo.
  router.get('/', renderSupabasePanel);
  router.get('/teste-supabase', renderSupabasePanel);

  return router;
}
