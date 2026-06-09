import api from "./api";
import { validarCadastroParaOffline } from "../validators/familia.validator";
import {
  marcarComoErro,
  marcarComoSincronizado,
  obterCadastrosOffline,
  obterComErro,
  obterEstatisticas,
  obterPendentes,
  obterSincronizados,
  removerCadastro,
  salvarCadastroOffline
} from "../../../src/services/offline-storage.service";
import type { CadastroOffline } from "../../../src/services/offline-storage.service";

export type { CadastroOffline };

export {
  marcarComoErro,
  marcarComoSincronizado,
  obterCadastrosOffline,
  obterComErro,
  obterEstatisticas,
  obterPendentes,
  obterSincronizados,
  removerCadastro,
  salvarCadastroOffline
};

let isSyncing = false;

type ResultadoSincronizacaoCadastro = {
  indice: number;
  offlineId?: string;
  sucesso: boolean;
  status?: "sincronizado" | "reutilizado" | "erro";
  reutilizado?: boolean;
  idMoradia?: string;
  prioridadeEvacuacao?: string;
  erros?: string[];
};

type RespostaSincronizacaoOffline = {
  mensagem: string;
  resultado: {
    totalRecebidos: number;
    totalSucesso: number;
    totalFalhas: number;
    resultados: ResultadoSincronizacaoCadastro[];
  };
};

function prepararCadastroParaSincronizacao(cadastro: CadastroOffline): Record<string, any> {
  const {
    status,
    dataGravacao,
    dataSincronizacao,
    dataErro,
    idMoradia,
    erros,
    ...payload
  } = cadastro;

  return payload;
}

export const OfflineService = {
  salvarCadastroOffline,
  obterCadastrosOffline,
  obterPendentes,
  obterSincronizados,
  obterComErro,
  marcarComoSincronizado,
  marcarComoErro,
  removerCadastro,
  obterEstatisticas,

  // Salva um cadastro na fila de espera quando o dispositivo esta offline ou a rede falha.
  salvarNaFila(dadosCadastro: any): string[] {
    const errosValidacao = validarCadastroParaOffline(dadosCadastro);

    if (errosValidacao.length > 0) {
      console.warn("Fila Offline: cadastro invalido. Nada foi salvo localmente.", errosValidacao);
      return errosValidacao;
    }

    try {
      const offlineId = salvarCadastroOffline(dadosCadastro);
      console.log("Fila Offline: cadastro guardado localmente.", { offlineId });
      return [];
    } catch (error) {
      console.error("Fila Offline: erro ao salvar dados na fila offline.", error);
      return ["Nao foi possivel salvar o cadastro offline. Tente novamente."];
    }
  },

  // Envia todos os cadastros pendentes em lote para POST /familias/sincronizar.
  async sincronizarFilaPendente() {
    if (isSyncing) {
      console.log("Fila Offline: sincronizacao ja em andamento, ignorando chamada.");
      return;
    }

    isSyncing = true;

    try {
      if (!navigator.onLine) {
        console.log("Fila Offline: dispositivo offline. Sincronizacao adiada.");
        return;
      }

      const itensPendentes = obterPendentes();

      if (itensPendentes.length === 0) {
        console.log("Fila Offline: nenhum cadastro pendente para sincronizar.");
        return;
      }

      const cadastros = itensPendentes.map(prepararCadastroParaSincronizacao);

      console.log(
        `Fila Offline: enviando lote com ${cadastros.length} cadastro(s) para /familias/sincronizar.`,
        cadastros
      );

      try {
        const resposta = await api.post<RespostaSincronizacaoOffline>("/familias/sincronizar", {
          cadastros
        });

        console.log("Fila Offline: resposta da sincronizacao em lote.", resposta.data);

        const resultados = resposta.data?.resultado?.resultados ?? [];

        resultados.forEach((resultado: ResultadoSincronizacaoCadastro) => {
          const item = itensPendentes[resultado.indice];

          if (!item) {
            console.warn(
              `Fila Offline: resultado com indice ${resultado.indice} nao corresponde a nenhum item pendente.`
            );
            return;
          }

          if (resultado.sucesso) {
            marcarComoSincronizado(item.offlineId, resultado.idMoradia ?? item.idMoradia ?? "");

            console.log(
              `Fila Offline: item ${item.offlineId} sincronizado. ` +
                `idMoradia=${resultado.idMoradia ?? "n/a"} reutilizado=${Boolean(resultado.reutilizado)}`
            );

            return;
          }

          const erros = resultado.erros ?? ["Erro desconhecido ao sincronizar cadastro offline."];
          marcarComoErro(item.offlineId, erros);

          console.warn(`Fila Offline: item ${item.offlineId} falhou na sincronizacao.`, erros);
        });

        const totalSucesso = resposta.data.resultado.totalSucesso;
        const totalFalhas = resposta.data.resultado.totalFalhas;

        if (totalSucesso > 0) {
          alert(`${totalSucesso} cadastro(s) pendente(s) foram sincronizados automaticamente.`);
        }

        if (totalFalhas > 0) {
          alert(`${totalFalhas} cadastro(s) nao foram sincronizados. Verifique os erros salvos na fila offline.`);
        }
      } catch (error) {
        console.error(
          "Fila Offline: erro de rede/servidor ao sincronizar lote. A fila foi mantida para nova tentativa.",
          error
        );
      }
    } finally {
      isSyncing = false;
    }
  }
};
