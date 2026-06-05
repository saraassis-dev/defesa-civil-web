import iconeLogo from "../../assets/iconeLogo.svg";
import vetorLogo from "../../assets/vetor.svg";
import "../../styles/telaInicialAgente.css";

type TelaInicialAgenteProps = {
  onEntrar?: () => void;
};

// Tela inicial do agente; a validacao real do codigo entra no onEntrar ou em um service de auth.
export default function TelaInicialAgente({ onEntrar }: TelaInicialAgenteProps) {
  return (
    <main className="agente-inicial-page">
      <section className="agente-login-card" aria-labelledby="agente-login-titulo">
        <img className="agente-logo-vetor" src={vetorLogo} alt="" aria-hidden="true" />

        <div className="agente-logo" aria-label="GeoRisc">
          <span className="agente-logo-geo">GEO</span>
          <span className="agente-logo-risc">RISC</span>
        </div>

        <img className="agente-logo-icon" src={iconeLogo} alt="" aria-hidden="true" />

        <label className="agente-codigo-field" htmlFor="codigo-acesso-agente">
          <span id="agente-login-titulo">Insira seu codigo:</span>
          <input id="codigo-acesso-agente" type="text" placeholder="xxxxxxxxx" />
        </label>

        <button className="agente-entrar-button" type="button" onClick={onEntrar}>
          Entrar
        </button>
      </section>
    </main>
  );
}
