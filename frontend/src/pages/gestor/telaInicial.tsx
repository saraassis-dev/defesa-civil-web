import iconeLogo from "../../assets/iconeLogo.svg";
import vetorLogo from "../../assets/vetor.svg";
import "../../styles/telaInicial.css";

type TelaInicialProps = {
  // Hoje apenas avanca para a lista; aqui entra a validacao do codigo de acesso quando houver endpoint.
  onEntrar: () => void;
};

export default function TelaInicial({ onEntrar }: TelaInicialProps) {
  return (
    <main className="tela-inicial">
      <section className="login-card" aria-labelledby="login-titulo">
        <img className="login-logo-vetor" src={vetorLogo} alt="" aria-hidden="true" />
        <div className="login-logo" aria-label="GeoRisc">
          <span className="login-logo-geo">GEO</span>
          <span className="login-logo-risc">RISC</span>
        </div>
        <img className="login-logo-icon" src={iconeLogo} alt="" aria-hidden="true" />

        <label className="codigo-field" htmlFor="codigo-acesso">
          <span id="login-titulo">Insira seu codigo:</span>
          <input id="codigo-acesso" type="text" placeholder="xxxxxxxxx" />
        </label>

        <button className="entrar-button" type="button" onClick={onEntrar}>
          Entrar
        </button>
      </section>
    </main>
  );
}
