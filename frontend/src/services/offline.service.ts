import api from "./api";

const CHAVE_FILA_OFFLINE = "georisco_fila_cadastro";

export const OfflineService = {
    // 1. Salva um cadastro na fila de espera se o Axios falhar por falta de rede
    salvarNaFila(dadosCadastro: any) {
        try {
            const filaAtual = JSON.parse(localStorage.getItem(CHAVE_FILA_OFFLINE) || "[]");

            const novoItemFila = {
                idTemporario: Date.now(),
                dados: dadosCadastro,
                salvoEm: new Date().toISOString()
            };

            filaAtual.push(novoItemFila);
            localStorage.setItem(CHAVE_FILA_OFFLINE, JSON.stringify(filaAtual));

            console.log("Fila Offline: Cadastro guardado localmente no LocalStorage do Frontend!");
        } catch (error) {
            console.error("Erro ao salvar dados na fila offline:", error);
        }
    },

    // 2. Dispara os cadastros acumulados para o Supabase assim que detectar sinal
    async sincronizarFilaPendente() {
        if (!navigator.onLine) return;

        const filaAtual = JSON.parse(localStorage.getItem(CHAVE_FILA_OFFLINE) || "[]");
        if (filaAtual.length === 0) return;

        console.log(`Fila Offline: Conexão reestabelecida! Sincronizando ${filaAtual.length} cadastro(s)...`);

        const itensSucesso: number[] = [];

        for (const item of filaAtual) {
            try {
                const resposta = await api.post("/familias", item.dados);

                if (resposta.status === 201 || resposta.status === 200) {
                    console.log(`Fila Offline: Item ${item.idTemporario} enviado ao Supabase.`);
                    itensSucesso.push(item.idTemporario);
                }
            } catch (error) {
                // Ajuste atual: 400 e erro permanente de validacao, entao sai da fila para nao bloquear os proximos.
                if ((error as any)?.response?.status === 400) {
                    console.error(`Fila Offline: Item ${item.idTemporario} rejeitado pela validacao do backend e removido da fila.`, (error as any)?.response?.data);
                    itensSucesso.push(item.idTemporario);
                    continue;
                }

                console.error(`Fila Offline: Erro ao subir item ${item.idTemporario}. Parando loop.`, error);
                break;
            }
        }

        const novaFila = filaAtual.filter((item: any) => !itensSucesso.includes(item.idTemporario));
        localStorage.setItem(CHAVE_FILA_OFFLINE, JSON.stringify(novaFila));

        if (itensSucesso.length > 0) {
            alert(`${itensSucesso.length} cadastro(s) pendente(s) foram sincronizados automaticamente com o servidor!`);
        }
    }
};
