import api from "./api";
import { garantirOfflineIdNoCadastro } from "../../../src/utils/offline-id.util";
import { validarCadastroParaOffline } from "../validators/familia.validator";

const CHAVE_FILA_OFFLINE = "georisco_fila_cadastro";

let isSyncing = false;

type StatusFilaOffline = "pendente" | "sincronizado" | "erro";

type ItemFilaOffline = {
  idTemporario: number;
  dados: Record<string, any>;
  salvoEm: string;
  status?: StatusFilaOffline;
  sincronizadoEm?: string;
  idMoradia?: string;
  prioridadeEvacuacao?: string;
  reutilizado?: boolean;
  erros?: string[];
  tentativas?: number;
  ultimaTentativaEm?: string;
};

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

function carregarFilaOffline(): ItemFilaOffline[] {
  try {
    const fila = JSON.parse(localStorage.getItem(CHAVE_FILA_OFFLINE) || "[]");
    return Array.isArray(fila) ? fila : [];
  } catch (error) {
    console.error("Fila Offline: nao foi possivel ler a fila local.", error);
    return [];
  }
}

function salvarFilaOffline(fila: ItemFilaOffline[]) {
  localStorage.setItem(CHAVE_FILA_OFFLINE, JSON.stringify(fila));
}

function garantirOfflineId(item: ItemFilaOffline) {
  item.dados = garantirOfflineIdNoCadastro(item.dados);
  return item.dados.offlineId;
}

export const OfflineService = {
  // Salva um cadastro na fila de espera quando o dispositivo esta offline ou a rede falha.
  salvarNaFila(dadosCadastro: any): string[] {
    const errosValidacao = validarCadastroParaOffline(dadosCadastro);

    if (errosValidacao.length > 0) {
      console.warn("Fila Offline: cadastro invalido. Nada foi salvo localmente.", errosValidacao);
      return errosValidacao;
    }

    try {
      const filaAtual = carregarFilaOffline();

      const novoItemFila: ItemFilaOffline = {
        idTemporario: Date.now(),
        dados: garantirOfflineIdNoCadastro({ ...dadosCadastro }),
        salvoEm: new Date().toISOString(),
        status: "pendente",
        tentativas: 0
      };

      filaAtual.push(novoItemFila);
      salvarFilaOffline(filaAtual);

      console.log("Fila Offline: cadastro guardado localmente.", novoItemFila);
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

      const filaAtual = carregarFilaOffline();
      const itensPendentes = filaAtual.filter((item) => item.status !== "sincronizado");

      if (itensPendentes.length === 0) {
        console.log("Fila Offline: nenhum cadastro pendente para sincronizar.");
        return;
      }

      itensPendentes.forEach((item) => garantirOfflineId(item));
      salvarFilaOffline(filaAtual);

      const cadastros = itensPendentes.map((item) => item.dados);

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
        const agora = new Date().toISOString();

        resultados.forEach((resultado: ResultadoSincronizacaoCadastro) => {
          const item = itensPendentes[resultado.indice];

          if (!item) {
            console.warn(
              `Fila Offline: resultado com indice ${resultado.indice} nao corresponde a nenhum item pendente.`
            );
            return;
          }

          item.tentativas = (item.tentativas ?? 0) + 1;
          item.ultimaTentativaEm = agora;

          if (resultado.sucesso) {
            item.status = "sincronizado";
            item.sincronizadoEm = agora;
            item.idMoradia = resultado.idMoradia;
            item.prioridadeEvacuacao = resultado.prioridadeEvacuacao;
            item.reutilizado = Boolean(resultado.reutilizado);
            item.erros = [];

            console.log(
              `Fila Offline: item ${item.idTemporario} sincronizado. ` +
                `idMoradia=${resultado.idMoradia ?? "n/a"} reutilizado=${Boolean(resultado.reutilizado)}`
            );

            return;
          }

          item.status = "erro";
          item.erros = resultado.erros ?? ["Erro desconhecido ao sincronizar cadastro offline."];

          console.warn(`Fila Offline: item ${item.idTemporario} falhou na sincronizacao.`, item.erros);
        });

        salvarFilaOffline(filaAtual);

        const totalSucesso = resposta.data.resultado.totalSucesso;
        const totalFalhas = resposta.data.resultado.totalFalhas;

        if (totalSucesso > 0) {
          alert(`${totalSucesso} cadastro(s) pendente(s) foram sincronizados automaticamente.`);
        }

        if (totalFalhas > 0) {
          alert(`${totalFalhas} cadastro(s) nao foram sincronizados. Verifique os erros salvos na fila offline.`);
        }
      } catch (error) {
        const agora = new Date().toISOString();

        itensPendentes.forEach((item) => {
          item.status = "pendente";
          item.tentativas = (item.tentativas ?? 0) + 1;
          item.ultimaTentativaEm = agora;
          item.erros = ["Falha de rede ou servidor indisponivel durante a sincronizacao em lote."];
        });

        salvarFilaOffline(filaAtual);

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
