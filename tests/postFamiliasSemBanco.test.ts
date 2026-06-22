import test, { afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import * as familyRepository from '../src/repositories/familia.repository';
import { CreateFamilyDto } from '../src/types/dominio.types';
import { familyAggregateFromDto, requestJson, startTestServer, validFamily } from './helpers';

afterEach(() => {
  mock.restoreAll();
});

function mockCreateFamilyRepository() {
  return mock.method(familyRepository, 'createFamilyAggregate', async (dto: CreateFamilyDto) => familyAggregateFromDto(dto));
}

test('[POST /familias][RF001/RF003/RF005] cadastra familia valida sem depender do banco', async () => {
  // Arrange
  const createFamilyMock = mockCreateFamilyRepository();
  const server = await startTestServer();
  const payload = validFamily({
    moradores: [{
      nomeCompleto: 'Joao Silva',
      dataNascimento: '2015-08-20',
      sexo: 'masculino',
      parentesco: 'filho',
      vulnerabilidade: { tipoMobilidade: 'normal' }
    }]
  });

  // Act
  const { response, body } = await requestJson(server, '/familias', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  // Assert
  assert.equal(response.status, 201);
  assert.equal(body.mensagem, 'Familia cadastrada com sucesso');
  assert.equal(body.familia.responsavel.nomeCompleto, 'Maria Silva');
  assert.equal(body.familia.moradia.status, 'ativo');
  assert.equal(body.familia.totalMoradores, 2);
  assert.equal(createFamilyMock.mock.callCount(), 1);
  assert.equal(createFamilyMock.mock.calls[0].arguments[0].construcao.grauRisco, 'R3');
  await server.close();
});

test('[POST /familias][RF001/RN01] rejeita cadastro sem moradia', async () => {
  // Arrange
  const createFamilyMock = mockCreateFamilyRepository();
  const server = await startTestServer();
  const payload = validFamily();
  delete payload.moradia;

  // Act
  const { response, body } = await requestJson(server, '/familias', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  // Assert
  assert.equal(response.status, 400);
  assert.equal(body.erro, 'Dados invalidos para cadastro de familia');
  assert.ok(body.detalhes.includes('moradia e obrigatoria (RN01)'));
  assert.equal(createFamilyMock.mock.callCount(), 0);
  await server.close();
});

test('[POST /familias][RF001/RF003] rejeita payload com campos obrigatorios ausentes', async () => {
  // Arrange
  const createFamilyMock = mockCreateFamilyRepository();
  const server = await startTestServer();
  const payload = validFamily({
    endereco: { rua: '', numero: '', bairro: '' },
    construcao: { numeroPavimentos: '' },
    responsavel: { nomeCompleto: '', dataNascimento: '' }
  });

  // Act
  const { response, body } = await requestJson(server, '/familias', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  // Assert
  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('endereco.rua e obrigatorio'));
  assert.ok(body.detalhes.includes('endereco.numero e obrigatorio'));
  assert.ok(body.detalhes.includes('endereco.bairro e obrigatorio'));
  assert.ok(body.detalhes.includes('construcao.numeroPavimentos e obrigatorio'));
  assert.ok(body.detalhes.includes('responsavel.nomeCompleto e obrigatorio'));
  assert.ok(body.detalhes.includes('responsavel.dataNascimento e obrigatorio'));
  assert.equal(createFamilyMock.mock.callCount(), 0);
  await server.close();
});

test('[POST /familias][RN14] rejeita localizacao manual sem justificativa', async () => {
  // Arrange
  const createFamilyMock = mockCreateFamilyRepository();
  const server = await startTestServer();
  const payload = validFamily({
    endereco: {
      localizacaoManual: true,
      justificativaLocalizacaoManual: ''
    }
  });

  // Act
  const { response, body } = await requestJson(server, '/familias', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  // Assert
  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('endereco.justificativaLocalizacaoManual e obrigatoria quando localizacaoManual=true (RN14)'));
  assert.equal(createFamilyMock.mock.callCount(), 0);
  await server.close();
});

test('[POST /familias][RF005/RN07] rejeita grau de risco fora das opções válidas', async () => {
  // Arrange
  const createFamilyMock = mockCreateFamilyRepository();
  const server = await startTestServer();
  const payload = validFamily({ construcao: { grauRisco: 'R5' } });

  // Act
  const { response, body } = await requestJson(server, '/familias', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  // Assert
  assert.equal(response.status, 400);
  assert.ok(body.detalhes.includes('construcao.grauRisco deve ser R1, R3 ou R4 (RN07)'));
  assert.equal(createFamilyMock.mock.callCount(), 0);
  await server.close();
});

test('[POST /familias][RF004/RF005/RN06] morador acamado gera prioridade maxima', async () => {
  // Arrange
  const createFamilyMock = mockCreateFamilyRepository();
  const server = await startTestServer();
  const payload = validFamily({
    construcao: { grauRisco: 'R1' },
    moradores: [{
      nomeCompleto: 'Joao Silva',
      dataNascimento: '2015-08-20',
      sexo: 'masculino',
      parentesco: 'filho',
      vulnerabilidade: { tipoMobilidade: 'acamado' }
    }]
  });

  // Act
  const { response, body } = await requestJson(server, '/familias', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  // Assert
  assert.equal(response.status, 201);
  assert.equal(body.familia.prioridadeEvacuacao, 'maxima');
  assert.ok(body.familia.pontuacaoPrioridade >= 100);
  assert.equal(createFamilyMock.mock.callCount(), 1);
  assert.equal(createFamilyMock.mock.calls[0].arguments[0].membros[0].vulnerabilidade.tipoMobilidade, 'acamado');
  await server.close();
});

test('[POST /familias][RF004/RF005/RN06] morador com mobilidade reduzida gera prioridade maxima', async () => {
  // Arrange
  const createFamilyMock = mockCreateFamilyRepository();
  const server = await startTestServer();
  const payload = validFamily({
    construcao: { grauRisco: 'R1' },
    moradores: [{
      nomeCompleto: 'Ana Silva',
      dataNascimento: '1975-03-15',
      sexo: 'feminino',
      parentesco: 'filha',
      vulnerabilidade: { tipoMobilidade: 'mobilidade_reduzida' }
    }]
  });

  // Act
  const { response, body } = await requestJson(server, '/familias', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  // Assert
  assert.equal(response.status, 201);
  assert.equal(body.familia.prioridadeEvacuacao, 'maxima');
  assert.ok(body.familia.pontuacaoPrioridade >= 100);
  assert.equal(createFamilyMock.mock.callCount(), 1);
  assert.equal(createFamilyMock.mock.calls[0].arguments[0].membros[0].vulnerabilidade.tipoMobilidade, 'reduzida');
  await server.close();
});
