import { Router } from 'express';
import * as familyController from '../controllers/familia.controller';
import { asyncHandler } from '../middlewares/manipulador-assincrono.middleware';

export function createFamilyRouter(): Router {
  const router = Router();

  router.post('/familias', asyncHandler(familyController.createFamily));
  router.post('/familias/sincronizar', asyncHandler(familyController.syncFamilies));
  router.post('/familias/prioridade', asyncHandler(familyController.calculatePriority));
  router.get('/familias', asyncHandler(familyController.listFamilies));
  router.get('/familias/desatualizadas', asyncHandler(familyController.listOutdatedFamilies));
  router.get('/familias/busca', asyncHandler(familyController.searchFamilies));
  router.get('/familias/mapa', asyncHandler(familyController.getMapPoints));
  router.get('/familias/:id', asyncHandler(familyController.getFamilyById));
  router.post('/familias/:id/saude', asyncHandler(familyController.registerHealth));
  router.post('/familias/:id/fotos', asyncHandler(familyController.addFamilyPhoto));
  router.post('/familias/:id/animais', asyncHandler(familyController.addAnimals));
  router.put('/familias/:id/responsavel', asyncHandler(familyController.updateResponsible));
  router.put('/familias/:id/residencia', asyncHandler(familyController.updateResidence));
  router.put('/familias/:id/inativar', asyncHandler(familyController.inactivateFamily));
  router.put('/familias/:id', asyncHandler(familyController.updateFamily));
  router.post('/imoveis/:id/sinais-risco', asyncHandler(familyController.registerRiskSigns));

  return router;
}
