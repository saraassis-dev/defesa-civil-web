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

async function postFamily(server, overrides = {}) {
  const response = await fetch(`${server.baseUrl}/familias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(validFamily(overrides))
  });

  return response.json();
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

  assert.equal(response.status, 200);
  assert.equal(body.resultado.totalSucesso, 1);
  assert.equal(body.resultado.totalFalhas, 0);

  await server.close();
});

test('POST /familias/sincronizar retorna falhas por registro invalido', async () => {
  familyRepository.clear();
  const server = await startTestServer();

  const response = await fetch(`${server.baseUrl}/familias/sincronizar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      cadastros: [
        validFamily({ offlineId: 'offline-sync-ok' }),
        { offlineId: 'offline-sync-erro' }
      ]
    })
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.resultado.totalSucesso, 1);
  assert.equal(body.resultado.totalFalhas, 1);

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

test('GET /familias e GET /familias/busca retornam somente cadastros ativos por padrao', async () => {
  familyRepository.clear();
  const server = await startTestServer();

  const active = await postFamily(server, { offlineId: 'offline-active' });
  const inactive = await postFamily(server, { offlineId: 'offline-inactive' });

  await fetch(`${server.baseUrl}/familias/${inactive.familia.id}/inativar`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idProfissional: 'prof-001' })
  });

  const listResponse = await fetch(`${server.baseUrl}/familias`);
  const listBody = await listResponse.json();
  const searchResponse = await fetch(`${server.baseUrl}/familias/busca?nome=Maria`);
  const searchBody = await searchResponse.json();

  assert.equal(listResponse.status, 200);
  assert.equal(listBody.total, 1);
  assert.equal(listBody.registros[0].id, active.familia.id);
  assert.equal(searchResponse.status, 200);
  assert.equal(searchBody.total, 1);

  await server.close();
});

test('GET /familias/busca combina filtros de setor, vulnerabilidade e prioridade', async () => {
  familyRepository.clear();
  const server = await startTestServer();

  await postFamily(server, { offlineId: 'offline-search-001' });
  await postFamily(server, {
    offlineId: 'offline-search-002',
    moradia: {
      grauRisco: 'R1',
      setorRisco: 'Setor 2',
      bairro: 'Centro'
    },
    endereco: {
      rua: 'Rua B',
      numero: '200',
      bairro: 'Centro',
      coordenadas: {
        latitude: -23.8,
        longitude: -46.6
      }
    },
    moradores: [
      {
        nomeCompleto: 'Joao Souza',
        vulnerabilidade: {
          tipoMobilidade: 'normal'
        }
      }
    ]
  });

  const response = await fetch(`${server.baseUrl}/familias/busca?setor_risco=Setor%201&vulnerabilidade=acamado&prioridade=maxima`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.total, 1);
  assert.equal(body.registros[0].moradia.setorRisco, 'Setor 1');

  await server.close();
});

test('POST /familias/:id/saude valida gestante e lactante com periodo obrigatorio', async () => {
  familyRepository.clear();
  const server = await startTestServer();
  const created = await postFamily(server, { offlineId: 'offline-health-invalid' });
  const moradorId = created.familia.moradores[0].id;

  const response = await fetch(`${server.baseUrl}/familias/${created.familia.id}/saude`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      moradorId,
      gestante: true,
      lactante: true
    })
  });
  const body = await response.json();

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.some((item) => item.includes('periodoGestacional')));
  assert.ok(body.detalhes.some((item) => item.includes('periodoAmamentacao')));

  await server.close();
});

test('POST /familias/:id/saude registra vulnerabilidade e recalcula prioridade maxima', async () => {
  familyRepository.clear();
  const server = await startTestServer();
  const created = await postFamily(server, {
    offlineId: 'offline-health-valid',
    moradia: {
      grauRisco: 'R1',
      setorRisco: 'Setor 1',
      bairro: 'Vila Luzita'
    },
    moradores: [
      {
        nomeCompleto: 'Maria Silva',
        vulnerabilidade: {
          tipoMobilidade: 'normal'
        }
      }
    ]
  });
  const moradorId = created.familia.moradores[0].id;

  const response = await fetch(`${server.baseUrl}/familias/${created.familia.id}/saude`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      moradorId,
      tipoMobilidade: 'acamado',
      tipoDeficiencia: 'motora',
      gestante: true,
      periodoGestacional: '20 semanas'
    })
  });
  const body = await response.json();

  assert.equal(response.status, 201);
  assert.equal(body.familia.prioridadeEvacuacao, 'maxima');
  assert.equal(body.vulnerabilidade.tipoMobilidade, 'acamado');

  await server.close();
});

test('PUT /familias/:id atualiza cadastro e gera historico', async () => {
  familyRepository.clear();
  const server = await startTestServer();
  const created = await postFamily(server, { offlineId: 'offline-update' });

  const response = await fetch(`${server.baseUrl}/familias/${created.familia.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      idProfissional: 'prof-001',
      responsavel: {
        nomeCompleto: 'Maria Silva Atualizada'
      }
    })
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.familia.responsavel.nomeCompleto, 'Maria Silva Atualizada');
  assert.ok(body.historicoAlteracao.length >= 1);

  await server.close();
});

test('PUT /familias/:id/inativar inativa e impede edicao posterior', async () => {
  familyRepository.clear();
  const server = await startTestServer();
  const created = await postFamily(server, { offlineId: 'offline-inactivate' });

  const inactiveResponse = await fetch(`${server.baseUrl}/familias/${created.familia.id}/inativar`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idProfissional: 'prof-001' })
  });
  const inactiveBody = await inactiveResponse.json();

  const updateResponse = await fetch(`${server.baseUrl}/familias/${created.familia.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      responsavel: {
        nomeCompleto: 'Tentativa de Edicao'
      }
    })
  });

  assert.equal(inactiveResponse.status, 200);
  assert.equal(inactiveBody.familia.moradia.status, 'inativo');
  assert.equal(updateResponse.status, 403);

  await server.close();
});
