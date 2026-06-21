import { useEffect, useState } from "react";
import pesquisarIcone from "../../assets/pesquisar.svg";
import setaIcone from "../../assets/seta.svg";
import api from "../../services/api";
import { OfflineService } from "../../services/offline.service";
import { getCurrentLocation } from "../../helpers/geolocation.helper";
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
  media: "Media",
  baixa: "Baixa",
};

function obterDataLocalHoje() {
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
  return {
    nome: item.responsavel?.nomeCompleto || item.responsavel?.nome_completo || "Nao informado",
    prioridade: obterPrioridadeCadastro(item),
    membros: obterTotalMoradores(item),
    regiao: item.endereco?.bairro || item.endereco?.regiao || "Nao informado",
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
  const [coordenadas, setCoordenadas] = useState<{ latitude: number; longitude: number } | null>(null);
  const [sincronizandoGps, setSincronizandoGps] = useState(false);
  const [pesquisaRegiao, setPesquisaRegiao] = useState("");

  async function sincronizarGpsAtual() {
    setSincronizandoGps(true);
    try {
      const location = await getCurrentLocation();
      setCoordenadas({
        latitude: location.latitude,
        longitude: location.longitude,
      });
    } catch (error) {
      console.error("Nao foi possivel obter a localizacao nesta tela:", error);
      alert("Erro ao capturar sinal do GPS. Verifique as permissoes do dispositivo.");
    } finally {
      setSincronizandoGps(false);
    }
  }

  const carregarCadastrosDoDia = async (termoBusca = "") => {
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
        console.warn("Nao foi possivel carregar cadastros sincronizados. Exibindo fila local.", error);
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
        <div className="visao-agente-logo-container">
          <img className="visao-agente-logo-nova" src={logoSecundaria} alt="GeoRisco" />
        </div>

        <button className="visao-agente-voltar" type="button" onClick={onVoltar} aria-label="Voltar">
          <img src={setaIcone} alt="" aria-hidden="true" />
        </button>
      </header>

      <section className="gps-card" aria-label="Status de sincronizacao do GPS">
        <div>
          <h2>Status de sincronizacao do GPS</h2>
          {sincronizandoGps ? (
            <p className="gps-card-mensagem">Capturando coordenadas pelo GPS...</p>
          ) : coordenadas ? (
            <div className="gps-card-coordenadas">
              <p>Latitude: {coordenadas.latitude.toFixed(6)}</p>
              <p>Longitude: {coordenadas.longitude.toFixed(6)}</p>
            </div>
          ) : (
            <p className="gps-card-mensagem">Localizacao ainda nao capturada.</p>
          )}
        </div>

        <button type="button" onClick={sincronizarGpsAtual} disabled={sincronizandoGps}>
          {sincronizandoGps ? "Capturando..." : "Sincronizar"}
        </button>
      </section>

      <button className="novo-cadastro-button" type="button" onClick={onNovoCadastro}>
        <span aria-hidden="true">+</span>
        Novo Cadastro de Familia
      </button>

      <button className="fila-offline-atalho-button" type="button" onClick={onFilaOffline}>
        Fila Offline
      </button>

      <section className="busca-familia-section">
        <h1>Buscar familia</h1>
        <label className="busca-familia-input">
          <span className="sr-only">Buscar familia por regiao</span>
          <input
            type="search"
            value={pesquisaRegiao}
            onChange={(e) => setPesquisaRegiao(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                pesquisarCadastrosRecentes();
              }
            }}
            placeholder="Digite o nome do bairro ou regiao..."
            aria-label="Buscar familia por regiao"
          />
          <img src={pesquisarIcone} alt="" aria-hidden="true" />
        </label>
        <button className="buscar-familia-button" type="button" onClick={pesquisarCadastrosRecentes}>
          <img src={pesquisarIcone} alt="" aria-hidden="true" />
          Buscar
        </button>
      </section>

      <section className="cadastros-recentes-section" aria-labelledby="cadastros-recentes-titulo">
        <h2 id="cadastros-recentes-titulo">Cadastros realizados hoje</h2>

        <div className="cadastros-recentes-card">
          <div className="cadastros-grid cadastros-header">
            <span>Nome do chefe de familia</span>
            <span>Prioridade</span>
            <span>Membros</span>
            <span>Regiao</span>
            <span>Sincronizacao</span>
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
