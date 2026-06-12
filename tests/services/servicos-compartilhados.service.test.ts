import { familyAggregate, familyDto } from '../fixtures';

jest.mock('../../src/repositories/familia.repository');

import * as familyRepository from '../../src/repositories/familia.repository';
import {
  addAnimals,
  getFamilyHistory,
  getGroupedMapPoints,
  removePhoto,
  searchFamilies,
  syncOfflineOperations,
  transferResidents
} from '../../src/services/familia.service';

const repositorio = jest.mocked(familyRepository);
const gestor = { profile: 'gestor' as const, idProfissional: 7 };

describe('Cobertura complementar dos serviços compartilhados', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  test('classifica operações offline ausentes, críticas e desconhecidas', async () => {
    const resultado = await syncOfflineOperations({
      operacoes: [
        { payload: {} },
        { tipo: 'inativar_familia', idMoradia: '1', payload: {} },
        { tipo: 'operacao_desconhecida', idMoradia: '1', payload: {} },
        { tipo: 'atualizar_residencia', payload: {} },
        { tipo: 'atualizar_residencia', idMoradia: '1', baseVersion: 0, payload: {} }
      ]
    }, gestor);

    expect(resultado.resultados.map((item) => item.status)).toEqual([
      'erro',
      'revisao_manual',
      'nao_suportado',
      'erro',
      'erro'
    ]);
  });

  test('identifica conflito de versão durante sincronização de operação', async () => {
    repositorio.findFamilySyncMetadata.mockResolvedValue({
      idMoradia: '1',
      versao: 4,
      dataAtualizacao: '2026-06-01T00:00:00.000Z',
      ultimaMutacaoCliente: null
    });

    const resultado = await syncOfflineOperations({
      operacoes: [{
        tipo: 'atualizar_residencia',
        idMoradia: '1',
        baseVersion: 2,
        payload: { endereco: { bairro: 'Centro' } }
      }]
    }, gestor);

    expect(resultado.totalConflitos).toBe(1);
    expect(resultado.resultados[0]).toMatchObject({
      status: 'conflito',
      versaoServidor: 4
    });
  });

  test('sincroniza operação suportada de atualização de residência', async () => {
    repositorio.findFamilySyncMetadata.mockResolvedValue({
      idMoradia: '1',
      versao: 1,
      dataAtualizacao: null,
      ultimaMutacaoCliente: null
    });
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate({ versao: 2 }));
    repositorio.updateEndereco.mockResolvedValue();
    repositorio.insertHistoryMany.mockResolvedValue([]);
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();

    const resultado = await syncOfflineOperations({
      operacoes: [{
        tipo: 'atualizar_residencia',
        idMoradia: '1',
        baseVersion: 1,
        payload: { endereco: { bairro: 'Centro Novo' } }
      }]
    }, gestor);

    expect(resultado.resultados[0].status).toBe('sincronizado');
  });

  test('ordena busca por pontuação e desempata pela categoria de prioridade', async () => {
    repositorio.searchFamilyAggregates.mockResolvedValue([
      familyAggregate({ id: '1', pontuacaoPrioridade: 50, prioridadeEvacuacao: 'media' }),
      familyAggregate({ id: '2', pontuacaoPrioridade: 50, prioridadeEvacuacao: 'alta' })
    ]);

    const resultado = await searchFamilies({});

    expect(resultado.registros[0].id).toBe('2');
  });

  test('monta pontos de mapa e alerta família sem coordenadas', async () => {
    repositorio.findMapPoints.mockResolvedValue([
      familyAggregate({
        moradores: [{
          id: '20',
          nomeCompleto: 'Ana Souza',
          dataNascimento: '1990-01-01',
          sexo: 'feminino',
          vulnerabilidade: { tipoMobilidade: 'reduzida' }
        }]
      }),
      familyAggregate({
        id: '2',
        idMoradia: '2',
        endereco: { ...familyDto().endereco, coordenadas: null }
      })
    ]);

    const resultado = await getGroupedMapPoints();

    expect(resultado.totalPontos).toBe(1);
    expect(resultado.pontos[0].perfisPrioritarios).toHaveLength(1);
    expect(resultado.alertas.semCoordenadas).toHaveLength(1);
  });

  test('remove foto de família ativa', async () => {
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.deletePhotoByFamilyId.mockResolvedValue();
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate());

    await expect(removePhoto('1', 'f1', gestor)).resolves.toEqual({
      idFoto: 'f1',
      removida: true
    });
  });

  test('converte ausência de foto em erro 404', async () => {
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.deletePhotoByFamilyId.mockRejectedValue(
      new Error('Foto nao encontrada na familia informada')
    );

    await expect(removePhoto('1', 'f1', gestor))
      .rejects.toMatchObject({ statusCode: 404 });
  });

  test('retorna histórico de uma família existente', async () => {
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.findHistoryByFamilyId.mockResolvedValue([{
      id: 'h1',
      idMoradia: '1',
      idProfissional: '7',
      entidadeAlterada: 'moradia',
      campoAlterado: 'status',
      valorAnterior: 'ativo',
      valorNovo: 'inativo',
      motivoAlteracao: 'teste'
    }]);

    await expect(getFamilyHistory('1', gestor)).resolves.toMatchObject({ total: 1 });
  });

  test('transfere moradores e registra histórico do vínculo', async () => {
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.transferResidentsByChief.mockResolvedValue({
      origem: '1',
      destino: '2',
      transferidos: 2
    });
    repositorio.insertHistory.mockImplementation(async (entrada) => ({ ...entrada, id: 'h1' }));

    const resultado = await transferResidents('1', {
      idMoradiaDestino: '2'
    }, gestor);

    expect(resultado.transferencia.transferidos).toBe(2);
    expect(resultado.historicoAlteracao[0].valorNovo).toBe('2');
  });

  test('traduz destino inválido e destino inexistente em erros HTTP', async () => {
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.transferResidentsByChief
      .mockRejectedValueOnce(new Error('Moradia de destino deve ser diferente da origem'))
      .mockRejectedValueOnce(new Error('Moradia de destino nao encontrada'));

    await expect(transferResidents('1', { idMoradiaDestino: '1' }, gestor))
      .rejects.toMatchObject({ statusCode: 400 });
    await expect(transferResidents('1', { idMoradiaDestino: '2' }, gestor))
      .rejects.toMatchObject({ statusCode: 404 });
  });

  test('valida porte, quantidade e estado ativo antes de inserir animais', async () => {
    await expect(addAnimals('1', [{ especie: 'cao', porte: 'gigante' as never }]))
      .rejects.toMatchObject({ statusCode: 400 });
    await expect(addAnimals('1', [{ especie: 'cao', quantidade: 0 }]))
      .rejects.toMatchObject({ statusCode: 400 });

    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate({
      moradia: { ...familyAggregate().moradia, status: 'inativo' }
    }));

    await expect(addAnimals('1', [{ especie: 'cao' }]))
      .rejects.toMatchObject({ statusCode: 403 });
  });
});
