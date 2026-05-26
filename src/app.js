const { URL } = require('url');
const familyController = require('./controllers/family.controller');
const healthController = require('./controllers/health.controller');
const { createFamilyRouter } = require('./routes/family.routes');
const { sendJson } = require('./utils/http');

function createApp() {
  const expressApp = tryCreateExpressApp();
  if (expressApp) return expressApp;

  return createNativeFallbackApp();
}

function tryCreateExpressApp() {
  try {
    const express = require('express');
    const cors = require('cors');

    const app = express();

    app.use(cors());
    app.use(express.json({ limit: '1mb' }));

    app.get('/health', healthController.health);
    app.use('/familias', createFamilyRouter());

    app.use((req, res) => {
      return sendJson(res, 404, {
        erro: 'Rota nao encontrada',
        metodo: req.method,
        rota: req.path
      });
    });

    app.use((error, req, res, next) => {
      if (res.headersSent) return next(error);

      return sendJson(res, error.statusCode || 500, {
        erro: error.message || 'Erro interno do servidor',
        detalhes: error.details || undefined
      });
    });

    return app;
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error;
    return null;
  }
}

function createNativeFallbackApp() {
  return async function app(req, res) {
    const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    try {
      if (req.method === 'GET' && requestUrl.pathname === '/health') {
        return healthController.health(req, res);
      }

      if (req.method === 'POST' && requestUrl.pathname === '/familias') {
        return await familyController.createFamily(req, res);
      }

      if (req.method === 'GET' && requestUrl.pathname === '/familias') {
        return familyController.listFamilies(req, res, requestUrl.searchParams);
      }

      if (req.method === 'GET' && requestUrl.pathname === '/familias/busca') {
        return familyController.searchFamilies(req, res, requestUrl.searchParams);
      }

      if (req.method === 'POST' && requestUrl.pathname === '/familias/sincronizar') {
        return await familyController.syncFamilies(req, res);
      }

      if (req.method === 'GET' && requestUrl.pathname === '/familias/mapa') {
        return familyController.getMapPoints(req, res, requestUrl.searchParams);
      }

      const healthMatch = requestUrl.pathname.match(/^\/familias\/([^/]+)\/saude$/);
      if (req.method === 'POST' && healthMatch) {
        return await familyController.registerHealth(req, res, healthMatch[1]);
      }

      const inactiveMatch = requestUrl.pathname.match(/^\/familias\/([^/]+)\/inativar$/);
      if (req.method === 'PUT' && inactiveMatch) {
        return await familyController.inactivateFamily(req, res, inactiveMatch[1]);
      }

      const updateMatch = requestUrl.pathname.match(/^\/familias\/([^/]+)$/);
      if (req.method === 'PUT' && updateMatch) {
        return await familyController.updateFamily(req, res, updateMatch[1]);
      }

      return sendJson(res, 404, {
        erro: 'Rota nao encontrada',
        metodo: req.method,
        rota: requestUrl.pathname
      });
    } catch (error) {
      return sendJson(res, error.statusCode || 500, {
        erro: error.message || 'Erro interno do servidor',
        detalhes: error.details || undefined
      });
    }
  };
}

module.exports = { createApp };
