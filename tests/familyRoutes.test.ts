import test from 'node:test';
import assert from 'node:assert/strict';
import { startTestServer, validFamily } from './helpers';

const runDatabaseTests = process.env.RUN_SUPABASE_TESTS === 'true';

// Testes abaixo batem no Supabase real; ficam opt-in para nao quebrar CI/local sem credenciais.
function integrationTest(name: string, fn: () => Promise<void>) {
  test(name, { skip: runDatabaseTests ? false : 'Defina RUN_SUPABASE_TESTS=true para executar testes contra o Supabase real' }, fn);
}

async function postFamily(server: { baseUrl: string }, overrides: Record<string, any> = {}) {
  // Cria uma familia real para reaproveitar em cenarios de consulta e alteracao.
  const response = await fetch(`${server.baseUrl}/familias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(validFamily(overrides))
  });

  return response.json();
}

async function syncFamilies(server: { baseUrl: string }, cadastros: Record<string, any>[]) {
  const response = await fetch(`${server.baseUrl}/familias/sincronizar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cadastros })
  });
  const body = await response.json();

  return { response, body };
}

async function syncOperations(server: { baseUrl: string }, operacoes: Record<string, any>[]) {
  const response = await fetch(`${server.baseUrl}/familias/sincronizar-operacoes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-profissional-id': '1' },
    body: JSON.stringify({ operacoes })
  });
  const body = await response.json();

  return { response, body };
}

function uniqueOfflineId(suffix: string) {
  const runId = process.env.SUPABASE_TEST_RUN_ID || 'manual';
  return `itest-${runId}-${Date.now()}-${Math.random().toString(36).slice(2)}-${suffix}`;
}

integrationTest('POST /familias cria familia e aplica prioridade maxima para acamado', async () => {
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

integrationTest('[POST /familias/sincronizar][RF002/sincronizacao offline] aceita lote com um cadastro valido', async () => {
  const server = await startTestServer();

  const { response, body } = await syncFamilies(server, [validFamily()]);
  const [resultado] = body.resultado.resultados;

  assert.equal(response.status, 200);
  assert.equal(body.mensagem, 'Sincronizacao finalizada');
  assert.equal(body.resultado.totalRecebidos, 1);
  assert.equal(body.resultado.totalSucesso, 1);
  assert.equal(body.resultado.totalFalhas, 0);
  assert.equal(body.resultado.resultados.length, 1);
  assert.equal(resultado.indice, 0);
  assert.equal(resultado.sucesso, true);
  assert.equal(resultado.status, 'sincronizado');
  assert.equal(resultado.reutilizado, false);
  assert.ok(resultado.idMoradia);
  assert.equal(resultado.prioridadeEvacuacao, 'maxima');
  assert.deepEqual(resultado.erros, []);
  await server.close();
});

integrationTest('[POST /familias/sincronizar][RF002/sincronizacao offline] aceita lote com sucesso parcial', async () => {
  const server = await startTestServer();
  const invalidOfflineId = uniqueOfflineId('invalido');

  const { response, body } = await syncFamilies(server, [{ idProfissional: 1, offlineId: invalidOfflineId }, validFamily()]);
  const success = body.resultado.resultados.find((item: Record<string, any>) => item.sucesso === true);
  const failure = body.resultado.resultados.find((item: Record<string, any>) => item.sucesso === false);

  assert.equal(response.status, 200);
  assert.equal(body.mensagem, 'Sincronizacao finalizada com falhas parciais');
  assert.equal(body.resultado.totalRecebidos, 2);
  assert.equal(body.resultado.totalSucesso, 1);
  assert.equal(body.resultado.totalFalhas, 1);
  assert.equal(body.resultado.resultados.length, 2);
  assert.equal(success.indice, 1);
  assert.equal(success.status, 'sincronizado');
  assert.ok(success.idMoradia);
  assert.deepEqual(success.erros, []);
  assert.equal(failure.indice, 0);
  assert.equal(failure.offlineId, invalidOfflineId);
  assert.equal(failure.status, 'erro');
  assert.ok(failure.erros.includes('moradia e obrigatoria (RN01)'));
  await server.close();
});

integrationTest('[POST /familias/sincronizar][RF002/sincronizacao offline] preserva offlineId no resultado individual', async () => {
  const server = await startTestServer();
  const offlineId = uniqueOfflineId('preserva');

  const { response, body } = await syncFamilies(server, [validFamily({ offlineId })]);
  const [resultado] = body.resultado.resultados;

  assert.equal(response.status, 200);
  assert.equal(body.resultado.totalSucesso, 1);
  assert.equal(resultado.sucesso, true);
  assert.equal(resultado.status, 'sincronizado');
  assert.equal(resultado.offlineId, offlineId);
  assert.deepEqual(resultado.erros, []);
  await server.close();
});

integrationTest('[POST /familias/sincronizar][RF002/sincronizacao offline] reutiliza cadastro com offlineId repetido sem duplicar', async () => {
  const server = await startTestServer();
  const offlineId = uniqueOfflineId('reenvio');

  const first = await syncFamilies(server, [validFamily({ offlineId })]);
  const second = await syncFamilies(server, [validFamily({ offlineId })]);
  const firstResult = first.body.resultado.resultados[0];
  const secondResult = second.body.resultado.resultados[0];

  assert.equal(first.response.status, 200);
  assert.equal(second.response.status, 200);
  assert.equal(firstResult.sucesso, true);
  assert.equal(secondResult.sucesso, true);
  assert.equal(firstResult.status, 'sincronizado');
  assert.equal(secondResult.status, 'reutilizado');
  assert.equal(secondResult.offlineId, offlineId);
  assert.equal(secondResult.reutilizado, true);
  assert.equal(secondResult.idMoradia, firstResult.idMoradia);
  assert.deepEqual(secondResult.erros, []);
  await server.close();
});

integrationTest('GET /familias/mapa retorna pontos georreferenciados', async () => {
  const server = await startTestServer();
  const bairro = `Bairro ${uniqueOfflineId('mapa')}`;

  const created = await postFamily(server, {
    endereco: {
      rua: 'Rua A',
      numero: '100',
      bairro,
      coordenadas: { latitude: -23.7, longitude: -46.5 }
    }
  });
  const response = await fetch(`${server.baseUrl}/familias/mapa?bairro=${encodeURIComponent(bairro)}`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.totalPontos, 1);
  assert.equal(body.pontos[0].idMoradia, created.familia.id);
  assert.equal(body.pontos[0].totalMoradores, 2);
  await server.close();
});

integrationTest('GET /familias e GET /familias/busca retornam somente cadastros ativos por padrao', async () => {
  const server = await startTestServer();
  const nomeBusca = `Maria ${uniqueOfflineId('busca-ativos')}`;

  const active = await postFamily(server, {
    responsavel: {
      nomeCompleto: nomeBusca,
      dataNascimento: '1980-05-10',
      sexo: 'feminino',
      telefone: '11999999999',
      vulnerabilidade: { tipoMobilidade: 'normal' }
    }
  });
  const inactive = await postFamily(server, {
    responsavel: {
      nomeCompleto: `${nomeBusca} Inativa`,
      dataNascimento: '1980-05-10',
      sexo: 'feminino',
      telefone: '11999999999',
      vulnerabilidade: { tipoMobilidade: 'normal' }
    }
  });

  await fetch(`${server.baseUrl}/familias/${inactive.familia.id}/inativar`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idProfissional: 1 })
  });

  const listResponse = await fetch(`${server.baseUrl}/familias`);
  const listBody = await listResponse.json();
  const searchResponse = await fetch(`${server.baseUrl}/familias/busca?nome=${encodeURIComponent(nomeBusca)}`);
  const searchBody = await searchResponse.json();

  assert.equal(listResponse.status, 200);
  assert.ok(listBody.registros.some((item: Record<string, any>) => item.id === active.familia.id));
  assert.equal(listBody.registros.some((item: Record<string, any>) => item.id === inactive.familia.id), false);
  assert.equal(searchResponse.status, 200);
  assert.equal(searchBody.total, 1);
  assert.equal(searchBody.registros[0].id, active.familia.id);
  await server.close();
});

integrationTest('GET /familias/busca combina filtros de setor, vulnerabilidade e prioridade', async () => {
  const server = await startTestServer();
  const setor = `Setor ${uniqueOfflineId('filtros')}`;

  const expected = await postFamily(server, {
    avaliacaoRisco: { areaRisco: setor, observacoes: 'Encosta monitorada' }
  });
  await postFamily(server, {
    endereco: {
      rua: 'Rua B',
      numero: '200',
      bairro: 'Centro',
      coordenadas: { latitude: -23.8, longitude: -46.6 }
    },
    construcao: {
      numeroPavimentos: '1',
      tipoConstrucao: 'alvenaria',
      usoImovel: 'residencial',
      condicaoOcupacao: 'proprio',
      grauRisco: 'R1'
    },
    avaliacaoRisco: { areaRisco: 'Setor 2' },
    moradores: [{
      nomeCompleto: 'Joao Souza',
      dataNascimento: '1990-01-01',
      sexo: 'masculino',
      parentesco: 'nao_parente',
      vulnerabilidade: { tipoMobilidade: 'normal' }
    }]
  });

  const response = await fetch(`${server.baseUrl}/familias/busca?setor_risco=${encodeURIComponent(setor)}&vulnerabilidade=acamado&prioridade=maxima`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.total, 1);
  assert.equal(body.registros[0].id, expected.familia.id);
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

integrationTest('[PUT /familias/:id][offline conflitos] aceita edicao com baseVersion igual a versao atual', async () => {
  const server = await startTestServer();
  const created = await postFamily(server);

  const response = await fetch(`${server.baseUrl}/familias/${created.familia.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      idProfissional: 1,
      baseVersion: created.familia.versao,
      clientMutationId: uniqueOfflineId('mutacao-edicao'),
      responsavel: { nomeCompleto: 'Maria Com Versao' }
    })
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.familia.responsavel.nomeCompleto, 'Maria Com Versao');
  assert.equal(body.familia.ultimaMutacaoCliente.includes('mutacao-edicao'), true);
  await server.close();
});

integrationTest('[PUT /familias/:id/residencia][offline conflitos] incrementa versao mesmo sem clientMutationId', async () => {
  const server = await startTestServer();
  const created = await postFamily(server);
  const baseVersion = created.familia.versao;

  const response = await fetch(`${server.baseUrl}/familias/${created.familia.id}/residencia`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      idProfissional: 1,
      endereco: { rua: 'Rua Sem Mutacao Cliente' },
      motivoAlteracao: 'Correcao online sem mutacao offline'
    })
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.familia.endereco.rua, 'Rua Sem Mutacao Cliente');
  assert.ok(body.familia.versao > baseVersion);
  assert.ok(body.familia.dataAtualizacao);
  await server.close();
});

integrationTest('[PUT /familias/:id][offline conflitos] retorna 409 quando baseVersion esta defasada', async () => {
  const server = await startTestServer();
  const created = await postFamily(server);
  const baseVersion = created.familia.versao;

  await fetch(`${server.baseUrl}/familias/${created.familia.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      idProfissional: 1,
      baseVersion,
      clientMutationId: uniqueOfflineId('mutacao-primeira'),
      responsavel: { nomeCompleto: 'Maria Primeira Edicao' }
    })
  });

  const response = await fetch(`${server.baseUrl}/familias/${created.familia.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      idProfissional: 1,
      baseVersion,
      clientMutationId: uniqueOfflineId('mutacao-conflito'),
      responsavel: { nomeCompleto: 'Maria Edicao Defasada' }
    })
  });
  const body = await response.json();

  assert.equal(response.status, 409);
  assert.equal(body.erro, 'Conflito de versao: cadastro foi alterado no servidor');
  assert.equal(body.detalhes.codigo, 'CONFLITO_VERSAO');
  assert.equal(body.detalhes.versaoCliente, baseVersion);
  assert.ok(body.detalhes.versaoServidor > baseVersion);
  await server.close();
});

integrationTest('[POST /familias/sincronizar-operacoes][RF002/sincronizacao offline] sincroniza operacao atualizar_residencia', async () => {
  const server = await startTestServer();
  const created = await postFamily(server);
  const clientMutationId = uniqueOfflineId('op-residencia');

  const { response, body } = await syncOperations(server, [{
    clientMutationId,
    tipo: 'atualizar_residencia',
    idMoradia: created.familia.id,
    baseVersion: created.familia.versao,
    payload: {
      endereco: { rua: 'Rua Operacao Offline' },
      motivoAlteracao: 'Correcao feita em campo'
    }
  }]);
  const [resultado] = body.resultado.resultados;

  assert.equal(response.status, 200);
  assert.equal(body.mensagem, 'Sincronizacao de operacoes finalizada');
  assert.equal(body.resultado.totalRecebidos, 1);
  assert.equal(body.resultado.totalSucesso, 1);
  assert.equal(body.resultado.totalFalhas, 0);
  assert.equal(body.resultado.totalConflitos, 0);
  assert.equal(resultado.indice, 0);
  assert.equal(resultado.clientMutationId, clientMutationId);
  assert.equal(resultado.sucesso, true);
  assert.equal(resultado.status, 'sincronizado');
  assert.equal(resultado.tipo, 'atualizar_residencia');
  assert.equal(resultado.idMoradia, created.familia.id);
  assert.ok(resultado.versaoServidor >= created.familia.versao);
  assert.deepEqual(resultado.erros, []);
  await server.close();
});

integrationTest('[POST /familias/sincronizar-operacoes][RF002/sincronizacao offline] retorna conflito quando baseVersion esta defasada', async () => {
  const server = await startTestServer();
  const created = await postFamily(server);
  const baseVersion = created.familia.versao;

  await syncOperations(server, [{
    clientMutationId: uniqueOfflineId('op-primeira'),
    tipo: 'atualizar_residencia',
    idMoradia: created.familia.id,
    baseVersion,
    payload: {
      endereco: { rua: 'Rua Primeira Operacao' },
      motivoAlteracao: 'Primeira operacao offline'
    }
  }]);
  const conflictMutationId = uniqueOfflineId('op-conflito');

  const { response, body } = await syncOperations(server, [{
    clientMutationId: conflictMutationId,
    tipo: 'atualizar_residencia',
    idMoradia: created.familia.id,
    baseVersion,
    payload: {
      endereco: { rua: 'Rua Operacao Defasada' },
      motivoAlteracao: 'Operacao offline defasada'
    }
  }]);
  const [resultado] = body.resultado.resultados;

  assert.equal(response.status, 200);
  assert.equal(body.resultado.totalRecebidos, 1);
  assert.equal(body.resultado.totalSucesso, 0);
  assert.equal(body.resultado.totalFalhas, 1);
  assert.equal(body.resultado.totalConflitos, 1);
  assert.equal(resultado.indice, 0);
  assert.equal(resultado.clientMutationId, conflictMutationId);
  assert.equal(resultado.sucesso, false);
  assert.equal(resultado.status, 'conflito');
  assert.equal(resultado.tipo, 'atualizar_residencia');
  assert.equal(resultado.idMoradia, created.familia.id);
  assert.ok(resultado.versaoServidor > baseVersion);
  assert.ok(resultado.erros.includes('Conflito de versao: cadastro foi alterado no servidor'));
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
  const nomeRelatorio = `Maria ${uniqueOfflineId('relatorio')}`;
  await postFamily(server, {
    responsavel: {
      nomeCompleto: nomeRelatorio,
      dataNascimento: '1980-05-10',
      sexo: 'feminino',
      telefone: '11999999999',
      vulnerabilidade: { tipoMobilidade: 'normal' }
    }
  });

  const response = await fetch(`${server.baseUrl}/relatorios/exportar?perfil=gestor`);
  const csv = await response.text();

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type')?.includes('text/csv'), true);
  assert.equal(response.headers.get('content-disposition'), 'attachment; filename="relatorio-familias-2026.csv"');
  assert.ok(csv.includes('"ID";"Responsável";"Bairro";"Área de Risco";"Grau de Risco";"Prioridade";"Total de Moradores";"Status"'));
  assert.ok(csv.includes(nomeRelatorio));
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
