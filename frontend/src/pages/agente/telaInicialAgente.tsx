import logoCompleta from "../../../../assets/logooficial.svg";
import "../../styles/telaInicialAgente.css";

type TelaInicialAgenteProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEntrar: () => void;
};

export default function TelaInicialAgente({ value, onChange, onEntrar }: TelaInicialAgenteProps) {
  return (
    <main className="agente-inicial-page">
      <section className="agente-login-card" aria-labelledby="agente-login-titulo">
        {/* Logo oficial exibida na entrada do perfil de agente. */}
        <div className="agente-logo-container">
          <img className="agente-logo-nova" src={logoCompleta} alt="Logo GeoRisco" />
        </div>

        <label className="agente-código-field" htmlFor="código-acesso-agente">
          <span id="agente-login-titulo">Insira seu código:</span>
          <input
            id="código-acesso-agente"
            type="text"
            inputMode="numeric"
            maxLength={3}
            placeholder="Ex: XXX"
            value={value}
            onChange={onChange}
          />
        </label>

        <button className="agente-entrar-button" type="button" onClick={onEntrar}>
          Entrar
        </button>
      </section>
    </main>
  );
}
