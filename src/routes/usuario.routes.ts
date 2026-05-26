import { Router } from 'express';
import { getUserPermissions } from '../controllers/usuario.controller';

export function createUserRouter(): Router {
  const router = Router();
  router.get('/usuarios/permissoes', getUserPermissions);
  return router;
}
