import iconeLogo from "../../assets/iconeLogo.svg";
import vetorLogo from "../../assets/vetor.svg";
import "../../styles/telaInicialAgente.css";

// 1. Atualizamos a tipagem para aceitar o controle de texto vindo do aplicativo.tsx
type TelaInicialAgenteProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEntrar: () => void;
};

export default function TelaInicialAgente({ value, onChange, onEntrar }: TelaInicialAgenteProps) {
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
          {/* 2. CONECTAMOS O INPUT: Agora ele captura o texto do Agente em tempo real */}
          <input 
            id="codigo-acesso-agente" 
            type="text" 
            placeholder="xxxxxxxxx" 
            value={value}
            onChange={onChange}
          />
        </label>

        {/* 3. O botão dispara a validação para checar se o código digitado foi '100' */}
        <button className="agente-entrar-button" type="button" onClick={onEntrar}>
          Entrar
        </button>
      </section>
    </main>
  );
}