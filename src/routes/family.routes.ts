import { Router } from 'express';
import * as familyController from '../controllers/family.controller';

// Mapa simples dos endpoints de familia.
// Os paths aqui aparecem completos porque esta lista serve como referencia da API.
// No router Express, mais abaixo, os mesmos endpoints ficam relativos a /familias.
export const routes = [
  // Entrada: body com responsavel, moradia, endereco e moradores da familia.
  // Saida: 201 com mensagem e familia criada; 200 quando o offlineId ja foi sincronizado antes.
  { method: 'POST', path: '/familias', rf: ['RF001', 'RF003', 'RF004', 'RF005', 'RF007', 'RF014', 'RF015'], description: 'Cadastro familiar com classificacao de prioridade' },

  // Entrada: body com cadastros[], usado para enviar registros feitos offline.
  // Saida: 200 com totais de sucesso/falha e resultado individual de cada cadastro.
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

  // Entrada: body FamilyPayload.
  // Saida: cria ou reutiliza uma familia ja sincronizada pelo offlineId.
  router.post('/', familyController.createFamily);

  // Entrada: body SyncPayload, no formato { cadastros: [...] }.
  // Saida: resumo da sincronizacao, com sucesso ou erro por item recebido.
  router.post('/sincronizar', familyController.syncFamilies);

  // Entrada: :id na URL e body HealthPayload.
  // Saida: dados de saude gravados no morador e prioridade recalculada.
  router.post('/:id/saude', familyController.registerHealth);

  // Entrada: filtros pela query string.
  // Saida: lista de coordenadas pronta para montar a visualizacao no mapa.
  router.get('/mapa', familyController.getMapPoints);

  // Entrada: pagina, limite e incluir_inativos pela query string.
  // Saida: familias paginadas; por padrao, so as ativas.
  router.get('/', familyController.listFamilies);

  // Entrada: filtros de busca pela query string.
  // Saida: familias encontradas com total de registros.
  router.get('/busca', familyController.searchFamilies);

  // Entrada: :id na URL e body com os campos do cadastro que podem mudar.
  // Saida: cadastro atualizado junto com o historico de auditoria.
  router.put('/:id', familyController.updateFamily);

  // Entrada: :id na URL e, se vier, dados de auditoria no body.
  // Saida: cadastro marcado como inativo e historico dessa alteracao.
  router.put('/:id/inativar', familyController.inactivateFamily);

  // Saida final da factory: router pronto para ser plugado no app principal.
  return router;
}
