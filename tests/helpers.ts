import { AddressInfo } from 'node:net';
import { createApp } from '../src/app';
import { CreateFamilyDto, FamilyAggregate } from '../src/types/dominio.types';
import { calculatePriorityFromPayload, calculatePriorityScoreFromPayload } from '../src/utils/prioridade.util';

let supabaseTestSequence = 0;

// Fixture base usada para montar payloads validos e sobrescrever apenas o cenario do teste.
export function validFamily(overrides: Record<string, any> = {}): Record<string, any> {
  const testRunId = process.env.SUPABASE_TEST_RUN_ID;
  const testSequence = ++supabaseTestSequence;
  const testIdentity = testRunId
    ? {
        offlineId: `itest-${testRunId}-${testSequence}`,
        responsavel: { cpf: `999${String(testSequence).padStart(8, '0')}` }
      }
    : {};

  return deepMerge({
    idProfissional: 1,
    responsavel: {
      nomeCompleto: 'Maria Silva',
      dataNascimento: '1980-05-10',
      sexo: 'feminino',
      cpf: '123.456.789-00',
      telefone: '11999999999',
      vulnerabilidade: { tipoMobilidade: 'normal' }
    },
    moradia: {
      destinoEvacuacao: 'Abrigo Municipal',
      meioRecebimentoAlerta: 'WhatsApp'
    },
    endereco: {
      rua: 'Rua A',
      numero: '100',
      bairro: 'Vila Luzita',
      coordenadas: { latitude: -23.7, longitude: -46.5 }
    },
    construcao: {
      numeroPavimentos: '1',
      tipoConstrucao: 'alvenaria',
      usoImovel: 'residencial',
      condicaoOcupacao: 'proprio',
      tempoResidencia: '5 anos',
      grauRisco: 'R3'
    },
    avaliacaoRisco: {
      areaRisco: 'Setor 1',
      observacoes: 'Encosta monitorada'
    },
    moradores: [
      {
        nomeCompleto: 'Joao Silva',
        dataNascimento: '2015-08-20',
        sexo: 'masculino',
        parentesco: 'filho',
        vulnerabilidade: { tipoMobilidade: 'acamado' }
      }
    ]
  }, deepMerge(testIdentity, overrides));
}

export async function startTestServer(): Promise<{ baseUrl: string; close: () => Promise<void> }> {
  // Porta 0 evita conflito com servidor local enquanto os testes rodam em paralelo ao dev.
  const server = createApp().listen(0);

  return new Promise((resolve) => {
    server.on('listening', () => {
      const { port } = server.address() as AddressInfo;
      resolve({
        baseUrl: `http://127.0.0.1:${port}`,
        close: () => new Promise((done) => server.close(() => done()))
      });
    });
  });
}

export async function requestJson(
  server: { baseUrl: string },
  path: string,
  options: RequestInit = {}
) {
  // Helper de requisicao para testes sem banco, sempre tentando interpretar JSON.
  const response = await fetch(`${server.baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  const contentType = response.headers.get('content-type') || '';
  const body = contentType.includes('application/json') ? await response.json() : await response.text();
  return { response, body };
}

export function familyAggregateFromDto(dto: CreateFamilyDto, overrides: Partial<FamilyAggregate> = {}): FamilyAggregate {
  const idMoradia = overrides.idMoradia ?? overrides.id ?? '101';
  const responsavel = {
    ...dto.responsavel,
    id: '201'
  };
  const membros = dto.membros.map((membro, index) => ({
    ...membro,
    id: String(202 + index)
  }));
  const moradores = [responsavel, ...membros];

  return {
    id: idMoradia,
    idMoradia,
    idProfissional: String(dto.idProfissional),
    offlineId: dto.offlineId ?? null,
    moradia: {
      status: dto.moradia.status ?? 'ativo',
      destinoEvacuacao: dto.moradia.destinoEvacuacao ?? null,
      meioRecebimentoAlerta: dto.moradia.meioRecebimentoAlerta ?? null,
      grauRisco: dto.construcao.grauRisco,
      areaRisco: dto.avaliacaoRisco.areaRisco,
      bairro: dto.endereco.bairro
    },
    endereco: dto.endereco,
    construcao: dto.construcao,
    avaliacaoRisco: dto.avaliacaoRisco,
    responsavel,
    membros,
    moradores,
    fotos: (dto.fotos ?? []).map((foto, index) => ({ ...foto, id: String(301 + index) })),
    animais: (dto.animais ?? []).map((animal, index) => ({ ...animal, id: String(401 + index) })),
    historicoAlteracao: [],
    prioridadeEvacuacao: calculatePriorityFromPayload(dto),
    pontuacaoPrioridade: calculatePriorityScoreFromPayload(dto),
    totalMoradores: moradores.length,
    criadoEm: '2026-06-09T00:00:00.000Z',
    sincronizadoEm: null,
    versao: 1,
    dataAtualizacao: '2026-06-09T00:00:00.000Z',
    ultimaMutacaoCliente: null,
    ...overrides
  };
}

function deepMerge(base: Record<string, any>, overrides: Record<string, any>): Record<string, any> {
  const result = structuredClone(base);

  Object.entries(overrides).forEach(([key, value]) => {
    if (Array.isArray(value) || value === null || typeof value !== 'object') {
      result[key] = value;
      return;
    }

    result[key] = deepMerge(result[key] || {}, value);
  });

  return result;
}
