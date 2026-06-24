import logoCompleta from "../../../../assets/logooficial.svg"; // 1. Importa a nova logo unificada
import "../../styles/telaInicial.css";

type TelaInicialProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEntrar: () => void;
};

export default function TelaInicial({ value, onChange, onEntrar }: TelaInicialProps) {
  return (
    <main className="tela-inicial">
      <section className="login-card" aria-labelledby="login-titulo">
        
        {/* 2. Substituímos as 3 tags soltas antigas por uma única div contendo a logo integrada */}
        <div className="login-logo-container">
          <img className="login-logo-nova" src={logoCompleta} alt="Logo GeoRisco" />
        </div>

        <label className="codigo-field" htmlFor="codigo-acesso">
          <span id="login-titulo">Insira seu código:</span>
          <input 
            id="codigo-acesso" 
            type="text" 
            inputMode="numeric"
            maxLength={3}
            placeholder="Ex: 100 ou 001" 
            value={value}
            onChange={onChange}
          />
        </label>

        <button className="entrar-button" type="button" onClick={onEntrar}>
          Entrar
        </button>
      </section>
    </main>
  );
}
