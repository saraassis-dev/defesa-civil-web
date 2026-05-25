const { URL } = require('url');
const familyController = require('./controllers/family.controller');
const healthController = require('./controllers/health.controller');
const { sendJson } = require('./utils/http');

function createApp() {
  return async function app(req, res) {
    const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    try {
      if (req.method === 'GET' && requestUrl.pathname === '/health') {
        return healthController.health(req, res);
      }

      if (req.method === 'POST' && requestUrl.pathname === '/familias') {
        return familyController.createFamily(req, res);
      }

      if (req.method === 'POST' && requestUrl.pathname === '/familias/sincronizar') {
        return familyController.syncFamilies(req, res);
      }

      if (req.method === 'GET' && requestUrl.pathname === '/familias/mapa') {
        return familyController.getMapPoints(req, res, requestUrl.searchParams);
      }

      return sendJson(res, 404, {
        erro: 'Rota nao encontrada',
        metodo: req.method,
        rota: requestUrl.pathname
      });
    } catch (error) {
      return sendJson(res, error.statusCode || 500, {
        erro: error.message || 'Erro interno do servidor'
      });
    }
  };
}

module.exports = { createApp };
