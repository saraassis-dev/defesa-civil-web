import { familyAggregate, familyDto } from '../fixtures';

jest.mock('../../src/repositories/familia.repository');

import * as familyRepository from '../../src/repositories/familia.repository';
import {
  addAnimals,
  addPhoto,
  registerResidentHealth,
  registerRiskSigns,
  updateResidence,
  updateResponsible
} from '../../src/services/familia.service';
import { getPermissions } from '../../src/services/usuario.service';

const repositorio = jest.mocked(familyRepository);
const gestor = { profile: 'gestor' as const, idProfissional: 7 };

describe('Service de membros, saúde e responsável', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  test('CT20/RN11: rejeita gestante sem período gestacional antes do repositório', async () => {
    await expect(registerResidentHealth('1', {
      pessoaId: '10',
      tipoMobilidade: 'normal',
      gestante: true
    })).rejects.toMatchObject({ statusCode: 400 });

    expect(repositorio.findPersonInFamily).not.toHaveBeenCalled();
  });

  test('CT21/RN11: aceita lactante com período de amamentação informado', async () => {
    repositorio.findPersonInFamily.mockResolvedValue({ id: '10' });
    repositorio.upsertVulnerability.mockResolvedValue({
      tipoMobilidade: 'normal',
      lactante: true,
      periodoAmamentacao: '3 meses'
    });
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate());

    await expect(registerResidentHealth('1', {
      pessoaId: '10',
      tipoMobilidade: 'normal',
      lactante: true,
      periodoAmamentacao: '3 meses'
    })).resolves.toMatchObject({ vulnerabilidade: { lactante: true } });
  });

  test('CT22/RN05: atualiza somente os dados do responsável e registra auditoria', async () => {
    const depois = familyAggregate({
      responsavel: { ...familyAggregate().responsavel, nomeSocial: 'Maria Social' }
    });
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.findFamilyAggregateById
      .mockResolvedValueOnce(familyAggregate())
      .mockResolvedValueOnce(depois)
      .mockResolvedValueOnce(depois);
    repositorio.findChiefByMoradiaId.mockResolvedValue({ id: 'c1', id_pessoa: '10' });
    repositorio.updatePessoa.mockResolvedValue();
    repositorio.updateChefe.mockResolvedValue();
    repositorio.insertHistoryMany.mockResolvedValue([]);
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();

    await expect(updateResponsible('1', {
      responsavel: { nomeSocial: 'Maria Social' }
    }, gestor)).resolves.toMatchObject({
      familia: { responsavel: { nomeSocial: 'Maria Social' } }
    });
  });

  test('CT23/RN07: atualiza endereço, construção e avaliação de risco da residência', async () => {
    repositorio.findFamilyStatus.mockResolvedValue('ativo');
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate());
    repositorio.updateEndereco.mockResolvedValue();
    repositorio.updateConstrucao.mockResolvedValue();
    repositorio.updateAvaliacaoRisco.mockResolvedValue();
    repositorio.insertHistoryMany.mockResolvedValue([]);
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();

    await updateResidence('1', {
      endereco: { bairro: 'Bairro Novo' },
      construcao: { grauRisco: 'R4' },
      avaliacaoRisco: { areaRisco: 'Setor 4' }
    }, gestor);

    expect(repositorio.updateEndereco).toHaveBeenCalled();
    expect(repositorio.updateConstrucao).toHaveBeenCalled();
    expect(repositorio.updateAvaliacaoRisco).toHaveBeenCalled();
  });

  test('CT24/sem RN-RF013: adiciona foto ao endereço da família', async () => {
    repositorio.findEnderecoByMoradiaId.mockResolvedValue({ id: 'e1' });
    repositorio.insertPhoto.mockResolvedValue({
      id: 'f1',
      tipo: 'fachada',
      url: 'https://foto.test/fachada.jpg'
    });
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate());

    await expect(addPhoto('1', {
      tipo: 'fachada',
      url: 'https://foto.test/fachada.jpg'
    })).resolves.toMatchObject({ id: 'f1' });
  });

  test('CT25/sem RN-RF013: retorna 404 quando a família não possui endereço para a foto', async () => {
    repositorio.findEnderecoByMoradiaId.mockResolvedValue(null);

    await expect(addPhoto('1', {
      tipo: 'fachada',
      url: 'https://foto.test/fachada.jpg'
    })).rejects.toMatchObject({ statusCode: 404 });
  });

  test('CT26/RN16: rejeita animal sem espécie', async () => {
    await expect(addAnimals('1', [{
      especie: undefined as never,
      quantidade: 1
    }])).rejects.toMatchObject({ statusCode: 400 });
  });

  test('CT27/RN16: registra animal com espécie válida em família ativa', async () => {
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

    await expect(addAnimals('1', [{
      especie: 'cao',
      porte: 'medio',
      quantidade: 1
    }])).resolves.toMatchObject([{ id: 'a1' }]);
  });

  test('CT28/RN07: registra sinais de risco e classifica a foto correspondente', async () => {
    repositorio.upsertRiskAssessment.mockResolvedValue();
    repositorio.findEnderecoByMoradiaId.mockResolvedValue({ id: 'e1' });
    repositorio.insertPhoto.mockResolvedValue({
      id: 'f1',
      tipo: 'sinal_risco',
      url: 'https://foto.test/trinca.jpg'
    });
    repositorio.touchMoradiaSyncMetadata.mockResolvedValue();
    repositorio.findFamilyAggregateById.mockResolvedValue(familyAggregate());

    await registerRiskSigns('1', {
      avaliacaoRisco: { observacoes: 'Trinca estrutural' },
      foto: { tipo: 'fachada', url: 'https://foto.test/trinca.jpg' }
    });

    expect(repositorio.insertPhoto).toHaveBeenCalledWith('e1', {
      tipo: 'sinal_risco',
      url: 'https://foto.test/trinca.jpg'
    });
  });

  test('CT29/RN10: retorna permissões restritas para agente de campo', () => {
    const resultado = getPermissions('agente_campo');

    expect(resultado.perfil).toBe('agente_campo');
    expect(resultado.permissoes).not.toContain('relatorios:exportar');
  });
});
