import { useState } from "react";
import api from "../../services/api";
import { formatarCpf, limparCpf } from "../../helpers/mascaras.helper";
import { normalizarTextoAoDigitar, normalizarTextoCapitalizado } from "../../helpers/texto.helper";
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
    // A identificação local alimenta os headers de auditoria enviados nas requisições.
    setFeedback(null);

    try {
      const nomeOperador = normalizarTextoCapitalizado(nome);
      const cpfOperador = limparCpf(cpf);
      const nomeCompletoInformado = nomeOperador.split(/\s+/).filter(Boolean).length >= 2;

      if (!nomeCompletoInformado || cpfOperador.length !== 11) {
        setFeedback({ tipo: "erro", texto: "Informe nome completo e CPF com 11 números para continuar." });
        return;
      }

      setCarregando(true);

      localStorage.setItem("operador-nome", nomeOperador);
      localStorage.setItem("operador-cpf", cpfOperador);
      localStorage.setItem("profissional-nome", nomeOperador);
      localStorage.setItem("user-profile", "agente_campo");
      localStorage.removeItem("profissional-id");

      setFeedback({ tipo: "sucesso", texto: "Operador identificado para auditoria." });
      window.location.href = "/agente";
    } catch (error) {
      console.error("Erro na identificação do operador:", error);
      setFeedback({ tipo: "erro", texto: "Não foi possível registrar a identificação local." });
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="agente-identificacao-page">
      <button className="agente-identificacao-voltar" type="button" onClick={onVoltar}>
        Voltar
      </button>

      <section className="agente-identificacao-card" aria-labelledby="identificacao-titulo">
        <label className="agente-identificacao-field nome" htmlFor="nome-agente">
          <span id="identificacao-titulo">Insira seu nome completo:</span>
          <input
            id="nome-agente"
            type="text"
            placeholder="Ex: Nome e Sobrenome"
            value={nome}
            onChange={(e) => setNome(normalizarTextoAoDigitar(e.target.value))}
            disabled={carregando}
            required
          />
        </label>

        <label className="agente-identificacao-field cpf" htmlFor="cpf-agente">
          <span>Insira seu CPF:</span>
          <input
            id="cpf-agente"
            type="text"
            inputMode="numeric"
            maxLength={14}
            placeholder="Ex: 000.000.000-00"
            value={cpf}
            onChange={(e) => setCpf(formatarCpf(e.target.value))}
            disabled={carregando}
            required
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
