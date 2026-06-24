import logoCompleta from "../../../../assets/logooficial.svg"; // 1. Importa a nova logo unificada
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
        
        {/* 2. Substituímos as tags soltas pelo container unificado */}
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
            placeholder="Ex: 100 ou 001" 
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
