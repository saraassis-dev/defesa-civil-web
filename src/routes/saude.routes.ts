import { Router } from 'express';
import { health } from '../controllers/saude.controller';

// Rotas de infraestrutura usadas para saber se o backend esta vivo.
export function createHealthRouter(): Router {
  const router = Router();
  // Endpoint de smoke test: confirma que a WebAPI subiu sem depender do banco.
  router.get('/health', health);
  return router;
}
