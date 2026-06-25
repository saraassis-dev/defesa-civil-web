import { useState } from "react";
import { formatarCpf, limparCpf } from "../../helpers/mascaras.helper";
import { normalizarTextoAoDigitar, normalizarTextoCapitalizado } from "../../helpers/texto.helper";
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
    // O gestor também precisa ser identificado para assinar ações de edição e arquivamento.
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
      localStorage.setItem("profissional-id", "2");
      localStorage.setItem("user-profile", "gestor");

      setFeedback({ tipo: "sucesso", texto: "Gestor identificado para auditoria." });
      onIdentificado?.();
    } catch (error) {
      console.error("Erro na identificação do gestor:", error);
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

      <section className="agente-identificacao-card" aria-labelledby="identificacao-gestor-titulo">
        <label className="agente-identificacao-field nome" htmlFor="nome-gestor">
          <span id="identificacao-gestor-titulo">Insira seu nome completo:</span>
          <input
            id="nome-gestor"
            type="text"
            placeholder="Ex: Nome Sobrenome"
            value={nome}
            onChange={(e) => setNome(normalizarTextoAoDigitar(e.target.value))}
            disabled={carregando}
            required
          />
        </label>

        <label className="agente-identificacao-field cpf" htmlFor="cpf-gestor">
          <span>Insira seu CPF:</span>
          <input
            id="cpf-gestor"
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
