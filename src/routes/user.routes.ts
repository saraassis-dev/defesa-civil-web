import { Router } from 'express';
import { getUserPermissions } from '../controllers/user.controller';

export const routes = [
  { method: 'GET', path: '/usuarios/permissoes', rf: ['RF008'], description: 'Consulta permissoes por perfil de usuario' }
];

export function createUserRouter(): Router {
  const router = Router();
  router.get('/permissoes', getUserPermissions);
  return router;
}
