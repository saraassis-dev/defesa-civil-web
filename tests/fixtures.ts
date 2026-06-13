import { CreateFamilyDto, FamilyAggregate, ReportRow } from '../src/types/dominio.types';

export function familyDto(overrides: Partial<CreateFamilyDto> = {}): CreateFamilyDto {
  return {
    idProfissional: 1,
    moradia: { status: 'ativo' },
    endereco: {
      rua: 'Rua A',
      numero: '100',
      bairro: 'Centro',
      coordenadas: { latitude: -23.66, longitude: -46.53 }
    },
    construcao: {
      numeroPavimentos: '1',
      tipoConstrucao: 'alvenaria',
      usoImovel: 'residencial',
      condicaoOcupacao: 'proprio',
      grauRisco: 'R2'
    },
    avaliacaoRisco: { areaRisco: 'Setor 1' },
    responsavel: {
      nomeCompleto: 'Maria Silva',
      dataNascimento: '1980-05-10',
      sexo: 'feminino',
      telefone: '11999999999',
      vulnerabilidade: { tipoMobilidade: 'normal' }
    },
    membros: [],
    ...overrides
  };
}

export function familyAggregate(overrides: Partial<FamilyAggregate> = {}): FamilyAggregate {
  const dto = familyDto();
  return {
    id: '1',
    idMoradia: '1',
    idProfissional: '1',
    moradia: {
      status: 'ativo',
      destinoEvacuacao: null,
      meioRecebimentoAlerta: null,
      possuiVeiculo: null,
      grauRisco: 'R2',
      areaRisco: 'Setor 1',
      bairro: 'Centro'
    },
    endereco: dto.endereco,
    construcao: dto.construcao,
    avaliacaoRisco: dto.avaliacaoRisco,
    responsavel: {
      ...dto.responsavel,
      id: '10',
      vulnerabilidade: { tipoMobilidade: 'normal' }
    },
    membros: [],
    moradores: [],
    fotos: [],
    animais: [],
    historicoAlteracao: [],
    prioridadeEvacuacao: 'baixa',
    pontuacaoPrioridade: 20,
    totalMoradores: 1,
    criadoEm: '2026-06-01T10:00:00.000Z',
    versao: 1,
    dataAtualizacao: '2026-06-01T10:00:00.000Z',
    ultimaMutacaoCliente: null,
    ...overrides
  };
}

export const reportRows: ReportRow[] = [
  {
    id: '1',
    responsavel: 'Maria Silva',
    bairro: 'Centro',
    areaRisco: 'Setor 1',
    grauRisco: 'R4',
    prioridade: 'alta',
    totalMoradores: 3,
    status: 'ativo'
  },
  {
    id: '2',
    responsavel: 'Familia Inativa',
    bairro: 'Centro',
    areaRisco: 'Setor 2',
    grauRisco: 'R1',
    prioridade: 'baixa',
    totalMoradores: 1,
    status: 'inativo'
  }
];
