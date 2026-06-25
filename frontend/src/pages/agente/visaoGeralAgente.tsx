import { useEffect, useState } from "react";
import pesquisarIcone from "../../assets/pesquisar.svg";
import api from "../../services/api";
import { OfflineService } from "../../services/offline.service";
import "../../styles/visaoGeralAgente.css";
import logoSecundaria from "../../../../assets/logosecundaria.svg";

type PrioridadeCadastro = "alta" | "media" | "baixa";
type SincronizacaoCadastro = "Sincronizado" | "Pendente" | "Erro";

type CadastroRecente = {
  nome: string;
  prioridade: PrioridadeCadastro;
  membros: number;
  regiao: string;
  sincronizacao: SincronizacaoCadastro;
  criadoEm: string;
};

type VisaoGeralAgenteProps = {
  onVoltar?: () => void;
  onNovoCadastro?: () => void;
  onFilaOffline?: () => void;
};

const prioridadeLabel: Record<PrioridadeCadastro, string> = {
  alta: "Alta",
  media: "Média",
  baixa: "Baixa",
};

function obterDataLocalHoje() {
  // Usa a data local do dispositivo para bater com a rotina diária do agente.
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function dataLocalIso(valor: unknown) {
  if (!valor) return "";
  const data = new Date(String(valor));
  if (Number.isNaN(data.getTime())) return "";

  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function obterPrioridadeCadastro(item: any): PrioridadeCadastro {
  // A lista recente recebe dados do banco e da fila offline, por isso aceita formatos variados.
  const riscoOriginal = String(item.construcao?.grauRisco || item.prioridadeEvacuacao || item.grauRisco || "")
    .toLowerCase()
    .trim();

  if (riscoOriginal === "maxima" || riscoOriginal === "r4" || riscoOriginal === "alta" || riscoOriginal === "r3") {
    return "alta";
  }

  if (riscoOriginal === "r1" || riscoOriginal === "baixa") {
    return "baixa";
  }

  return "media";
}

function obterTotalMoradores(item: any) {
  const totalInformado = Number(item.totalMoradores);
  if (Number.isFinite(totalInformado) && totalInformado > 0) return totalInformado;

  const membros = item.membros ?? item.moradores ?? [];
  return membros.length + (item.responsavel?.nomeCompleto || item.responsavel?.nome_completo ? 1 : 1);
}

function obterIdentificadorCadastro(item: any) {
  return String(
    item.idMoradia ||
      item.id_moradia ||
      item.id ||
      item.offlineId ||
      item.offline_id ||
      item.responsavel?.cpf ||
      item.responsavel?.nomeCompleto ||
      item.responsavel?.nome_completo ||
      ""
  )
    .trim()
    .toLowerCase();
}

function mapearCadastroRecente(item: any, sincronizacao: SincronizacaoCadastro): CadastroRecente {
  // Reduz o agregado completo para as colunas exibidas na visão geral.
  return {
    nome: item.responsavel?.nomeCompleto || item.responsavel?.nome_completo || "Não informado",
    prioridade: obterPrioridadeCadastro(item),
    membros: obterTotalMoradores(item),
    regiao: item.endereco?.bairro || item.endereco?.regiao || "Não informado",
    sincronizacao,
    criadoEm: item.criadoEm || item.data_criacao || item.dataGravacao || item.dataSincronizacao || new Date().toISOString(),
  };
}

function obterClasseSincronizacao(status: SincronizacaoCadastro) {
  if (status === "Sincronizado") return "sincronizado";
  if (status === "Erro") return "erro";
  return "pendente";
}

export default function VisaoGeralAgente({ onVoltar, onNovoCadastro, onFilaOffline }: VisaoGeralAgenteProps) {
  const [listaRecentes, setListaRecentes] = useState<CadastroRecente[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [pesquisaRegiao, setPesquisaRegiao] = useState("");

  const carregarCadastrosDoDia = async (termoBusca = "") => {
    // Junta cadastros já sincronizados com os que ainda estão na fila local.
    setCarregando(true);
    try {
      const hoje = obterDataLocalHoje();
      const termoNormalizado = termoBusca.trim().toLowerCase();

      const cadastrosOfflineHoje = OfflineService.obterCadastrosOffline()
        .filter((item: any) => dataLocalIso(item.dataGravacao || item.criadoEm || item.data_criacao) === hoje)
        .filter((item: any) => {
          if (!termoNormalizado) return true;
          const bairro = String(item.endereco?.bairro || item.endereco?.regiao || "").toLowerCase();
          const nome = String(item.responsavel?.nomeCompleto || item.responsavel?.nome_completo || "").toLowerCase();
          return bairro.includes(termoNormalizado) || nome.includes(termoNormalizado);
        });

      let cadastrosBancoHoje: any[] = [];
      try {
        const paramsBase = {
            dataInicio: hoje,
            dataFim: hoje,
            incluirInativos: "true",
        };

        const consultas = termoNormalizado
          ? [
              api.get("/familias/busca", { params: { ...paramsBase, bairro: termoBusca.trim() } }),
              api.get("/familias/busca", { params: { ...paramsBase, nome: termoBusca.trim() } }),
            ]
          : [api.get("/familias/busca", { params: paramsBase })];

        const respostas = await Promise.allSettled(consultas);
        cadastrosBancoHoje = respostas.flatMap((resultado) => {
          if (resultado.status !== "fulfilled") return [];
          const data = resultado.value.data;
          return data?.registros || data || [];
        });
      } catch (error) {
        console.warn("Não foi possível carregar cadastros sincronizados. Exibindo fila local.", error);
      }

      const idsNoBanco = new Set(cadastrosBancoHoje.map(obterIdentificadorCadastro).filter(Boolean));
      const cadastrosOfflineSemDuplicar = cadastrosOfflineHoje.filter((item: any) => {
        const identificador = obterIdentificadorCadastro(item);
        return !identificador || !idsNoBanco.has(identificador);
      });

      const cadastrosBanco = cadastrosBancoHoje.map((item: any) => mapearCadastroRecente(item, "Sincronizado"));
      const cadastrosOffline = cadastrosOfflineSemDuplicar.map((item: any) =>
        mapearCadastroRecente(
          item,
          item.status === "sincronizado" ? "Sincronizado" : item.status === "erro" ? "Erro" : "Pendente"
        )
      );

      const vistos = new Set<string>();
      const cadastrosDoDia = [...cadastrosBanco, ...cadastrosOffline]
        .sort((a, b) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime())
        .filter((item) => {
          const chave = `${item.nome}-${item.regiao}-${dataLocalIso(item.criadoEm)}`.toLowerCase();
          if (vistos.has(chave)) return false;
          vistos.add(chave);
          return true;
        });

      setListaRecentes(cadastrosDoDia);
    } catch (error) {
      console.error("Falha ao processar cadastros do dia:", error);
    } finally {
      setCarregando(false);
    }
  };

  const pesquisarCadastrosRecentes = () => {
    carregarCadastrosDoDia(pesquisaRegiao);
  };

  useEffect(() => {
    const recarregarHistorico = () => carregarCadastrosDoDia();

    carregarCadastrosDoDia();

    window.addEventListener("focus", recarregarHistorico);
    window.addEventListener("georisco:fila-offline-atualizada", recarregarHistorico);
    return () => {
      window.removeEventListener("focus", recarregarHistorico);
      window.removeEventListener("georisco:fila-offline-atualizada", recarregarHistorico);
    };
  }, []);

  return (
    <main className="visao-agente-page">
      <header className="visao-agente-topbar">
        <button className="visao-agente-voltar" type="button" onClick={onVoltar}>
          Voltar
        </button>

        <nav className="visao-agente-menu" aria-label="Atalhos do agente">
          <button type="button" onClick={onNovoCadastro}>
            <span aria-hidden="true">+</span> Cadastrar
          </button>
          <button type="button" onClick={onFilaOffline}>
            Fila offline
          </button>
        </nav>

        <div className="visao-agente-logo-container">
          <img className="visao-agente-logo-nova" src={logoSecundaria} alt="GeoRisco" />
        </div>
      </header>

      <section className="busca-familia-section">
        <h1>Buscar família</h1>
        <div className="busca-familia-controles">
          <label className="busca-familia-input">
            <span className="sr-only">Buscar família por região</span>
            <input
              type="search"
              value={pesquisaRegiao}
              onChange={(e) => setPesquisaRegiao(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") pesquisarCadastrosRecentes();
              }}
              placeholder="Digite o nome do bairro ou região..."
              aria-label="Buscar família por região"
            />
          </label>
          <button className="buscar-familia-button" type="button" onClick={pesquisarCadastrosRecentes}>
            <img src={pesquisarIcone} alt="" aria-hidden="true" />
            Buscar
          </button>
        </div>
      </section>

      <section className="cadastros-recentes-section" aria-labelledby="cadastros-recentes-titulo">
        <h2 id="cadastros-recentes-titulo">Cadastros realizados hoje</h2>

        <div className="cadastros-recentes-card">
          <div className="cadastros-grid cadastros-header">
            <span>Nome do chefe de família</span>
            <span>Prioridade</span>
            <span>Membros</span>
            <span>Região</span>
            <span>Sincronização</span>
          </div>

          <div className="cadastros-lista">
            {carregando ? (
              <div className="cadastros-estado">Buscando cadastros realizados hoje...</div>
            ) : listaRecentes.length > 0 ? (
              listaRecentes.map((cadastro, i) => (
                <article className="cadastros-grid cadastros-linha" key={`${cadastro.nome}-${cadastro.criadoEm}-${i}`}>
                  <strong>{cadastro.nome}</strong>
                  <span className={`cadastro-prioridade ${cadastro.prioridade}`}>
                    {prioridadeLabel[cadastro.prioridade]}
                  </span>
                  <span>{cadastro.membros}</span>
                  <span>{cadastro.regiao}</span>
                  <span className={`cadastro-sincronizacao ${obterClasseSincronizacao(cadastro.sincronizacao)}`}>
                    {cadastro.sincronizacao}
                  </span>
                </article>
              ))
            ) : (
              <div className="cadastros-estado">Nenhum cadastro realizado hoje.</div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
