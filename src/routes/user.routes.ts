import { Router } from 'express';
import { getUserPermissions } from '../controllers/user.controller';

export function createUserRouter(): Router {
  const router = Router();
  router.get('/usuarios/permissoes', getUserPermissions);
  return router;
}
