const { createServer } = require('http');
const { createApp } = require('./app');
const { loadEnv } = require('./config/env');

loadEnv();

const port = Number(process.env.PORT || 3000);
const app = createApp();
const server = createServer(app);

server.listen(port, () => {
  console.log(`GeoRisco WebAPI rodando em http://localhost:${port}`);
});

module.exports = server;
