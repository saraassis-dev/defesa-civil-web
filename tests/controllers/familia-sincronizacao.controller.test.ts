import request from 'supertest';
import { createApp } from '../../src/app';
import { familyAggregate, familyDto } from '../fixtures';
import { createHttpError } from '../../src/utils/http.util';

jest.mock('../../src/repositories/familia.repository');

import * as familyRepository from '../../src/repositories/familia.repository';

const repositorio = jest.mocked(familyRepository);
const aplicacao = createApp();

describe('Endpoints de família e sincronização', () => {
  beforeEach(() => {
    jest.resetAllMocks();
    repositorio.findActiveFamilyIdByPersonId.mockResolvedValue(null);
  });

  test('CI01 POST /familias: cadastra uma família válida', async () => {
    repositorio.createFamilyAggregate.mockResolvedValue(familyAggregate());

    const resposta = await request(aplicacao).post('/familias').send(familyDto());

    expect(resposta.status).toBe(201);
    expect(resposta.body.familia.idMoradia).toBe('1');
  });

  test('CI01b POST /familias: rejeita profissional inexistente sem retornar 500', async () => {
    repositorio.createFamilyAggregate.mockRejectedValue(
      createHttpError(400, 'Profissional 999 nao encontrado. Faca login novamente antes de cadastrar a familia.')
    );

    const resposta = await request(aplicacao)
      .post('/familias')
      .send(familyDto({ idProfissional: 999 }));

    expect(resposta.status).toBe(400);
    expect(resposta.body.erro).toContain('Profissional 999 nao encontrado');
  });

  test('CI02 POST /familias: rejeita cadastro sem endereço conforme RN01', async () => {
    const { endereco, ...semEndereco } = familyDto();

    const resposta = await request(aplicacao).post('/familias').send(semEndereco);

    expect(resposta.status).toBe(400);
    expect(resposta.body.detalhes).toContain(
      'endereco e obrigatorio para iniciar o cadastro (RN01)'
    );
  });

  test('CI03 POST /familias: rejeita membro com residência ativa conforme RN04', async () => {
    repositorio.findActiveFamilyIdByPersonId.mockResolvedValue('77');

    const resposta = await request(aplicacao).post('/familias').send(familyDto({
      membros: [{
        id: '20',
        nomeCompleto: 'Ana Souza',
        dataNascimento: '2001-01-01',
        sexo: 'feminino',
        parentesco: 'filha',
        vulnerabilidade: { tipoMobilidade: 'normal' }
      }]
    }));

    expect(resposta.status).toBe(422);
    expect(resposta.body.erro).toContain('RN04');
  });

  test('CI04 GET /familias: lista famílias com paginação', async () => {
    repositorio.findFamilies.mockResolvedValue([familyAggregate()]);

    const resposta = await request(aplicacao).get('/familias?pagina=1&limite=10');

    expect(resposta.status).toBe(200);
    expect(resposta.body).toMatchObject({ pagina: 1, limite: 10, total: 1 });
  });

  test('CI05 GET /familias: rejeita filtro de paginação inválido', async () => {
    const resposta = await request(aplicacao).get('/familias?pagina=zero');

    expect(resposta.status).toBe(400);
    expect(resposta.body.detalhes).toContain('pagina deve ser um numero inteiro positivo');
  });

  test('CI06 POST /familias/sincronizar: sincroniza cadastro offline novo', async () => {
    repositorio.findByOfflineId.mockResolvedValue(null);
    repositorio.createFamilyAggregate.mockResolvedValue(familyAggregate());

    const resposta = await request(aplicacao)
      .post('/familias/sincronizar')
      .send({ cadastros: [familyDto({ offlineId: 'offline-1' })] });

    expect(resposta.status).toBe(200);
    expect(resposta.body.resultado.totalSucesso).toBe(1);
    expect(resposta.body.resultado.resultados[0].status).toBe('sincronizado');
  });

  test('CI07 POST /familias/sincronizar: retorna falha parcial sem derrubar o lote', async () => {
    repositorio.createFamilyAggregate.mockResolvedValue(familyAggregate());

    const resposta = await request(aplicacao)
      .post('/familias/sincronizar')
      .send({ cadastros: [{ offlineId: 'inválido' }, familyDto()] });

    expect(resposta.status).toBe(200);
    expect(resposta.body.resultado.totalSucesso).toBe(1);
    expect(resposta.body.resultado.totalFalhas).toBe(1);
  });

  test('CI08 POST /familias/sincronizar: rejeita lote vazio', async () => {
    const resposta = await request(aplicacao)
      .post('/familias/sincronizar')
      .send({ cadastros: [] });

    expect(resposta.status).toBe(400);
  });

  test('CI09 POST /familias/prioridade: retorna máxima para morador acamado', async () => {
    const resposta = await request(aplicacao)
      .post('/familias/prioridade')
      .send({ grauRisco: 'R1', moradores: [{ tipoMobilidade: 'acamado' }] });

    expect(resposta.status).toBe(200);
    expect(resposta.body.prioridadeEvacuacao).toBe('maxima');
  });

  test('CI10 POST /familias/prioridade: considera o grau de risco R4', async () => {
    const resposta = await request(aplicacao)
      .post('/familias/prioridade')
      .send({ grauRisco: 'R4', moradores: [{ tipoMobilidade: 'normal' }] });

    expect(resposta.status).toBe(200);
    expect(resposta.body.prioridadeEvacuacao).toBe('alta');
  });

  test('CI31 POST /familias/prioridade: rejeita grau de risco inválido', async () => {
    const resposta = await request(aplicacao)
      .post('/familias/prioridade')
      .send({ grauRisco: 'R9', moradores: [] });

    expect(resposta.status).toBe(400);
    expect(resposta.body.erro).toContain('grauRisco');
  });

  test('CI32 PUT /familias/:id: rejeita payload de atualização vazio', async () => {
    const resposta = await request(aplicacao)
      .put('/familias/1')
      .set('x-user-profile', 'gestor')
      .send({});

    expect(resposta.status).toBe(400);
  });

  test('CI11 PUT /familias/:id: atualiza cadastro ativo e mantém histórico', async () => {
    const atualizado = familyAggregate({
      moradia: { ...familyAggregate().moradia, possuiVeiculo: true }
    });
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.findFamilyAggregateById
      .mockResolvedValueOnce(familyAggregate())
      .mockResolvedValueOnce(atualizado);
    repositorio.updateFamilyAggregate.mockResolvedValue(atualizado);
    repositorio.insertHistoryMany.mockResolvedValue([]);

    const resposta = await request(aplicacao)
      .put('/familias/1')
      .set('x-user-profile', 'gestor')
      .set('x-profissional-id', '7')
      .send({ moradia: { possuiVeiculo: true } });

    expect(resposta.status).toBe(200);
    expect(resposta.body.familia.moradia.possuiVeiculo).toBe(true);
  });

  test('CI12 PUT /familias/:id: impede alteração de cadastro inativo', async () => {
    repositorio.findFamilyStatus.mockResolvedValue('inativo');

    const resposta = await request(aplicacao)
      .put('/familias/1')
      .set('x-user-profile', 'gestor')
      .send({ moradia: { possuiVeiculo: true } });

    expect(resposta.status).toBe(403);
  });

  test('CI13 PUT /familias/:id: retorna 404 para família inexistente', async () => {
    repositorio.findFamilyStatus.mockResolvedValue(null);

    const resposta = await request(aplicacao)
      .put('/familias/404')
      .set('x-user-profile', 'gestor')
      .send({ moradia: { possuiVeiculo: true } });

    expect(resposta.status).toBe(404);
  });

  test('CI14 PUT /familias/:id/inativar: inativa cadastro e registra histórico', async () => {
    repositorio.findFamilyAggregateById
      .mockResolvedValueOnce(familyAggregate())
      .mockResolvedValueOnce(familyAggregate({
        moradia: { ...familyAggregate().moradia, status: 'inativo' }
      }));
    repositorio.updateMoradiaStatus.mockResolvedValue();
    repositorio.insertHistory.mockImplementation(async (entrada) => ({ ...entrada, id: 'h1' }));

    const resposta = await request(aplicacao)
      .put('/familias/1/inativar')
      .set('x-user-profile', 'gestor')
      .set('x-profissional-id', '7')
      .send({});

    expect(resposta.status).toBe(200);
    expect(resposta.body.familia.moradia.status).toBe('inativo');
  });

  test('CI15 PUT /familias/:id/inativar: retorna conflito para cadastro já inativo', async () => {
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate({
      moradia: { ...familyAggregate().moradia, status: 'inativo' }
    }));

    const resposta = await request(aplicacao)
      .put('/familias/1/inativar')
      .set('x-user-profile', 'gestor')
      .set('x-profissional-id', '7')
      .send({});

    expect(resposta.status).toBe(409);
  });

  test('CI33 PUT /familias/:id/inativar: aceita auditoria por operador livre', async () => {
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate());

    const resposta = await request(aplicacao)
      .put('/familias/1/inativar')
      .set('x-user-profile', 'gestor')
      .set('x-operador-nome', 'Operador Campo')
      .set('x-operador-cpf', '123.456.789-00')
      .send({});

    expect(resposta.status).toBe(200);
    expect(repositorio.insertHistory).toHaveBeenCalledWith(expect.objectContaining({
      operadorNome: 'Operador Campo',
      operadorCpf: '123.456.789-00'
    }));
  });

  test('CI34 PUT /familias/:id/inativar: retorna 404 para família inexistente', async () => {
    repositorio.findFamilyAggregateById.mockResolvedValue(null);

    const resposta = await request(aplicacao)
      .put('/familias/404/inativar')
      .set('x-user-profile', 'gestor')
      .set('x-profissional-id', '7')
      .send({});

    expect(resposta.status).toBe(404);
  });

  test('CI16 GET /familias/desatualizadas: lista cadastros sem interação há doze meses', async () => {
    repositorio.findOutdatedFamilies.mockResolvedValue([familyAggregate()]);

    const resposta = await request(aplicacao)
      .get('/familias/desatualizadas?data_referencia=2026-06-11');

    expect(resposta.status).toBe(200);
    expect(resposta.body.total).toBe(1);
    expect(resposta.body.referencia).toContain('2025-06-11');
  });

  test('CI17 GET /familias/desatualizadas: rejeita data de referência inválida', async () => {
    const resposta = await request(aplicacao)
      .get('/familias/desatualizadas?data_referencia=data-invalida');

    expect(resposta.status).toBe(400);
  });
});
