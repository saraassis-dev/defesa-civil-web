import request from 'supertest';
import { createApp } from '../../src/app';
import { familyAggregate } from '../fixtures';

jest.mock('../../src/repositories/familia.repository');

import * as familyRepository from '../../src/repositories/familia.repository';

const repositorio = jest.mocked(familyRepository);
const aplicacao = createApp();

describe('Endpoints de membros, saúde e responsável', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  test('CI18 POST /familias/:id/saude: registra gestante com período informado', async () => {
    repositorio.findPersonInFamily.mockResolvedValue({ id: '10' });
    repositorio.upsertVulnerability.mockResolvedValue({
      tipoMobilidade: 'normal',
      gestante: true,
      periodoGestacional: '20 semanas'
    });
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate());

    const resposta = await request(aplicacao)
      .post('/familias/1/saude')
      .send({
        pessoaId: '10',
        tipoMobilidade: 'normal',
        gestante: true,
        periodoGestacional: '20 semanas'
      });

    expect(resposta.status).toBe(201);
    expect(resposta.body.vulnerabilidade.gestante).toBe(true);
  });

  test('CI19 POST /familias/:id/saude: rejeita gestante sem período conforme RN11', async () => {
    const resposta = await request(aplicacao)
      .post('/familias/1/saude')
      .send({ pessoaId: '10', tipoMobilidade: 'normal', gestante: true });

    expect(resposta.status).toBe(400);
    expect(resposta.body.detalhes[0]).toContain('periodoGestacional');
  });

  test('CI20 PUT /familias/:id/responsavel: atualiza nome social do responsável', async () => {
    const atualizado = familyAggregate({
      responsavel: { ...familyAggregate().responsavel, nomeSocial: 'Maria Social' }
    });
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.findFamilyAggregateById
      .mockResolvedValueOnce(familyAggregate())
      .mockResolvedValueOnce(atualizado)
      .mockResolvedValueOnce(atualizado);
    repositorio.findChiefByMoradiaId.mockResolvedValue({ id: 'c1', id_pessoa: '10' });
    repositorio.updatePessoa.mockResolvedValue();
    repositorio.updateChefe.mockResolvedValue();
    repositorio.insertHistoryMany.mockResolvedValue([]);
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();

    const resposta = await request(aplicacao)
      .put('/familias/1/responsavel')
      .set('x-user-profile', 'gestor')
      .set('x-profissional-id', '7')
      .send({ nomeSocial: 'Maria Social' });

    expect(resposta.status).toBe(200);
    expect(resposta.body.familia.responsavel.nomeSocial).toBe('Maria Social');
  });

  test('CI21 PUT /familias/:id/responsavel: bloqueia perfil analista', async () => {
    const resposta = await request(aplicacao)
      .put('/familias/1/responsavel')
      .set('x-user-profile', 'analista')
      .send({ nomeSocial: 'Maria Social' });

    expect(resposta.status).toBe(403);
  });

  test('CI22 PUT /familias/:id/residencia: atualiza os dados da residência', async () => {
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate());
    repositorio.updateEndereco.mockResolvedValue();
    repositorio.insertHistoryMany.mockResolvedValue([]);
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();

    const resposta = await request(aplicacao)
      .put('/familias/1/residencia')
      .set('x-user-profile', 'gestor')
      .set('x-profissional-id', '7')
      .send({ endereco: { bairro: 'Bairro Novo' } });

    expect(resposta.status).toBe(200);
    expect(repositorio.updateEndereco).toHaveBeenCalled();
  });

  test('CI23 POST /familias/:id/fotos: adiciona foto válida', async () => {
    repositorio.findEnderecoByMoradiaId.mockResolvedValue({ id: 'e1' });
    repositorio.insertPhoto.mockResolvedValue({
      id: 'f1',
      tipo: 'fachada',
      url: 'https://foto.test/fachada.jpg'
    });
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate());

    const resposta = await request(aplicacao)
      .post('/familias/1/fotos')
      .send({ tipo: 'fachada', url: 'https://foto.test/fachada.jpg' });

    expect(resposta.status).toBe(201);
    expect(resposta.body.foto.id).toBe('f1');
  });

  test('CI24 POST /familias/:id/fotos: rejeita foto sem endereço eletrônico', async () => {
    const resposta = await request(aplicacao)
      .post('/familias/1/fotos')
      .send({ tipo: 'fachada' });

    expect(resposta.status).toBe(400);
  });

  test('CI25 POST /familias/:id/animais: registra animal com espécie válida', async () => {
    repositorio.findFamilyAggregateById
      .mockResolvedValueOnce(familyAggregate())
      .mockResolvedValueOnce(familyAggregate());
    repositorio.insertAnimals.mockResolvedValue([{
      id: 'a1',
      especie: 'cao',
      porte: 'medio',
      quantidade: 1
    }]);
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();

    const resposta = await request(aplicacao)
      .post('/familias/1/animais')
      .send({ animais: [{ especie: 'cao', porte: 'medio', quantidade: 1 }] });

    expect(resposta.status).toBe(201);
    expect(resposta.body.animais[0].especie).toBe('cao');
  });

  test('CI26 POST /familias/:id/animais: rejeita animal sem espécie conforme RN16', async () => {
    const resposta = await request(aplicacao)
      .post('/familias/1/animais')
      .send({ animais: [{ quantidade: 1 }] });

    expect(resposta.status).toBe(400);
    expect(resposta.body.detalhes[0]).toContain('RN16');
  });

  test('CI27 POST /imoveis/:id/sinais-risco: registra sinal observado com foto', async () => {
    repositorio.upsertRiskAssessment.mockResolvedValue();
    repositorio.findEnderecoByMoradiaId.mockResolvedValue({ id: 'e1' });
    repositorio.insertPhoto.mockResolvedValue({
      id: 'f1',
      tipo: 'sinal_risco',
      url: 'https://foto.test/trinca.jpg'
    });
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate());

    const resposta = await request(aplicacao)
      .post('/imoveis/1/sinais-risco')
      .send({
        avaliacaoRisco: { observacoes: 'Trinca estrutural' },
        foto: { tipo: 'fachada', url: 'https://foto.test/trinca.jpg' }
      });

    expect(resposta.status).toBe(201);
    expect(repositorio.upsertRiskAssessment).toHaveBeenCalled();
  });

  test('CI28 POST /imoveis/:id/sinais-risco: rejeita grau de risco inválido', async () => {
    const resposta = await request(aplicacao)
      .post('/imoveis/1/sinais-risco')
      .send({ construcao: { grauRisco: 'R9' } });

    expect(resposta.status).toBe(400);
  });

  test('CI29 GET /usuarios/permissoes: retorna permissões do analista', async () => {
    const resposta = await request(aplicacao)
      .get('/usuarios/permissoes')
      .set('x-user-profile', 'analista');

    expect(resposta.status).toBe(200);
    expect(resposta.body.perfil).toBe('analista');
    expect(resposta.body.permissoes).toContain('relatorios:exportar');
  });

  test('CI30 GET /usuarios/permissoes: retorna permissões restritas do agente', async () => {
    const resposta = await request(aplicacao)
      .get('/usuarios/permissoes')
      .set('x-user-profile', 'agente_campo');

    expect(resposta.status).toBe(200);
    expect(resposta.body.perfil).toBe('agente_campo');
    expect(resposta.body.permissoes).not.toContain('relatorios:exportar');
  });
});
