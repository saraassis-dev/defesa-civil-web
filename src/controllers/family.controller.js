const familyService = require('../services/family.service');
const { readJsonBody, sendJson } = require('../utils/http');

async function createFamily(req, res) {
  const payload = await readJsonBody(req);
  const result = familyService.createFamily(payload);

  return sendJson(res, result.reused ? 200 : 201, {
    mensagem: result.reused
      ? 'Cadastro offline ja sincronizado anteriormente'
      : 'Familia cadastrada com sucesso',
    familia: result.family
  });
}

async function syncFamilies(req, res) {
  const payload = await readJsonBody(req);
  const result = familyService.syncFamilies(payload);

  return sendJson(res, 200, {
    mensagem: 'Sincronizacao finalizada',
    resultado: result
  });
}

function listFamilies(req, res, searchParams) {
  const result = familyService.listFamilies({
    pagina: searchParams.get('pagina'),
    limite: searchParams.get('limite'),
    incluirInativos: searchParams.get('incluir_inativos') === 'true'
  });

  return sendJson(res, 200, result);
}

function searchFamilies(req, res, searchParams) {
  const result = familyService.searchFamilies({
    nome: searchParams.get('nome') || undefined,
    setorRisco: searchParams.get('setor_risco') || searchParams.get('setorRisco') || undefined,
    vulnerabilidade: searchParams.get('vulnerabilidade') || undefined,
    prioridade: searchParams.get('prioridade') || undefined
  });

  return sendJson(res, 200, result);
}

function getMapPoints(req, res, searchParams) {
  const filters = {
    bairro: searchParams.get('bairro') || undefined,
    setorRisco: searchParams.get('setorRisco') || undefined,
    perfilVulnerabilidade: searchParams.get('perfilVulnerabilidade') || undefined
  };

  const result = familyService.getMapPoints(filters);

  return sendJson(res, 200, result);
}

async function registerHealth(req, res, familyId) {
  const payload = await readJsonBody(req);
  const result = familyService.registerHealth(familyId, payload);

  return sendJson(res, 201, {
    mensagem: 'Vulnerabilidade registrada com sucesso',
    familia: result.family,
    vulnerabilidade: result.vulnerabilidade
  });
}

async function updateFamily(req, res, familyId) {
  const payload = await readJsonBody(req);
  const result = familyService.updateFamily(familyId, payload);

  return sendJson(res, 200, {
    mensagem: 'Cadastro atualizado com sucesso',
    familia: result.family,
    historicoAlteracao: result.history
  });
}

async function inactivateFamily(req, res, familyId) {
  const payload = await readJsonBody(req);
  const result = familyService.inactivateFamily(familyId, payload);

  return sendJson(res, 200, {
    mensagem: 'Cadastro inativado com sucesso',
    familia: result.family,
    historicoAlteracao: result.history
  });
}

module.exports = {
  createFamily,
  getMapPoints,
  inactivateFamily,
  listFamilies,
  registerHealth,
  searchFamilies,
  updateFamily,
  syncFamilies
};
