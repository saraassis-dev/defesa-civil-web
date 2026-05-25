const test = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('http');
const { createApp } = require('../src/app');
const familyRepository = require('../src/repositories/family.repository');

function startTestServer() {
  const server = createServer(createApp());

  return new Promise((resolve) => {
    server.listen(0, () => {
      const { port } = server.address();
      resolve({
        baseUrl: `http://127.0.0.1:${port}`,
        close: () => new Promise((done) => server.close(done))
      });
    });
  });
}

function validFamily(overrides = {}) {
  return {
    offlineId: 'offline-001',
    responsavel: {
      nomeCompleto: 'Maria Silva'
    },
    moradia: {
      grauRisco: 'R3',
      setorRisco: 'Setor 1',
      bairro: 'Vila Luzita'
    },
    endereco: {
      rua: 'Rua A',
      numero: '100',
      bairro: 'Vila Luzita',
      coordenadas: {
        latitude: -23.7,
        longitude: -46.5
      }
    },
    moradores: [
      {
        nomeCompleto: 'Maria Silva',
        vulnerabilidade: {
          tipoMobilidade: 'acamado'
        }
      }
    ],
    ...overrides
  };
}

test('POST /familias cria familia e aplica prioridade maxima para acamado', async () => {
  familyRepository.clear();
  const server = await startTestServer();

  const response = await fetch(`${server.baseUrl}/familias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(validFamily())
  });
  const body = await response.json();

  assert.equal(response.status, 201);
  assert.equal(body.familia.prioridadeEvacuacao, 'maxima');

  await server.close();
});

test('POST /familias/sincronizar sincroniza cadastros offline', async () => {
  familyRepository.clear();
  const server = await startTestServer();

  const response = await fetch(`${server.baseUrl}/familias/sincronizar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cadastros: [validFamily({ offlineId: 'offline-sync-001' })] })
  });
  const body = await response.json();

  assert.equal(response.status, 201);
  assert.equal(body.resultado.totalSincronizados, 1);

  await server.close();
});

test('GET /familias/mapa retorna pontos georreferenciados', async () => {
  familyRepository.clear();
  const server = await startTestServer();

  await fetch(`${server.baseUrl}/familias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(validFamily({ offlineId: 'offline-map-001' }))
  });

  const response = await fetch(`${server.baseUrl}/familias/mapa?bairro=Vila%20Luzita`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.totalPontos, 1);
  assert.equal(body.pontos[0].totalMoradores, 1);

  await server.close();
});
