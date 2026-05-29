import test from 'node:test';
import assert from 'node:assert/strict';
import { requestJson, startTestServer, validFamily } from './helpers';

// Testes HTTP que param em validacao/permissao e nao dependem do Supabase.
test('[GET /health][infra] retorna status e configuracao do banco', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/health');

  assert.equal(response.status, 200);
  assert.equal(body.status, 'ok');
  assert.equal(body.service, 'GeoRisco WebAPI');
  assert.equal(body.database.provider, 'supabase');
  await server.close();
});

test('[GET /health][infra] informa se Supabase esta configurado', async () => {
  const server = await startTestServer();
  const { body } = await requestJson(server, '/health');

  assert.equal(typeof body.database.configured, 'boolean');
  await server.close();
});

test('[GET /health][infra] informa configuracao do pooler', async () => {
  const server = await startTestServer();
  const { body } = await requestJson(server, '/health');

  assert.equal(typeof body.database.poolerConfigured, 'boolean');
  assert.ok(['transaction', 'session', 'unknown'].includes(body.database.poolerMode));
  await server.close();
});

test('[GET /teste-supabase][view] entrega tela simples de teste do Supabase', async () => {
  const server = await startTestServer();
  const response = await fetch(`${server.baseUrl}/teste-supabase`);
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.ok(response.headers.get('content-type')?.includes('text/html'));
  assert.ok(body.includes('GeoRisco - teste de insercao no Supabase'));
  assert.ok(body.includes('/familias'));
  await server.close();
});

test('[GET /docs][view] entrega documentacao navegavel da WebAPI', async () => {
  const server = await startTestServer();
  const response = await fetch(`${server.baseUrl}/docs`);
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.ok(response.headers.get('content-type')?.includes('text/html'));
  assert.ok(body.includes('GeoRisco - Documentacao da WebAPI'));
  assert.ok(body.includes('/familias/sincronizar'));
  assert.ok(body.includes('RF002'));
  assert.ok(body.includes('Status codes possiveis'));
  await server.close();
});

test('[POST /familias][RF001/RN01] retorna 400 para body vazio sem acionar banco', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias', { method: 'POST', body: JSON.stringify({}) });

  assert.equal(response.status, 400);
  assert.equal(body.erro, 'Dados invalidos para cadastro de familia');
  assert.ok(body.detalhes.includes('moradia e obrigatoria (RN01)'));
  await server.close();
});

test('[POST /familias][RF001] retorna 400 quando endereco esta incompleto', async () => {
  const server = await startTestServer();
  const payload = validFamily({ endereco: { rua: '', numero: '', bairro: '' } });
  const { response, body } = await requestJson(server, '/familias', { method: 'POST', body: JSON.stringify(payload) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('endereco.rua e obrigatorio'));
  await server.close();
});

test('[POST /familias][RF016/RN07] retorna 400 para grau de risco invalido', async () => {
  const server = await startTestServer();
  const payload = validFamily({ construcao: { grauRisco: 'R5' } });
  const { response, body } = await requestJson(server, '/familias', { method: 'POST', body: JSON.stringify(payload) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.some((item: string) => item.includes('RN07')));
  await server.close();
});

test('[POST /familias][RN14] retorna 400 para localizacao manual sem justificativa', async () => {
  const server = await startTestServer();
  const payload = validFamily({ endereco: { localizacaoManual: true } });
  const { response, body } = await requestJson(server, '/familias', { method: 'POST', body: JSON.stringify(payload) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.some((item: string) => item.includes('RN14')));
  await server.close();
});

test('[POST /familias/sincronizar][RF002/RN03] retorna 400 quando cadastros nao e array', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/sincronizar', { method: 'POST', body: JSON.stringify({ cadastros: 'offline' }) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('cadastros deve ser um array'));
  await server.close();
});

test('[POST /familias/sincronizar][RF002/RN03] retorna 400 para lote vazio', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/sincronizar', { method: 'POST', body: JSON.stringify({ cadastros: [] }) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('cadastros deve conter pelo menos um item'));
  await server.close();
});

test('[POST /familias/prioridade][RF005/RN06] calcula prioridade maxima para acamado', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/prioridade', {
    method: 'POST',
    body: JSON.stringify({ grauRisco: 'R1', moradores: [{ tipoMobilidade: 'acamado' }] })
  });

  assert.equal(response.status, 200);
  assert.equal(body.prioridadeEvacuacao, 'maxima');
  assert.ok(body.pontuacaoPrioridade >= 100);
  await server.close();
});

test('[POST /familias/prioridade][RF005/RN07] calcula prioridade alta para R4', async () => {
  const server = await startTestServer();
  const { body } = await requestJson(server, '/familias/prioridade', {
    method: 'POST',
    body: JSON.stringify({ grau_risco: 'R4', membros: [{ tipoMobilidade: 'normal' }] })
  });

  assert.equal(body.prioridadeEvacuacao, 'alta');
  await server.close();
});

test('[POST /familias/prioridade][RF005/RN07] calcula prioridade media para R3', async () => {
  const server = await startTestServer();
  const { body } = await requestJson(server, '/familias/prioridade', {
    method: 'POST',
    body: JSON.stringify({ construcao: { grauRisco: 'R3' }, membros: [{ vulnerabilidade: { tipoMobilidade: 'normal' } }] })
  });

  assert.equal(body.prioridadeEvacuacao, 'media');
  await server.close();
});

test('[POST /familias/:id/saude][RF004/RF009] retorna 400 sem pessoaId', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/saude', { method: 'POST', body: JSON.stringify({ tipoMobilidade: 'normal' }) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('pessoaId e obrigatorio'));
  await server.close();
});

test('[POST /familias/:id/saude][RN11] retorna 400 para gestante sem periodo', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/saude', { method: 'POST', body: JSON.stringify({ pessoaId: '1', gestante: true }) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.some((item: string) => item.includes('periodoGestacional')));
  await server.close();
});

test('[POST /familias/:id/fotos][RF013] retorna 400 para foto sem url', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/fotos', { method: 'POST', body: JSON.stringify({ tipo: 'fachada' }) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('url da foto e obrigatoria'));
  await server.close();
});

test('[POST /familias/:id/fotos][RF013] retorna 400 para tipo invalido', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/fotos', { method: 'POST', body: JSON.stringify({ tipo: 'drone', url: 'x' }) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('tipo de foto invalido'));
  await server.close();
});

test('[POST /familias/:id/animais][RF018/RN16] retorna 400 quando body nao e array nem contem animais', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/animais', { method: 'POST', body: JSON.stringify({ especie: 'cao' }) });

  assert.equal(response.status, 400);
  assert.equal(body.erro, 'animais deve ser um array');
  await server.close();
});

test('[PUT /familias/:id/responsavel][RF014/RN10] bloqueia analista antes do banco', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/responsavel', {
    method: 'PUT',
    headers: { 'x-user-profile': 'analista' },
    body: JSON.stringify({ nomeCompleto: 'Nova Pessoa' })
  });

  assert.equal(response.status, 403);
  assert.equal(body.erro, 'Perfil sem permissao para editar cadastros');
  await server.close();
});

test('[PUT /familias/:id/residencia][RF015/RF016/RN10] bloqueia analista antes do banco', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/residencia', {
    method: 'PUT',
    headers: { 'x-user-profile': 'analista' },
    body: JSON.stringify({ endereco: { bairro: 'Novo Bairro' } })
  });

  assert.equal(response.status, 403);
  assert.equal(body.erro, 'Perfil sem permissao para editar cadastros');
  await server.close();
});

test('[PUT /familias/:id][RF017/RN10] bloqueia analista antes do banco', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1', {
    method: 'PUT',
    headers: { 'x-user-profile': 'analista' },
    body: JSON.stringify({ responsavel: { nomeCompleto: 'Nova Pessoa' } })
  });

  assert.equal(response.status, 403);
  assert.equal(body.erro, 'Perfil sem permissao para editar cadastros');
  await server.close();
});

test('[GET /familias/:id/historico][RF017/RN09] bloqueia analista antes do banco', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/historico', {
    headers: { 'x-user-profile': 'analista' }
  });

  assert.equal(response.status, 403);
  assert.equal(body.erro, 'Perfil sem permissao para editar cadastros');
  await server.close();
});

test('[POST /familias/:id/transferir-moradores][RF017/RN09] exige destino antes do banco', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/transferir-moradores', {
    method: 'POST',
    headers: { 'x-user-profile': 'agente_campo' },
    body: JSON.stringify({ idProfissional: 1 })
  });

  assert.equal(response.status, 400);
  assert.equal(body.erro, 'Informe idMoradiaDestino ou idChefeDestino para transferir moradores');
  await server.close();
});

test('[POST /familias/:id/transferir-moradores][RN10] bloqueia analista antes do banco', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/transferir-moradores', {
    method: 'POST',
    headers: { 'x-user-profile': 'analista' },
    body: JSON.stringify({ idMoradiaDestino: 2, idProfissional: 1 })
  });

  assert.equal(response.status, 403);
  assert.equal(body.erro, 'Perfil sem permissao para editar cadastros');
  await server.close();
});

test('[DELETE /familias/:id/fotos/:fotoId][RF013/RN10] bloqueia analista antes do banco', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/fotos/99', {
    method: 'DELETE',
    headers: { 'x-user-profile': 'analista' }
  });

  assert.equal(response.status, 403);
  assert.equal(body.erro, 'Perfil sem permissao para editar cadastros');
  await server.close();
});

test('[PUT /familias/:id/inativar][RF021/RN10] bloqueia perfil analista', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/inativar', {
    method: 'PUT',
    headers: { 'x-user-profile': 'analista' },
    body: JSON.stringify({ idProfissional: 1 })
  });

  assert.equal(response.status, 403);
  assert.equal(body.erro, 'Perfil sem permissao para inativar cadastros');
  await server.close();
});

test('[GET /usuarios/permissoes][RF008/RN10] retorna agente_campo como padrao', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/usuarios/permissoes');

  assert.equal(response.status, 200);
  assert.equal(body.perfil, 'agente_campo');
  assert.ok(body.permissoes.includes('familias:criar'));
  await server.close();
});

test('[GET /usuarios/permissoes][RF008/RN10] aceita perfil por header', async () => {
  const server = await startTestServer();
  const { body } = await requestJson(server, '/usuarios/permissoes', { headers: { 'x-user-profile': 'analista' } });

  assert.equal(body.perfil, 'analista');
  assert.ok(body.permissoes.includes('relatorios:exportar'));
  await server.close();
});

test('[GET /relatorios/exportar][RF019/RN10] bloqueia agente de campo', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/relatorios/exportar?perfil=agente_campo');

  assert.equal(response.status, 403);
  assert.equal(body.erro, 'Perfil sem permissao para exportar relatorios');
  await server.close();
});

test('[GET rota inexistente] retorna 404 estruturado', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/nao-existe');

  assert.equal(response.status, 404);
  assert.equal(body.erro, 'Rota nao encontrada');
  assert.equal(body.rota, '/nao-existe');
  await server.close();
});
