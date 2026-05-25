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

  return sendJson(res, 201, {
    mensagem: 'Cadastros offline sincronizados com sucesso',
    resultado: result
  });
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

module.exports = {
  createFamily,
  getMapPoints,
  syncFamilies
};
