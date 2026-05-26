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

function getQueryParam(req, searchParams, name) {
  if (req.query && req.query[name] !== undefined) return req.query[name];
  return searchParams?.get(name);
}

function listFamilies(req, res, searchParams) {
  const result = familyService.listFamilies({
    pagina: getQueryParam(req, searchParams, 'pagina'),
    limite: getQueryParam(req, searchParams, 'limite'),
    incluirInativos: getQueryParam(req, searchParams, 'incluir_inativos') === 'true'
  });

  return sendJson(res, 200, result);
}

function searchFamilies(req, res, searchParams) {
  const result = familyService.searchFamilies({
    nome: getQueryParam(req, searchParams, 'nome') || undefined,
    setorRisco: getQueryParam(req, searchParams, 'setor_risco') || getQueryParam(req, searchParams, 'setorRisco') || undefined,
    vulnerabilidade: getQueryParam(req, searchParams, 'vulnerabilidade') || undefined,
    prioridade: getQueryParam(req, searchParams, 'prioridade') || undefined
  });

  return sendJson(res, 200, result);
}

function getMapPoints(req, res, searchParams) {
  const filters = {
    bairro: getQueryParam(req, searchParams, 'bairro') || undefined,
    setorRisco: getQueryParam(req, searchParams, 'setorRisco') || undefined,
    perfilVulnerabilidade: getQueryParam(req, searchParams, 'perfilVulnerabilidade') || undefined
  };

  const result = familyService.getMapPoints(filters);

  return sendJson(res, 200, result);
}

async function registerHealth(req, res, familyId) {
  const payload = await readJsonBody(req);
  const result = familyService.registerHealth(familyId || req.params.id, payload);

  return sendJson(res, 201, {
    mensagem: 'Vulnerabilidade registrada com sucesso',
    familia: result.family,
    vulnerabilidade: result.vulnerabilidade
  });
}

async function updateFamily(req, res, familyId) {
  const payload = await readJsonBody(req);
  const result = familyService.updateFamily(familyId || req.params.id, payload);

  return sendJson(res, 200, {
    mensagem: 'Cadastro atualizado com sucesso',
    familia: result.family,
    historicoAlteracao: result.history
  });
}

async function inactivateFamily(req, res, familyId) {
  const payload = await readJsonBody(req);
  const result = familyService.inactivateFamily(familyId || req.params.id, payload);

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
