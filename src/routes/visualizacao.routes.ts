import { Router } from 'express';
import { renderSupabasePanel } from '../controllers/visualizacao.controller';

export function createVisualizationRouter(): Router {
  const router = Router();

  router.get('/', renderSupabasePanel);
  router.get('/teste-supabase', renderSupabasePanel);

  return router;
}
