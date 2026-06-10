import { CadastroOffline, marcarComoErro, marcarComoSincronizado } from './offline-storage.service';

export interface ResultadoItem {
  indice: number;
  sucesso: boolean;
  reutilizado?: boolean;
  idMoradia?: string;
  prioridadeEvacuacao?: string;
  erros?: string[];
}

export interface ResultadoSincronizacao {
  mensagem: string;
  resultado: {
    totalRecebidos: number;
    totalSucesso: number;
    totalFalhas: number;
    resultados: ResultadoItem[];
  };
}

export type ResumoProcessamentoSincronizacao = {
  sincronizados: number;
  erros: number;
  reutilizados: number;
};

export function processarResultadoSincronizacao(
  resposta: ResultadoSincronizacao,
  cadastrosEnviados: CadastroOffline[]
): ResumoProcessamentoSincronizacao {
  const resumo: ResumoProcessamentoSincronizacao = {
    sincronizados: 0,
    erros: 0,
    reutilizados: 0
  };

  const resultados = resposta?.resultado?.resultados;

  if (!Array.isArray(resultados)) {
    throw new Error('Resposta invalida da sincronizacao offline: resultado.resultados deve ser array.');
  }

  resultados.forEach((item) => {
    const cadastro = cadastrosEnviados[item.indice];

    if (!cadastro) {
      console.warn(`Fila Offline: resultado com indice ${item.indice} nao corresponde a nenhum cadastro enviado.`);
      return;
    }

    if (item.sucesso) {
      marcarComoSincronizado(cadastro.offlineId, item.idMoradia ?? cadastro.idMoradia ?? '');

      if (item.reutilizado) {
        resumo.reutilizados += 1;
      } else {
        resumo.sincronizados += 1;
      }

      return;
    }

    marcarComoErro(cadastro.offlineId, item.erros ?? ['Erro desconhecido ao sincronizar cadastro offline.']);
    resumo.erros += 1;
  });

  console.log('Fila Offline: resumo da sincronizacao em lote.', resumo);

  return resumo;
}
