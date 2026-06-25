import { familyAggregate, familyDto } from '../fixtures';

jest.mock('../../src/repositories/familia.repository');

import * as familyRepository from '../../src/repositories/familia.repository';
import {
  calculatePriorityFromPayloadService,
  createFamilyAggregate,
  inactivateFamily,
  listFamilies,
  listOutdatedFamilies,
  syncOfflineFamilies,
  updateFamilyAggregate
} from '../../src/services/familia.service';

const repositorio = jest.mocked(familyRepository);
const gestor = { profile: 'gestor' as const, idProfissional: 7 };

describe('Service de família e sincronização', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  test('CT01/RN01: rejeita cadastro sem endereço de moradia', async () => {
    await expect(createFamilyAggregate({
      ...familyDto(),
      endereco: undefined as never
    })).rejects.toMatchObject({ statusCode: 400 });

    expect(repositorio.createFamilyAggregate).not.toHaveBeenCalled();
  });

  test('CT02/RN06: classifica como máxima a família com morador acamado', () => {
    const resultado = calculatePriorityFromPayloadService(familyDto({
      membros: [{
        nomeCompleto: 'João Silva',
        dataNascimento: '1990-01-01',
        sexo: 'masculino',
        parentesco: 'filho',
        vulnerabilidade: { tipoMobilidade: 'acamado' }
      }]
    }));

    expect(resultado.prioridadeEvacuacao).toBe('maxima');
    expect(resultado.pontuacaoPrioridade).toBeGreaterThanOrEqual(100);
  });

  test('CT03/RN07: considera o grau R4 no cálculo da prioridade', () => {
    const resultado = calculatePriorityFromPayloadService(familyDto({
      construcao: { ...familyDto().construcao, grauRisco: 'R4' }
    }));

    expect(resultado.prioridadeEvacuacao).toBe('alta');
  });

  test('CT04/RN08: impede inativar um cadastro que já está inativo', async () => {
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate({
      moradia: { ...familyAggregate().moradia, status: 'inativo' }
    }));

    await expect(inactivateFamily('1', gestor))
      .rejects.toMatchObject({ statusCode: 409 });
    expect(repositorio.updateMoradiaStatus).not.toHaveBeenCalled();
  });

  test('CT05/RN04: rejeita pessoa vinculada a outra residência ativa', async () => {
    repositorio.findActiveFamilyIdByPersonId.mockResolvedValue('99');

    await expect(createFamilyAggregate(familyDto({
      membros: [{
        id: '20',
        nomeCompleto: 'Ana Souza',
        dataNascimento: '2000-01-01',
        sexo: 'feminino',
        parentesco: 'filha',
        vulnerabilidade: { tipoMobilidade: 'normal' }
      }]
    }))).rejects.toMatchObject({ statusCode: 422 });

    expect(repositorio.createFamilyAggregate).not.toHaveBeenCalled();
  });

  test('CT06/RN14: exige justificativa para localização inserida manualmente', async () => {
    await expect(createFamilyAggregate(familyDto({
      endereco: {
        ...familyDto().endereco,
        localizacaoManual: true,
        justificativaLocalizacaoManual: null
      }
    }))).rejects.toMatchObject({ statusCode: 400 });
  });

  test('CT07/RN01: cria família válida por meio do repositório', async () => {
    repositorio.createFamilyAggregate.mockResolvedValue(familyAggregate());

    await expect(createFamilyAggregate(familyDto()))
      .resolves.toMatchObject({ idMoradia: '1' });
  });

  test('CT08/sem RN-RF010: pagina a listagem de famílias com limite controlado', async () => {
    repositorio.findFamilies.mockResolvedValue([
      familyAggregate({ id: '1' }),
      familyAggregate({ id: '2' }),
      familyAggregate({ id: '3' })
    ]);

    await expect(listFamilies({ pagina: 2, limite: 2 })).resolves.toMatchObject({
      pagina: 2,
      limite: 2,
      total: 3,
      registros: [{ id: '3' }]
    });
  });

  test('CT09/RN03: reutiliza cadastro sincronizado anteriormente pelo identificador offline', async () => {
    repositorio.findByOfflineId.mockResolvedValue(familyAggregate());

    const resultado = await syncOfflineFamilies({
      cadastros: [familyDto({ offlineId: 'cadastro-offline-1' })]
    });

    expect(resultado.resultados[0]).toMatchObject({
      sucesso: true,
      status: 'reutilizado',
      reutilizado: true
    });
  });

  test('CT10/RN02-RN03: sincroniza cadastro offline ainda não persistido', async () => {
    repositorio.findByOfflineId.mockResolvedValue(null);
    repositorio.createFamilyAggregate.mockResolvedValue(familyAggregate({ idMoradia: '2' }));

    const resultado = await syncOfflineFamilies({
      cadastros: [familyDto({ offlineId: 'cadastro-offline-2' })]
    });

    expect(resultado.resultados[0]).toMatchObject({
      sucesso: true,
      status: 'sincronizado',
      idMoradia: '2'
    });
  });

  test('CT11/RN03: isola falha individual durante sincronização em lote', async () => {
    repositorio.createFamilyAggregate
      .mockResolvedValueOnce(familyAggregate())
      .mockRejectedValueOnce(new Error('falha controlada'));

    const resultado = await syncOfflineFamilies({
      cadastros: [familyDto(), familyDto()]
    });

    expect(resultado.totalSucesso).toBe(1);
    expect(resultado.totalFalhas).toBe(1);
    expect(resultado.resultados[1].status).toBe('erro');
  });

  test('CT12/RN06: mantém prioridade abaixo de máxima sem vulnerabilidade especial', () => {
    const resultado = calculatePriorityFromPayloadService(familyDto());

    expect(resultado.prioridadeEvacuacao).not.toBe('maxima');
  });

  test('CT13/RN09: atualiza família ativa e registra histórico de alteração', async () => {
    const antes = familyAggregate();
    const atualizado = familyAggregate({
      moradia: { ...familyAggregate().moradia, possuiVeiculo: true }
    });
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.findFamilyAggregateById
      .mockResolvedValueOnce(antes)
      .mockResolvedValueOnce(atualizado);
    repositorio.updateFamilyAggregate.mockResolvedValue(atualizado);
    repositorio.insertHistoryMany.mockResolvedValue([]);

    await expect(updateFamilyAggregate('1', {
      moradia: { possuiVeiculo: true }
    }, gestor)).resolves.toMatchObject({ familia: atualizado });

    expect(repositorio.insertHistoryMany).toHaveBeenCalled();
  });

  test('CT14/RN08: impede atualização de família inexistente', async () => {
    repositorio.findFamilyStatus.mockResolvedValue(null);

    await expect(updateFamilyAggregate('404', {}, gestor))
      .rejects.toMatchObject({ statusCode: 404 });
  });

  test('CT15/RN08: impede atualização de família inativa', async () => {
    repositorio.findFamilyStatus.mockResolvedValue('inativo');

    await expect(updateFamilyAggregate('1', {}, gestor))
      .rejects.toMatchObject({ statusCode: 403 });
  });

  test('CT16/RN09: detecta conflito de versão antes da atualização', async () => {
    repositorio.findFamilySyncMetadata.mockResolvedValue({
      idMoradia: '1',
      versao: 4,
      dataAtualizacao: '2026-06-01T00:00:00.000Z',
      ultimaMutacaoCliente: null
    });

    await expect(updateFamilyAggregate('1', { baseVersion: 2 }, gestor))
      .rejects.toMatchObject({ statusCode: 409 });
  });

  test('CT17/RN08-RN09: inativa cadastro ativo e mantém histórico', async () => {
    repositorio.findFamilyAggregateById
      .mockResolvedValueOnce(familyAggregate())
      .mockResolvedValueOnce(familyAggregate({
        moradia: { ...familyAggregate().moradia, status: 'inativo' }
      }));
    repositorio.updateMoradiaStatus.mockResolvedValue();
    repositorio.insertHistory.mockImplementation(async (entrada) => ({ ...entrada, id: 'h1' }));

    await expect(inactivateFamily('1', gestor)).resolves.toMatchObject({
      familia: { moradia: { status: 'inativo' } },
      historicoAlteracao: [{ valorNovo: 'inativo' }]
    });
  });

  test('CT18/RN09: registra historico com operador livre sem exigir profissional', async () => {
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate());
    repositorio.updateMoradiaStatus.mockResolvedValue();
    repositorio.insertHistory.mockImplementation(async (entrada) => ({ ...entrada, id: 'h1' }));

    await expect(inactivateFamily('1', {
      profile: 'gestor',
      operadorNome: 'Operador Campo',
      operadorCpf: '123.456.789-00'
    })).resolves.toMatchObject({
      historicoAlteracao: [{
        operadorNome: 'Operador Campo',
        operadorCpf: '123.456.789-00'
      }]
    });
  });

  test('CT19/RN17: calcula corte determinístico de doze meses para cadastros desatualizados', async () => {
    repositorio.findOutdatedFamilies.mockResolvedValue([familyAggregate()]);

    const resultado = await listOutdatedFamilies(new Date('2026-06-11T00:00:00.000Z'));

    expect(resultado.referencia).toBe('2025-06-11T00:00:00.000Z');
    expect(resultado.total).toBe(1);
  });
});
