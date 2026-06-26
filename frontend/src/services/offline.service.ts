import api from "./api";
import { validarCadastroParaOffline } from "../validators/familia.validator";
import {
  marcarComoErro,
  marcarComoPendente,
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
import {
  processarResultadoSincronizacao
} from "../../../src/services/offline-sync-result.service";
import type {
  ResultadoItem,
  ResultadoSincronizacao
} from "../../../src/services/offline-sync-result.service";

export type { CadastroOffline };
export type { ResultadoItem, ResultadoSincronizacao };

export {
  marcarComoErro,
  marcarComoPendente,
  marcarComoSincronizado,
  obterCadastrosOffline,
  obterComErro,
  obterEstatisticas,
  obterPendentes,
  obterSincronizados,
  removerCadastro,
  processarResultadoSincronizacao,
  salvarCadastroOffline
};

let isSyncing = false;
const MAX_TENTATIVAS = 3;
let tentativasRestantes = MAX_TENTATIVAS;
let delayAtual = 1000;

function prepararCadastroParaSincronizacao(cadastro: CadastroOffline): Record<string, any> {
  // Remove metadados locais antes de enviar o cadastro para a API.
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
  marcarComoPendente,
  removerCadastro,
  obterEstatisticas,
  processarResultadoSincronizacao,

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
  async sincronizarFilaPendente(): Promise<void> {
    if (isSyncing) {
      console.log("Fila Offline: sincronizacao ja em andamento, ignorando chamada.");
      return;
    }

    isSyncing = true;
    let retryAgendado = false;

    try {
      if (typeof navigator !== "undefined" && !navigator.onLine) {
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

      const resposta = await api.post<ResultadoSincronizacao>("/familias/sincronizar", {
        cadastros
      });

      console.log("Fila Offline: resposta da sincronizacao em lote.", resposta.data);

      const resumo = processarResultadoSincronizacao(resposta.data, itensPendentes);
      const totalSucesso = resumo.sincronizados + resumo.reutilizados;
      const totalFalhas = resumo.erros;

      tentativasRestantes = MAX_TENTATIVAS;
      delayAtual = 1000;

      if (totalSucesso > 0) {
        alert(`${totalSucesso} cadastro(s) pendente(s) foram sincronizados automaticamente.`);
      }

      if (totalFalhas > 0) {
        alert(`${totalFalhas} cadastro(s) nao foram sincronizados. Verifique os erros salvos na fila offline.`);
      }
    } catch (error) {
      console.error("Fila Offline: erro na sincronizacao.", error);

      if (tentativasRestantes > 0) {
        tentativasRestantes -= 1;
        const tentativaAtual = MAX_TENTATIVAS - tentativasRestantes;
        const delayDaTentativa = delayAtual;

        console.log(
          `Fila Offline: tentativa ${tentativaAtual} de ${MAX_TENTATIVAS} em ${delayDaTentativa / 1000}s.`
        );

        retryAgendado = true;
        // Backoff simples: cada nova tentativa espera o dobro do tempo anterior.
        setTimeout(() => {
          isSyncing = false;
          delayAtual *= 2;
          void OfflineService.sincronizarFilaPendente();
        }, delayDaTentativa);

        return;
      }

      console.error("Fila Offline: maximo de tentativas de sincronizacao atingido.");
    } finally {
      if (!retryAgendado) {
        isSyncing = false;
      }
    }
  }
};

if (typeof window !== "undefined") {
  // Sempre que a internet volta, tentamos esvaziar a fila automaticamente.
  window.addEventListener("online", () => {
    tentativasRestantes = MAX_TENTATIVAS;
    delayAtual = 1000;
    void OfflineService.sincronizarFilaPendente();
  });
}
