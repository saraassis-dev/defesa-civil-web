import { Router } from 'express';
import { getUserPermissions, identificarAgente } from '../controllers/usuario.controller'; // 1. Importe a nova função

export function createUserRouter(): Router {
  const router = Router();
  
  // RF008/RN10 - endpoint simples para o front saber o que liberar por perfil.
  router.get('/usuarios/permissoes', getUserPermissions);

  // === SEU NOVO ENDPOINT DE IDENTIFICAÇÃO ===
  // Recebe Nome e CPF, busca ou cria o agente no Supabase e devolve o ID real
  router.post('/usuarios/login', identificarAgente);

  return router;
}