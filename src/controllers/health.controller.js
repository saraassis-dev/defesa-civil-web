const { getDatabaseConfig } = require('../config/database');
const { sendJson } = require('../utils/http');

function health(req, res) {
  return sendJson(res, 200, {
    status: 'ok',
    service: 'GeoRisco WebAPI',
    database: getDatabaseConfig()
  });
}

module.exports = { health };
