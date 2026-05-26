import { NextFunction, Request, Response, Router } from 'express';
import * as familyController from '../controllers/family.controller';

export const routes = [
  { method: 'POST', path: '/familias', rf: ['RF001', 'RF003', 'RF004', 'RF005', 'RF007', 'RF014', 'RF015'], description: 'Cadastro familiar com classificacao de prioridade' },
  { method: 'POST', path: '/familias/sincronizar', rf: ['RF002'], description: 'Sincronizacao de cadastros offline' },
  { method: 'POST', path: '/familias/:id/saude', rf: ['RF004', 'RF009'], description: 'Registro de vulnerabilidades e condicoes de saude' },
  { method: 'GET', path: '/familias/mapa', rf: ['RF006'], description: 'Pontos georreferenciados para visualizacao em mapa' },
  { method: 'GET', path: '/familias', rf: ['RF010'], description: 'Listagem paginada de cadastros ativos' },
  { method: 'GET', path: '/familias/busca', rf: ['RF011', 'RF012'], description: 'Busca com filtros por nome, setor, vulnerabilidade e prioridade' },
  { method: 'PUT', path: '/familias/:id', rf: ['RF017'], description: 'Edicao de cadastro com historico de auditoria' },
  { method: 'PUT', path: '/familias/:id/inativar', rf: ['RF021'], description: 'Inativacao logica do cadastro' }
];

export function createFamilyRouter(): Router {
  const router = Router();

  router.post('/', asyncHandler(familyController.createFamily));
  router.post('/sincronizar', asyncHandler(familyController.syncFamilies));
  router.post('/:id/saude', asyncHandler(familyController.registerHealth));
  router.get('/mapa', familyController.getMapPoints);
  router.get('/', familyController.listFamilies);
  router.get('/busca', familyController.searchFamilies);
  router.put('/:id', asyncHandler(familyController.updateFamily));
  router.put('/:id/inativar', asyncHandler(familyController.inactivateFamily));

  return router;
}

function asyncHandler(
  handler: (req: Request, res: Response, next: NextFunction) => Promise<Response>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    handler(req, res, next).catch(next);
  };
}
