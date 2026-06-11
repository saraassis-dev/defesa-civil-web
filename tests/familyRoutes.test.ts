import test from 'node:test';
import assert from 'node:assert/strict';
import { startTestServer, validFamily } from './helpers';

const runDatabaseTests = process.env.RUN_SUPABASE_TESTS === 'true';

// Testes abaixo batem no Supabase real; ficam opt-in para nao quebrar CI/local sem credenciais.
function integrationTest(name: string, fn: () => Promise<void>) {
  test(name, { skip: runDatabaseTests ? false : 'Defina RUN_SUPABASE_TESTS=true para executar testes contra o Supabase real' }, fn);
}

function uniqueValue(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function uniqueCpf() {
  const digits = `${Date.now()}${Math.floor(Math.random() * 1000)}`.replace(/\D/g, '').slice(-11).padStart(11, '0');
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

function validUniqueFamily(overrides: Record<string, any> = {}) {
  return validFamily({
    ...overrides,
    responsavel: {
      cpf: uniqueCpf(),
      ...(overrides.responsavel || {})
    }
  });
}

async function postFamily(server: { baseUrl: string }, overrides: Record<string, any> = {}) {
  // Cria uma familia real para reaproveitar em cenarios de consulta e alteracao.
  const response = await fetch(`${server.baseUrl}/familias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(validUniqueFamily(overrides))
  });

  return response.json();
}

integrationTest('POST /familias cria familia e aplica prioridade maxima para acamado', async () => {
  const server = await startTestServer();

  const response = await fetch(`${server.baseUrl}/familias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(validUniqueFamily())
  });
  const body = await response.json();

  assert.equal(response.status, 201);
  assert.equal(body.familia.prioridadeEvacuacao, 'maxima');
  await server.close();
});

integrationTest('POST /familias/sincronizar sincroniza cadastros offline', async () => {
  const server = await startTestServer();

  const response = await fetch(`${server.baseUrl}/familias/sincronizar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cadastros: [validUniqueFamily()] })
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.resultado.totalSucesso, 1);
  assert.equal(body.resultado.totalFalhas, 0);
  await server.close();
});

integrationTest('POST /familias/sincronizar retorna falhas por registro invalido', async () => {
  const server = await startTestServer();

  const response = await fetch(`${server.baseUrl}/familias/sincronizar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cadastros: [validUniqueFamily(), { idProfissional: 1 }] })
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.resultado.totalSucesso, 1);
  assert.equal(body.resultado.totalFalhas, 1);
  await server.close();
});

integrationTest('GET /familias/mapa retorna pontos georreferenciados', async () => {
  const server = await startTestServer();
  const bairro = uniqueValue('Mapa');

  await postFamily(server, {
    endereco: { bairro },
    avaliacaoRisco: { areaRisco: uniqueValue('SetorMapa') }
  });
  const response = await fetch(`${server.baseUrl}/familias/mapa?bairro=${encodeURIComponent(bairro)}`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.totalPontos, 1);
  assert.equal(body.pontos[0].totalMoradores, 2);
  await server.close();
});

integrationTest('GET /familias e GET /familias/busca retornam somente cadastros ativos por padrao', async () => {
  const server = await startTestServer();
  const bairro = uniqueValue('Ativos');

  const active = await postFamily(server, { endereco: { bairro } });
  const inactive = await postFamily(server, { endereco: { bairro } });

  await fetch(`${server.baseUrl}/familias/${inactive.familia.id}/inativar`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idProfissional: 1 })
  });

  const listResponse = await fetch(`${server.baseUrl}/familias?bairro=${encodeURIComponent(bairro)}`);
  const listBody = await listResponse.json();
  const searchResponse = await fetch(`${server.baseUrl}/familias/busca?nome=Maria&bairro=${encodeURIComponent(bairro)}`);
  const searchBody = await searchResponse.json();

  assert.equal(listResponse.status, 200);
  assert.equal(listBody.total, 1);
  assert.equal(listBody.registros[0].id, active.familia.id);
  assert.equal(searchResponse.status, 200);
  assert.equal(searchBody.total, 1);
  await server.close();
});

integrationTest('GET /familias/busca combina filtros de setor, vulnerabilidade e prioridade', async () => {
  const server = await startTestServer();
  const setorPrincipal = uniqueValue('SetorBusca');
  const setorSecundario = uniqueValue('SetorBuscaOutro');

  await postFamily(server, {
    avaliacaoRisco: { areaRisco: setorPrincipal }
  });
  await postFamily(server, {
    endereco: {
      rua: 'Rua B',
      numero: '200',
      bairro: uniqueValue('Centro'),
      coordenadas: { latitude: -23.8, longitude: -46.6 }
    },
    construcao: {
      numeroPavimentos: '1',
      tipoConstrucao: 'alvenaria',
      usoImovel: 'residencial',
      condicaoOcupacao: 'proprio',
      grauRisco: 'R1'
    },
    avaliacaoRisco: { areaRisco: setorSecundario },
    moradores: [{
      nomeCompleto: 'Joao Souza',
      dataNascimento: '1990-01-01',
      sexo: 'masculino',
      parentesco: 'nao_parente',
      vulnerabilidade: { tipoMobilidade: 'normal' }
    }]
  });

  const response = await fetch(`${server.baseUrl}/familias/busca?setor_risco=${encodeURIComponent(setorPrincipal)}&vulnerabilidade=acamado&prioridade=maxima`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.total, 1);
  assert.equal(body.registros[0].moradia.areaRisco, setorPrincipal);
  await server.close();
});

integrationTest('POST /familias/:id/saude valida gestante e lactante com periodo obrigatorio', async () => {
  const server = await startTestServer();
  const created = await postFamily(server);

  const response = await fetch(`${server.baseUrl}/familias/${created.familia.id}/saude`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ moradorId: created.familia.moradores[0].id, gestante: true, lactante: true })
  });
  const body = await response.json();

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.some((item: string) => item.includes('periodoGestacional')));
  assert.ok(body.detalhes.some((item: string) => item.includes('periodoAmamentacao')));
  await server.close();
});

integrationTest('POST /familias/:id/saude registra vulnerabilidade e recalcula prioridade maxima', async () => {
  const server = await startTestServer();
  const created = await postFamily(server, {
    construcao: {
      numeroPavimentos: '1',
      tipoConstrucao: 'alvenaria',
      usoImovel: 'residencial',
      condicaoOcupacao: 'proprio',
      grauRisco: 'R1'
    },
    moradores: [{
      nomeCompleto: 'Joao Silva',
      dataNascimento: '2015-08-20',
      sexo: 'masculino',
      parentesco: 'filho',
      vulnerabilidade: { tipoMobilidade: 'normal' }
    }]
  });

  const response = await fetch(`${server.baseUrl}/familias/${created.familia.id}/saude`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      moradorId: created.familia.moradores[1].id,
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

integrationTest('PUT /familias/:id atualiza cadastro e gera historico', async () => {
  const server = await startTestServer();
  const created = await postFamily(server);

  const response = await fetch(`${server.baseUrl}/familias/${created.familia.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idProfissional: 1, responsavel: { nomeCompleto: 'Maria Silva Atualizada' } })
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.familia.responsavel.nomeCompleto, 'Maria Silva Atualizada');
  assert.ok(body.historicoAlteracao.length >= 1);
  await server.close();
});

integrationTest('PUT /familias/:id/inativar inativa e impede edicao posterior', async () => {
  const server = await startTestServer();
  const created = await postFamily(server);

  const inactiveResponse = await fetch(`${server.baseUrl}/familias/${created.familia.id}/inativar`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idProfissional: 1 })
  });
  const inactiveBody = await inactiveResponse.json();

  const updateResponse = await fetch(`${server.baseUrl}/familias/${created.familia.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ responsavel: { nomeCompleto: 'Tentativa de Edicao' } })
  });

  assert.equal(inactiveResponse.status, 200);
  assert.equal(inactiveBody.familia.moradia.status, 'inativo');
  assert.equal(updateResponse.status, 403);
  await server.close();
});

test('GET /usuarios/permissoes retorna permissoes por perfil', async () => {
  const server = await startTestServer();

  const response = await fetch(`${server.baseUrl}/usuarios/permissoes?perfil=gestor`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.perfil, 'gestor');
  assert.ok(body.permissoes.includes('usuarios:permissoes'));
  assert.ok(body.permissoes.includes('relatorios:exportar'));
  await server.close();
});

integrationTest('GET /relatorios/exportar retorna CSV para gestor', async () => {
  const server = await startTestServer();
  const bairro = uniqueValue('Relatorio');
  const responsavel = uniqueValue('Maria Relatorio');
  await postFamily(server, {
    endereco: { bairro },
    responsavel: { nomeCompleto: responsavel }
  });

  const response = await fetch(`${server.baseUrl}/relatorios/exportar?perfil=gestor&bairro=${encodeURIComponent(bairro)}`);
  const csv = await response.text();

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type')?.includes('text/csv'), true);
  assert.ok(csv.includes('id,responsavel,bairro,area_risco,grau_risco,prioridade,total_moradores,status'));
  assert.ok(csv.includes(responsavel));
  await server.close();
});

test('GET /relatorios/exportar bloqueia perfil sem permissao', async () => {
  const server = await startTestServer();

  const response = await fetch(`${server.baseUrl}/relatorios/exportar?perfil=agente`);
  const body = await response.json();

  assert.equal(response.status, 403);
  assert.equal(body.erro, 'Perfil sem permissao para exportar relatorios');
  await server.close();
});
