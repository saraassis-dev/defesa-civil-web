import { Router } from 'express';
import { getUserPermissions, identificarAgente } from '../controllers/usuario.controller';

export function createUserRouter(): Router {
  const router = Router();

  // Endpoint usado pelo front para liberar ou bloquear ações conforme o perfil.
  router.get('/usuarios/permissoes', getUserPermissions);

  // Identifica o operador pelo nome/CPF e devolve os dados usados na auditoria do cadastro.
  router.post('/usuarios/login', identificarAgente);

  return router;
}
