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

test('[GET /][view] nao liga pagina tecnica na raiz', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/');

  assert.equal(response.status, 404);
  assert.equal(body.erro, 'Rota nao encontrada');
  assert.equal(body.rota, '/');
  await server.close();
});

test('[GET /teste-supabase][view] entrega pagina tecnica de teste', async () => {
  const server = await startTestServer();
  const response = await fetch(`${server.baseUrl}/teste-supabase`);
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.ok(response.headers.get('content-type')?.includes('text/html'));
  assert.ok(body.includes('GeoRisco - Teste Supabase'));
  assert.ok(body.includes('Salvar edicao'));
  await server.close();
});

test('[GET /docs][view] entrega Swagger UI da WebAPI', async () => {
  const server = await startTestServer();
  const response = await fetch(`${server.baseUrl}/docs`);
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.ok(response.headers.get('content-type')?.includes('text/html'));
  assert.ok(body.includes('GeoRisco - Swagger'));
  assert.ok(body.includes('SwaggerUIBundle'));
  assert.ok(body.includes('/docs/swagger.json'));
  await server.close();
});

test('[GET /docs/swagger.json][view] entrega contrato OpenAPI das rotas', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/docs/swagger.json');

  assert.equal(response.status, 200);
  assert.equal(body.openapi, '3.0.3');
  assert.equal(body.paths['/familias/sincronizar'].post.summary, 'Sincronizar cadastros offline');
  assert.equal(body.paths['/familias/sincronizar-operacoes'].post.summary, 'Sincronizar fila de operacoes offline');
  assert.ok(body.paths['/familias/{id}/saude'].post.responses['201']);
  assert.ok(body.paths['/familias'].get.responses['400']);
  assert.ok(body.paths['/familias/desatualizadas'].get.responses['400']);
  assert.ok(body.paths['/relatorios/exportar'].get.responses['400']);
  assert.ok(body.paths['/imoveis/{id}/sinais-risco'].post.responses['400']);
  const syncResultSchema = body.components.schemas.SyncResponse.properties.resultado.properties.resultados.items;
  assert.deepEqual(syncResultSchema.properties.status.enum, ['sincronizado', 'reutilizado', 'erro']);
  assert.equal(syncResultSchema.properties.offlineId.type, 'string');
  assert.equal(syncResultSchema.properties.erros.type, 'array');
  const syncOperationsResultSchema = body.components.schemas.SyncOperationsResponse.properties.resultado.properties.resultados.items;
  assert.deepEqual(syncOperationsResultSchema.properties.status.enum, ['sincronizado', 'conflito', 'erro', 'revisao_manual', 'nao_suportado']);
  assert.equal(body.components.schemas.SyncOperationsRequest.properties.operacoes.minItems, 1);
  assert.equal(syncOperationsResultSchema.properties.clientMutationId.type, 'string');
  assert.equal(body.components.schemas.SyncOperationsResponse.properties.resultado.properties.totalConflitos.type, 'integer');
  assert.ok(body.components.schemas.CreateFamilyRequest);
  assert.ok(body.components.schemas.UpdateFamilyRequest.properties.endereco.$ref.endsWith('/AddressPatch'));
  assert.ok(body.components.schemas.CreateFamilyRequest.properties.moradores);
  assert.ok(body.components.schemas.CreateFamilyRequest.properties.id_profissional);
  assert.equal(body.components.schemas.UpdateFamilyRequest.properties.baseVersion.minimum, 1);
  assert.equal(body.components.schemas.UpdateFamilyRequest.properties.clientMutationId.type, 'string');
  assert.equal(body.components.schemas.ResponsiblePatch.properties.base_version.minimum, 1);
  assert.ok(body.components.schemas.HealthRequest.allOf[1].properties.moradorId);
  assert.ok(body.components.schemas.UpdateFamilyRequest.properties.avaliacao_risco);
  assert.ok(body.components.schemas.Animal.properties.especie.enum.includes('cao'));
  assert.equal(body.components.schemas.Animal.properties.quantidade.minimum, 1);
  assert.equal(body.components.schemas.FamilyAggregate.properties.versao.minimum, 1);
  assert.equal(body.components.schemas.FamilyAggregate.properties.dataAtualizacao.format, 'date-time');
  assert.equal(body.components.schemas.FamilyAggregate.properties.ultimaMutacaoCliente.type, 'string');
  assert.equal(body.components.parameters.FamilyId.schema.type, 'integer');
  assert.equal(body.components.parameters.FamilyId.schema.minimum, 1);
  assert.ok(body.paths['/familias/{id}'].put.responses['409']);
  assert.ok(body.paths['/familias/{id}/responsavel'].put.responses['409']);
  assert.ok(body.paths['/familias/{id}/residencia'].put.responses['409']);
  assert.ok(body.paths['/imoveis/{id}/sinais-risco'].post.responses['409']);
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

test('[POST /familias][RF013] retorna 400 quando fotos nao e array', async () => {
  const server = await startTestServer();
  const payload = validFamily({ fotos: { tipo: 'fachada', url: 'x' } });
  const { response, body } = await requestJson(server, '/familias', { method: 'POST', body: JSON.stringify(payload) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('fotos deve ser um array'));
  await server.close();
});

test('[POST /familias][RF018] retorna 400 quando animais nao e array', async () => {
  const server = await startTestServer();
  const payload = validFamily({ animais: { especie: 'cao' } });
  const { response, body } = await requestJson(server, '/familias', { method: 'POST', body: JSON.stringify(payload) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('animais deve ser um array'));
  await server.close();
});

test('[POST /familias/sincronizar][RF002/sincronizacao offline][RN03] retorna 400 quando body nao tem cadastros como array', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/sincronizar', { method: 'POST', body: JSON.stringify({}) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('cadastros deve ser um array'));
  await server.close();
});

test('[POST /familias/sincronizar][RF002/sincronizacao offline][RN03] retorna 400 para lote vazio', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/sincronizar', { method: 'POST', body: JSON.stringify({ cadastros: [] }) });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('cadastros deve conter pelo menos um item'));
  await server.close();
});

test('[POST /familias/sincronizar][RF002/sincronizacao offline] padroniza erro individual com offlineId sem acionar banco', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/sincronizar', {
    method: 'POST',
    body: JSON.stringify({ cadastros: [{ idProfissional: 1, offlineId: 'cadastro-local-invalido' }] })
  });
  const [resultado] = body.resultado.resultados;

  assert.equal(response.status, 200);
  assert.equal(body.resultado.totalRecebidos, 1);
  assert.equal(body.resultado.totalSucesso, 0);
  assert.equal(body.resultado.totalFalhas, 1);
  assert.equal(resultado.indice, 0);
  assert.equal(resultado.offlineId, 'cadastro-local-invalido');
  assert.equal(resultado.sucesso, false);
  assert.equal(resultado.status, 'erro');
  assert.ok(resultado.erros.includes('moradia e obrigatoria (RN01)'));
  await server.close();
});

test('[POST /familias/sincronizar-operacoes][RF002/sincronizacao offline] retorna 400 quando body nao tem operacoes como array', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/sincronizar-operacoes', { method: 'POST', body: JSON.stringify({}) });

  assert.equal(response.status, 400);
  assert.equal(body.erro, 'Dados invalidos para sincronizacao de operacoes');
  assert.ok(body.detalhes.includes('operacoes deve ser um array'));
  await server.close();
});

test('[POST /familias/sincronizar-operacoes][RF002/sincronizacao offline] retorna 400 quando operacoes nao e array', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/sincronizar-operacoes', {
    method: 'POST',
    body: JSON.stringify({ operacoes: 'op-001' })
  });

  assert.equal(response.status, 400);
  assert.equal(body.erro, 'Dados invalidos para sincronizacao de operacoes');
  assert.ok(body.detalhes.includes('operacoes deve ser um array'));
  await server.close();
});

test('[POST /familias/sincronizar-operacoes][RF002/sincronizacao offline] retorna 400 para lote vazio', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/sincronizar-operacoes', {
    method: 'POST',
    body: JSON.stringify({ operacoes: [] })
  });

  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('operacoes deve conter pelo menos um item'));
  await server.close();
});

test('[POST /familias/sincronizar-operacoes][RF002/sincronizacao offline] preserva clientMutationId em operacao critica para revisao manual', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/sincronizar-operacoes', {
    method: 'POST',
    body: JSON.stringify({
      operacoes: [{
        clientMutationId: 'op-critica-001',
        tipo: 'inativar_familia',
        idMoradia: '10',
        baseVersion: 3,
        payload: { motivoAlteracao: 'Solicitado em campo' }
      }]
    })
  });
  const [resultado] = body.resultado.resultados;

  assert.equal(response.status, 200);
  assert.equal(body.mensagem, 'Sincronizacao de operacoes finalizada');
  assert.equal(body.resultado.totalRecebidos, 1);
  assert.equal(body.resultado.totalSucesso, 0);
  assert.equal(body.resultado.totalFalhas, 1);
  assert.equal(body.resultado.totalConflitos, 0);
  assert.equal(resultado.indice, 0);
  assert.equal(resultado.clientMutationId, 'op-critica-001');
  assert.equal(resultado.tipo, 'inativar_familia');
  assert.equal(resultado.sucesso, false);
  assert.equal(resultado.status, 'revisao_manual');
  assert.ok(resultado.erros.includes('Operacao critica deve ser revisada antes de sincronizar'));
  await server.close();
});

test('[POST /familias/sincronizar-operacoes][RF002/sincronizacao offline] falha operacao desconhecida sem derrubar o lote', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/sincronizar-operacoes', {
    method: 'POST',
    body: JSON.stringify({
      operacoes: [
        {
          clientMutationId: 'op-desconhecida-001',
          tipo: 'operacao_inexistente',
          idMoradia: '10',
          baseVersion: 3,
          payload: { qualquerCampo: true }
        },
        {
          clientMutationId: 'op-critica-002',
          tipo: 'inativar_familia',
          idMoradia: '10',
          baseVersion: 3,
          payload: { motivoAlteracao: 'Solicitado em campo' }
        }
      ]
    })
  });
  const [desconhecida, critica] = body.resultado.resultados;

  assert.equal(response.status, 200);
  assert.equal(body.resultado.totalRecebidos, 2);
  assert.equal(body.resultado.totalSucesso, 0);
  assert.equal(body.resultado.totalFalhas, 2);
  assert.equal(body.resultado.totalConflitos, 0);
  assert.equal(desconhecida.indice, 0);
  assert.equal(desconhecida.clientMutationId, 'op-desconhecida-001');
  assert.equal(desconhecida.tipo, 'operacao_inexistente');
  assert.equal(desconhecida.sucesso, false);
  assert.equal(desconhecida.status, 'nao_suportado');
  assert.ok(desconhecida.erros.includes('Tipo de operacao nao suportado: operacao_inexistente'));
  assert.equal(critica.indice, 1);
  assert.equal(critica.clientMutationId, 'op-critica-002');
  assert.equal(critica.tipo, 'inativar_familia');
  assert.equal(critica.sucesso, false);
  assert.equal(critica.status, 'revisao_manual');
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

test('[POST /familias/:id/saude] retorna 400 para id invalido antes do banco', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/abc/saude', { method: 'POST', body: JSON.stringify({ pessoaId: '1', tipoMobilidade: 'normal' }) });

  assert.equal(response.status, 400);
  assert.equal(body.erro, 'id deve ser um identificador numerico positivo');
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

test('[POST /familias/:id/animais][RF018/RN16] retorna 400 para animal invalido', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1/animais', {
    method: 'POST',
    body: JSON.stringify({ animais: [{ especie: 'cavalo', porte: 'gigante', quantidade: 'muitos' }] })
  });

  assert.equal(response.status, 400);
  assert.equal(body.erro, 'Dados invalidos para animais');
  assert.ok(body.detalhes.includes('animais[0]: especie invalida'));
  assert.ok(body.detalhes.includes('animais[0]: porte invalido'));
  assert.ok(body.detalhes.includes('animais[0]: quantidade deve ser um numero inteiro positivo'));
  await server.close();
});

test('[GET /familias][RF010] retorna 400 para filtros invalidos', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias?pagina=abc&grau_risco=R9&gestante=sim');

  assert.equal(response.status, 400);
  assert.equal(body.erro, 'Filtros invalidos');
  assert.ok(body.detalhes.includes('pagina deve ser um numero inteiro positivo'));
  assert.ok(body.detalhes.includes('grau_risco deve ser R1, R2, R3 ou R4'));
  assert.ok(body.detalhes.includes('gestante deve ser true ou false'));
  await server.close();
});

test('[GET /familias/desatualizadas][RF020] retorna 400 para data invalida', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/desatualizadas?data_referencia=abc');

  assert.equal(response.status, 400);
  assert.equal(body.erro, 'data_referencia deve ser uma data valida');
  await server.close();
});

test('[PUT /familias/:id][RF017] retorna 400 para payload de atualizacao invalido', async () => {
  const server = await startTestServer();
  const { response, body } = await requestJson(server, '/familias/1', {
    method: 'PUT',
    headers: { 'x-user-profile': 'agente_campo' },
    body: JSON.stringify({ construcao: { grauRisco: 'R9' }, responsavel: { sexo: 'x' } })
  });

  assert.equal(response.status, 400);
  assert.equal(body.erro, 'Dados invalidos para atualizacao do cadastro');
  assert.ok(body.detalhes.includes('construcao.grauRisco deve ser R1, R2, R3 ou R4 (RN07)'));
  assert.ok(body.detalhes.includes('responsavel.sexo deve ser masculino, feminino ou nao_informado'));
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
