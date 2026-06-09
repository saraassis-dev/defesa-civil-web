import iconeLogo from "../../assets/iconeLogoBranco.svg";
import pesquisarIcone from "../../assets/pesquisar.svg";
import setaIcone from "../../assets/seta.svg";
import "../../styles/visaoGeralAgente.css";

type PrioridadeCadastro = "alta" | "media" | "baixa";

type CadastroRecente = {
  nome: string;
  prioridade: PrioridadeCadastro;
  membros: number;
  regiao: string;
  status: "Ativo";
};

type VisaoGeralAgenteProps = {
  onVoltar?: () => void;
  onNovoCadastro?: () => void;
  onFilaOffline?: () => void;
};

const cadastrosRecentes: CadastroRecente[] = [
  { nome: "Maria Silva", prioridade: "alta", membros: 3, regiao: "Sitio dos Vianas", status: "Ativo" },
  { nome: "Joao Carlos", prioridade: "alta", membros: 2, regiao: "Parque Miami", status: "Ativo" },
  { nome: "Larissa Oliveira", prioridade: "baixa", membros: 3, regiao: "Sitio dos Vianas", status: "Ativo" },
  { nome: "Manuel Goncalves", prioridade: "media", membros: 4, regiao: "Cata Preta", status: "Ativo" },
  { nome: "Jose Almeida", prioridade: "media", membros: 3, regiao: "Sitio dos Vianas", status: "Ativo" },
  { nome: "Bruno Leon", prioridade: "baixa", membros: 1, regiao: "Jardim Alzira Franco", status: "Ativo" },
];

const prioridadeLabel: Record<PrioridadeCadastro, string> = {
  alta: "Alta",
  media: "Media",
  baixa: "Baixa",
};

export default function VisaoGeralAgente({ onVoltar, onNovoCadastro, onFilaOffline }: VisaoGeralAgenteProps) {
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

      <section className="gps-card" aria-label="Status de sincronizacao do GPS">
        <div>
          <h2>Status de sincronizacao do GPS</h2>
          <p>-23.6642, -46.5383</p>
        </div>

        <button type="button">Sincronizar</button>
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
          <input type="search" defaultValue="Sitio dos Vianas" aria-label="Buscar familia por regiao" />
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
            <span>Regiao</span>
            <span>Status</span>
          </div>

          <div className="cadastros-lista">
            {cadastrosRecentes.map((cadastro) => (
              <article className="cadastros-grid cadastros-linha" key={cadastro.nome}>
                <strong>{cadastro.nome}</strong>
                <span className={`cadastro-prioridade ${cadastro.prioridade}`}>
                  {prioridadeLabel[cadastro.prioridade]}
                </span>
                <span>{cadastro.membros}</span>
                <span>{cadastro.regiao}</span>
                <span className="cadastro-status">{cadastro.status}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
