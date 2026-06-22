import { useState } from "react";
import setaIcone from "../../assets/seta.svg";
import api from "../../services/api";
import "../../styles/identificacaoAgente.css";

type IdentificacaoAgenteProps = {
  onVoltar?: () => void;
};

export default function IdentificacaoAgente({ onVoltar }: IdentificacaoAgenteProps) {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [feedback, setFeedback] = useState<{ tipo: "erro" | "sucesso"; texto: string } | null>(null);

  const lidarComEntrada = () => {
    setCarregando(true);
    setFeedback(null);

    try {
      const nomeOperador = nome.trim();
      const cpfOperador = cpf.trim();

      localStorage.setItem("operador-nome", nomeOperador);
      localStorage.setItem("operador-cpf", cpfOperador);
      localStorage.setItem("profissional-nome", nomeOperador);
      localStorage.setItem("user-profile", "agente_campo");
      localStorage.removeItem("profissional-id");

      setFeedback({ tipo: "sucesso", texto: "Operador identificado para auditoria." });
      window.location.href = "/agente";
    } catch (error) {
      console.error("Erro na identificacao do operador:", error);
      setFeedback({ tipo: "erro", texto: "Não foi possível registrar a identificação local." });
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="agente-identificacao-page">
      <button className="agente-identificacao-voltar" type="button" onClick={onVoltar} aria-label="Voltar">
        <img src={setaIcone} alt="" aria-hidden="true" />
      </button>

      <section className="agente-identificacao-card" aria-labelledby="identificacao-titulo">
        <label className="agente-identificacao-field nome" htmlFor="nome-agente">
          <span id="identificacao-titulo">Insira seu nome:</span>
          <input
            id="nome-agente"
            type="text"
            placeholder="Nome do operador"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            disabled={carregando}
          />
        </label>

        <label className="agente-identificacao-field cpf" htmlFor="cpf-agente">
          <span>Insira seu CPF:</span>
          <input
            id="cpf-agente"
            type="text"
            placeholder="CPF do operador"
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
            disabled={carregando}
          />
        </label>

        <button
          className="agente-identificacao-button"
          type="button"
          onClick={lidarComEntrada}
          disabled={carregando}
        >
          {carregando ? "Carregando..." : "Entrar"}
        </button>

        {feedback && (
          <p className={`agente-identificacao-feedback ${feedback.tipo}`}>
            {feedback.texto}
          </p>
        )}
      </section>
    </main>
  );
}
