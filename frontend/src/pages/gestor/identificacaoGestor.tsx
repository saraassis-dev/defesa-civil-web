import { useState } from "react";
import setaIcone from "../../assets/seta.svg";
import "../../styles/identificacaoAgente.css";

type IdentificacaoGestorProps = {
  onVoltar?: () => void;
  onIdentificado?: () => void;
};

export default function IdentificacaoGestor({ onVoltar, onIdentificado }: IdentificacaoGestorProps) {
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

      if (!nomeOperador || !cpfOperador) {
        setFeedback({ tipo: "erro", texto: "Informe nome e CPF para continuar." });
        return;
      }

      localStorage.setItem("operador-nome", nomeOperador);
      localStorage.setItem("operador-cpf", cpfOperador);
      localStorage.setItem("profissional-nome", nomeOperador);
      localStorage.setItem("profissional-id", "2");
      localStorage.setItem("user-profile", "gestor");

      setFeedback({ tipo: "sucesso", texto: "Gestor identificado para auditoria." });
      onIdentificado?.();
    } catch (error) {
      console.error("Erro na identificacao do gestor:", error);
      setFeedback({ tipo: "erro", texto: "Nao foi possivel registrar a identificacao local." });
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="agente-identificacao-page">
      <button className="agente-identificacao-voltar" type="button" onClick={onVoltar} aria-label="Voltar">
        <img src={setaIcone} alt="" aria-hidden="true" />
      </button>

      <section className="agente-identificacao-card" aria-labelledby="identificacao-gestor-titulo">
        <label className="agente-identificacao-field nome" htmlFor="nome-gestor">
          <span id="identificacao-gestor-titulo">Insira seu nome:</span>
          <input
            id="nome-gestor"
            type="text"
            placeholder="Nome do gestor"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            disabled={carregando}
          />
        </label>

        <label className="agente-identificacao-field cpf" htmlFor="cpf-gestor">
          <span>Insira seu CPF:</span>
          <input
            id="cpf-gestor"
            type="text"
            placeholder="CPF do gestor"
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
