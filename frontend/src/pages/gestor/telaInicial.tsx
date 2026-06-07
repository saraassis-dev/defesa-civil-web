import iconeLogo from "../../assets/iconeLogo.svg";
import vetorLogo from "../../assets/vetor.svg";
import "../../styles/telaInicial.css";

// 1. Atualizamos os tipos para receber as ferramentas do aplicativo.tsx
type TelaInicialProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEntrar: () => void;
};

export default function TelaInicial({ value, onChange, onEntrar }: TelaInicialProps) {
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
          {/* 2. CONECTAMOS O INPUT: Agora ele escuta e escreve na memória global */}
          <input 
            id="codigo-acesso" 
            type="text" 
            placeholder="xxxxxxxxx" 
            value={value}
            onChange={onChange}
          />
        </label>

        {/* 3. O botão agora dispara a validação do 001/100 */}
        <button className="entrar-button" type="button" onClick={onEntrar}>
          Entrar
        </button>
      </section>
    </main>
  );
}