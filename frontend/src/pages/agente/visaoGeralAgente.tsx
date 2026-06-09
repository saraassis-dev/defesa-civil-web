import { useState, useEffect } from "react";
import iconeLogo from "../../assets/iconeLogoBranco.svg";
import pesquisarIcone from "../../assets/pesquisar.svg";
import setaIcone from "../../assets/seta.svg";
import api from "../../services/api";
import { getCurrentLocation } from "../../helpers/geolocation.helper";
import "../../styles/visaoGeralAgente.css";

type PrioridadeCadastro = "alta" | "media" | "baixa";

type CadastroRecente = {
  nome: string;
  prioridade: PrioridadeCadastro;
  membros: number;
  regiao: string;
  status: "Ativo" | "Desativado";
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

export default function VisaoGeralAgente({ onVoltar, onNovoCadastro, onFilaOffline }: VisaoGeralAgenteProps) {
  const [listaRecentes, setListaRecentes] = useState<CadastroRecente[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [coordenadas, setCoordenadas] = useState<{ latitude: number; longitude: number } | null>(null);
  const [sincronizandoGps, setSincronizandoGps] = useState(false);
  const [pesquisaRegiao, setPesquisaRegiao] = useState("");

  const idProfissional = localStorage.getItem("profissional-id") || "1";

  async function sincronizarGpsAtual() {
    setSincronizandoGps(true);
    try {
      const location = await getCurrentLocation();
      setCoordenadas({
        latitude: location.latitude,
        longitude: location.longitude,
      });
    } catch (error) {
      console.error("Não foi possível obter a localização nesta tela:", error);
      alert("Erro ao capturar sinal do GPS. Verifique as permissões do dispositivo.");
    } finally {
      setSincronizandoGps(false);
    }
  }

  const carregarHistoricoOperador = async () => {
    setCarregando(true);
    try {
      const filaOfflineBruta = localStorage.getItem("offline-queue");
      const vistoriasOffline = filaOfflineBruta ? JSON.parse(filaOfflineBruta) : [];

      let vistoriasBanco: any[] = [];
      try {
        const resposta = await api.get("/familias/busca", {
          params: { idProfissional }
        });
        vistoriasBanco = resposta.data?.registros || resposta.data || [];
      } catch (err) {
        console.warn("Modo Offline ativo ou falha de rede. Renderizando fila local.");
      }

      const cpfsNoBanco = new Set(
        vistoriasBanco.map((item: any) => (item.responsavel?.cpf || item.responsavel?.nomeCompleto || "").trim().toLowerCase())
      );

      const offlineFiltrado = vistoriasOffline.filter((item: any) => {
        const identificador = (item.responsavel?.cpf || item.responsavel?.nomeCompleto || "").trim().toLowerCase();
        return !cpfsNoBanco.has(identificador);
      });

      const unificacaoDados = [...offlineFiltrado, ...vistoriasBanco];

      const nomesVistos = new Set();
      const dadosSemDuplicados = unificacaoDados.filter((item: any) => {
        const nome = (item.responsavel?.nomeCompleto || item.responsavel?.nome_completo || "").trim().toLowerCase();
        if (nomesVistos.has(nome)) return false;
        nomesVistos.add(nome);
        return true;
      });

      const mapeados: CadastroRecente[] = dadosSemDuplicados.slice(0, 6).map((item: any) => {
        let nivelPrioridade: PrioridadeCadastro = "media";
        const riscoOriginal = String(item.construcao?.grauRisco || item.prioridadeEvacuacao || item.grauRisco || "").toLowerCase().trim();

        if (riscoOriginal === "r4" || riscoOriginal === "alta" || riscoOriginal === "r3") {
          nivelPrioridade = "alta";
        } else if (riscoOriginal === "r1" || riscoOriginal === "baixa") {
          nivelPrioridade = "baixa";
        }

        const totalMoradores = (item.membros?.length || 0) + (item.responsavel?.nomeCompleto ? 1 : 1);

        return {
          nome: item.responsavel?.nomeCompleto || item.responsavel?.nome_completo || "Não informado",
          prioridade: nivelPrioridade,
          membros: totalMoradores,
          regiao: item.endereco?.bairro || item.endereco?.regiao || "Não informado",
          status: item.moradia?.status === "inativo" || item.status === "inativo" ? "Desativado" : "Ativo"
        };
      });

      setListaRecentes(mapeados);
    } catch (error) {
      console.error("Falha ao processar histórico:", error);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarHistoricoOperador();

    window.addEventListener("focus", carregarHistoricoOperador);
    return () => {
      window.removeEventListener("focus", carregarHistoricoOperador);
    };
  }, []);

  return (
    <main className="visao-agente-page">
      <header className="visao-agente-topbar">
        <div className="visao-agente-logo" aria-label="GeoRisc">
          <span className="visao-agente-logo-geo">GEO</span>
          <img className="visao-agente-logo-icon" src={iconeLogo} alt="" aria-hidden="true" />
          <span className="visao-agente-logo-risc">RISC</span>
        </div>

        <button className="visao-agente-voltar" type="button" onClick={onVoltar} aria-label="Voltar">
          <img src={setaIcone} alt="" aria-hidden="true" />
        </button>
      </header>

      <section className="gps-card" aria-label="Status de sincronização do GPS">
        <div>
          <h2>Status de sincronização do GPS</h2>
          {sincronizandoGps ? (
            <p className="gps-card-mensagem">Capturando coordenadas pelo GPS...</p>
          ) : coordenadas ? (
            <div className="gps-card-coordenadas">
              <p>Latitude: {coordenadas.latitude.toFixed(6)}</p>
              <p>Longitude: {coordenadas.longitude.toFixed(6)}</p>
            </div>
          ) : (
            <p className="gps-card-mensagem">Localização ainda não capturada.</p>
          )}
        </div>

        <button type="button" onClick={sincronizarGpsAtual} disabled={sincronizandoGps}>
          {sincronizandoGps ? "Capturando..." : "Sincronizar"}
        </button>
      </section>

      <button className="novo-cadastro-button" type="button" onClick={onNovoCadastro}>
        <span aria-hidden="true">+</span>
        Novo Cadastro de Família
      </button>

      <button className="fila-offline-atalho-button" type="button" onClick={onFilaOffline}>
        Fila Offline
      </button>

      <section className="busca-familia-section">
        <h1>Buscar família</h1>
        <label className="busca-familia-input">
          <span className="sr-only">Buscar família por região</span>
          <input
            type="search"
            value={pesquisaRegiao}
            onChange={(e) => setPesquisaRegiao(e.target.value)}
            placeholder="Digite o nome do bairro ou região..."
            aria-label="Buscar família por região"
          />
          <img src={pesquisarIcone} alt="" aria-hidden="true" />
        </label>
        <button className="buscar-familia-button" type="button">
          <img src={pesquisarIcone} alt="" aria-hidden="true" />
          Buscar
        </button>
      </section>

      <section className="cadastros-recentes-section" aria-labelledby="cadastros-recentes-titulo">
        <h2 id="cadastros-recentes-titulo">Meus Cadastros Recentes</h2>

        <div className="cadastros-recentes-card">
          <div className="cadastros-grid cadastros-header">
            <span>Nome</span>
            <span>Prioridade</span>
            <span>Membros</span>
            <span>Região</span>
            <span>Status</span>
          </div>

          <div className="cadastros-lista">
            {carregando ? (
              <div style={{ textAlign: "center", padding: "20px", color: "#7f8c8d", fontStyle: "italic" }}>
                Buscando cadastros recentes do operador...
              </div>
            ) : listaRecentes.length > 0 ? (
              listaRecentes.map((cadastro, i) => (
                <article className="cadastros-grid cadastros-linha" key={`${cadastro.nome}-${i}`}>
                  <strong>{cadastro.nome}</strong>
                  <span className={`cadastro-prioridade ${cadastro.prioridade}`}>
                    {prioridadeLabel[cadastro.prioridade]}
                  </span>
                  <span>{cadastro.membros}</span>
                  <span>{cadastro.regiao}</span>
                  <span className="cadastro-status">{cadastro.status}</span>
                </article>
              ))
            ) : (
              <div style={{ textAlign: "center", padding: "20px", color: "#7f8c8d", fontStyle: "italic" }}>
                Nenhum cadastro recente realizado por este operador.
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
