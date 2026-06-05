import "../../styles/identificacaoAgente.css";

type IdentificacaoAgenteProps = {
  onEntrar?: () => void;
};

// Segunda tela do fluxo mobile do agente; trocar os campos por validacao/API quando autenticar agente.
export default function IdentificacaoAgente({ onEntrar }: IdentificacaoAgenteProps) {
  return (
    <main className="agente-identificacao-page">
      <section className="agente-identificacao-card" aria-labelledby="identificacao-titulo">
        <label className="agente-identificacao-field nome" htmlFor="nome-agente">
          <span id="identificacao-titulo">Insira seu nome:</span>
          <input id="nome-agente" type="text" placeholder="xxxxxxxxx" />
        </label>

        <label className="agente-identificacao-field cpf" htmlFor="cpf-agente">
          <span>Insira seu CPF:</span>
          <input id="cpf-agente" type="text" placeholder="xxxxxxxxx" />
        </label>

        <button className="agente-identificacao-button" type="button" onClick={onEntrar}>
          Entrar
        </button>
      </section>
    </main>
  );
}
