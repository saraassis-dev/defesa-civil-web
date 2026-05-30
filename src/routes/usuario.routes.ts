import { Router } from 'express';
import { getUserPermissions } from '../controllers/usuario.controller';

// Rotas ligadas ao perfil do usuario no prototipo.
// Ainda nao ha login real; o perfil vem de header/query.
export function createUserRouter(): Router {
  const router = Router();
  // RF008/RN10 - endpoint simples para o front saber o que liberar por perfil.
  router.get('/usuarios/permissoes', getUserPermissions);
  return router;
}
