import { NextFunction, Request, Response, Router } from 'express';
import * as familyController from '../controllers/family.controller';

// Mapa simples dos endpoints de familia.
// Os paths aqui aparecem completos porque esta lista serve como referencia da API.
// No router Express, mais abaixo, os mesmos endpoints ficam relativos a /familias.
export const routes = [
  // Entrada: body com idProfissional, responsavel, moradia, endereco, construcao,
  // avaliacaoRisco e moradores. Internamente, a familia e persistida como moradia.
  // Saida: 201 com mensagem e familia agregada criada.
  { method: 'POST', path: '/familias', rf: ['RF001', 'RF003', 'RF004', 'RF005', 'RF007', 'RF014', 'RF015'], description: 'Cadastro familiar com classificacao de prioridade' },

  // Entrada: body com cadastros[], usado para enviar registros armazenados localmente pelo front.
  // Saida: 200 com totais de sucesso/falha e idMoradia de cada cadastro salvo.
  { method: 'POST', path: '/familias/sincronizar', rf: ['RF002'], description: 'Sincronizacao de cadastros offline' },

  // Entrada: param id da familia e body com dados de saude do morador.
  // Saida: 201 com familia atualizada e vulnerabilidade registrada.
  { method: 'POST', path: '/familias/:id/saude', rf: ['RF004', 'RF009'], description: 'Registro de vulnerabilidades e condicoes de saude' },

  // Entrada: query opcional com bairro, setorRisco e perfilVulnerabilidade.
  // Saida: 200 com pontos para o mapa e alertas de familias sem coordenadas.
  { method: 'GET', path: '/familias/mapa', rf: ['RF006'], description: 'Pontos georreferenciados para visualizacao em mapa' },

  // Entrada: query opcional com pagina, limite e incluir_inativos=true.
  // Saida: 200 com pagina atual, limite, total e registros paginados.
  { method: 'GET', path: '/familias', rf: ['RF010'], description: 'Listagem paginada de cadastros ativos' },

  // Entrada: query opcional com nome, setor_risco/setorRisco, vulnerabilidade e prioridade.
  // Saida: 200 com total encontrado e registros que batem com os filtros.
  { method: 'GET', path: '/familias/busca', rf: ['RF011', 'RF012'], description: 'Busca com filtros por nome, setor, vulnerabilidade e prioridade' },

  // Entrada: param id da familia e body com os campos permitidos para edicao.
  // Saida: 200 com familia atualizada e historico das alteracoes.
  { method: 'PUT', path: '/familias/:id', rf: ['RF017'], description: 'Edicao de cadastro com historico de auditoria' },

  // Entrada: param id da familia e body opcional com idProfissional/motivoAlteracao.
  // Saida: 200 com familia inativada e historico da mudanca de status.
  { method: 'PUT', path: '/familias/:id/inativar', rf: ['RF021'], description: 'Inativacao logica do cadastro' }
];

export function createFamilyRouter(): Router {
  // O Express recebe as chamadas que ja chegaram em /familias.
  // Por isso, daqui para baixo, '/' significa exatamente GET/POST /familias.
  const router = Router();

  router.post('/', asyncHandler(familyController.createFamily));
  router.post('/sincronizar', asyncHandler(familyController.syncFamilies));
  router.post('/:id/saude', asyncHandler(familyController.registerHealth));
  router.get('/mapa', asyncHandler(familyController.getMapPoints));

  // Entrada: pagina, limite e incluir_inativos pela query string.
  // Saida: familias paginadas; por padrao, so as ativas.
  router.get('/', asyncHandler(familyController.listFamilies));

  // Entrada: filtros de busca pela query string.
  // Saida: familias encontradas com total de registros.
  router.get('/busca', asyncHandler(familyController.searchFamilies));
  router.put('/:id', asyncHandler(familyController.updateFamily));
  router.put('/:id/inativar', asyncHandler(familyController.inactivateFamily));

  // Saida final da factory: router pronto para ser plugado no app principal.
  return router;
}

function asyncHandler(
  handler: (req: Request, res: Response, next: NextFunction) => Promise<Response>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    handler(req, res, next).catch(next);
  };
}
