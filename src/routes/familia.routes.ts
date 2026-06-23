import { Router } from 'express';
import * as familyController from '../controllers/familia.controller';
import { asyncHandler } from '../middlewares/manipulador-assincrono.middleware';

// Define todos os endpoints do agregado "familia".
// Nesta API, familia e a visao de negocio; no banco, a entidade raiz costuma ser MORADIA.
export function createFamilyRouter(): Router {
  const router = Router();

  // Escrita inicial e sincronizacao.
  // RF001/RF003/RF004/RF005/RF007/RF014/RF015/RF016
  // Cadastro completo vem primeiro porque alimenta consultas, mapa e relatorios.
  router.post('/familias', asyncHandler(familyController.createFamily));

  // RF002 - sincronizacao offline. Mantido logo apos o cadastro principal.
  router.post('/familias/sincronizar', asyncHandler(familyController.syncFamilies));
  router.post('/familias/sincronizar-operacoes', asyncHandler(familyController.syncOperations));

  // RF005 - calculo sem persistencia; util para o front validar prioridade antes de salvar.
  router.post('/familias/prioridade', asyncHandler(familyController.calculatePriority));

  // Consultas estaticas ficam antes de /familias/:id para evitar colisao de rota.
  // RF006 - mapa georreferenciado. Rotas estaticas precisam vir antes de /familias/:id.
  router.get('/familias/mapa', asyncHandler(familyController.getMapPoints));

  // RF010/RF011/RF012 - consultas operacionais.
  router.get('/familias', asyncHandler(familyController.listFamilies));
  router.get('/familias/busca', asyncHandler(familyController.searchFamilies));

  // RF020 - painel de cadastros desatualizados.
  router.get('/familias/desatualizadas', asyncHandler(familyController.listOutdatedFamilies));

  // Detalhe, historico e alteracoes sobre uma familia existente.
  // RF017/RF021 - historico operacional vindo de VINCULO_MORADIA_PESSOA.
  router.get('/familias/:id/historico', asyncHandler(familyController.getFamilyHistory));

  // RF010/RF017/RF021 - detalhe completo do agregado.
  router.get('/familias/:id', asyncHandler(familyController.getFamilyById));

  // RF004/RF009 - saude e vulnerabilidade do morador.
  router.post('/familias/:id/saude', asyncHandler(familyController.registerHealth));

  // Recursos complementares vinculados a moradia.
  // RF013/RF018 - anexos e logistica de resgate.
  router.post('/familias/:id/fotos', asyncHandler(familyController.addFamilyPhoto));
  router.delete('/familias/:id/fotos/:fotoId', asyncHandler(familyController.removeFamilyPhoto));
  router.post('/familias/:id/animais', asyncHandler(familyController.addAnimals));

  // RF014/RF015/RF016/RF017/RF021 - edicoes com auditoria e regra de permissao.
  router.put('/familias/:id/responsavel', asyncHandler(familyController.updateResponsible));
  router.put('/familias/:id/membros/:membroId', asyncHandler(familyController.updateMember));
  router.put('/familias/:id/residencia', asyncHandler(familyController.updateResidence));
  router.post('/familias/:id/transferir-moradores', asyncHandler(familyController.transferResidents));
  router.put('/familias/:id/inativar', asyncHandler(familyController.inactivateFamily));
  router.put('/familias/:id/desarquivar', asyncHandler(familyController.reactivateFamily));
  router.put('/familias/:id', asyncHandler(familyController.updateFamily));

  // RF016 - sinais observados no imovel, separado de familia por linguagem de dominio.
  router.post('/imoveis/:id/sinais-risco', asyncHandler(familyController.registerRiskSigns));

  return router;
}
