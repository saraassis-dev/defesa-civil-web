import iconeLogo from "../../assets/iconeLogoBranco.svg";
import "../../styles/fotos.css";

type FotoCadastro = {
  tipo: string;
  preenchida: boolean;
};

type FotosProps = {
  onVoltar?: () => void;
  onConcluir?: () => void;
};

const fotosCadastro: FotoCadastro[] = [
  { tipo: "Fachada", preenchida: true },
  { tipo: "Entorno", preenchida: true },
  { tipo: "Interior", preenchida: false },
];

const sinaisRisco = ["Rachaduras", "Encosta Instavel", "Erosao", "Alagamento Recorrente", "Vegetacao Solta"];

// Fotos e sinais estao mockados para preview; substituir por upload/consulta da API.
function LogoTopo() {
  return (
    <div className="fotos-logo" aria-label="GeoRisc">
      <span className="fotos-logo-geo">GEO</span>
      <img className="fotos-logo-icon" src={iconeLogo} alt="" aria-hidden="true" />
      <span className="fotos-logo-risc">RISC</span>
    </div>
  );
}

export default function Fotos({ onVoltar, onConcluir }: FotosProps) {
  return (
    <main className="fotos-page">
      <header className="fotos-topbar">
        <LogoTopo />

        <nav className="fotos-etapas" aria-label="Etapas do cadastro">
          <button type="button">Residencia</button>
          <button type="button">Familia</button>
          <button className="ativa" type="button">
            Fotos
          </button>
        </nav>
      </header>

      <section className="fotos-section">
        <h1>Fotos da Residencia e Entorno</h1>

        <div className="camera-card" aria-label="Captura de foto">
          <div className="camera-icon" aria-hidden="true" />
        </div>

        <div className="fotos-upload-actions">
          <button className="tirar-foto-button" type="button">
            Tirar Foto
          </button>
          <button className="galeria-button" type="button">
            Selecionar da Galeria
          </button>
        </div>

        <div className="fotos-grid">
          {fotosCadastro.map((foto) => (
            <article className="foto-card" key={foto.tipo}>
              <button type="button">Excluir</button>
              <div className={foto.preenchida ? "foto-preview preenchida" : "foto-preview"} />
              <strong>{foto.tipo}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="fotos-section">
        <h2>Sinais de Risco Observados</h2>

        <div className="sinais-risco-lista">
          {sinaisRisco.map((sinal) => (
            <label key={sinal}>
              <input type="checkbox" />
              {sinal}
            </label>
          ))}
        </div>
      </section>

      <section className="fotos-section">
        <label className="observacoes-fotos-field">
          Observacoes Adicionais
          <textarea />
        </label>
      </section>

      <footer className="fotos-actions">
        <button type="button" onClick={onVoltar}>
          Voltar
        </button>
        <button type="button" onClick={onConcluir}>
          Concluir
        </button>
      </footer>
    </main>
  );
}
