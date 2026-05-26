import { AddressInfo } from 'node:net';
import { createApp } from '../src/app';

export function validFamily(overrides: Record<string, any> = {}): Record<string, any> {
  return deepMerge({
    idProfissional: 1,
    responsavel: {
      nomeCompleto: 'Maria Silva',
      dataNascimento: '1980-05-10',
      sexo: 'feminino',
      cpf: '123.456.789-00',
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
  }, overrides);
}

export async function startTestServer(): Promise<{ baseUrl: string; close: () => Promise<void> }> {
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
