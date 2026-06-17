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

  const lidarComLoginSimulado = async () => {
    if (!cpf.trim()) {
      setFeedback({ tipo: "erro", texto: "Informe o CPF para entrar." });
      return;
    }

    setCarregando(true);
    setFeedback(null);

    try {
      // Ajuste atual: a identificação do agente é feita pelo CPF cadastrado no Supabase.
      const resposta = await api.post("/usuarios/login", {
        cpf: cpf.trim()
      });

      const idRealDoProfissional = resposta.data.id;
      const nomeProfissional = resposta.data.nome || nome.trim() || "Agente";

      localStorage.setItem("profissional-id", String(idRealDoProfissional));
      localStorage.setItem("profissional-nome", nomeProfissional);
      if (resposta.data.perfil) {
        localStorage.setItem("user-profile", resposta.data.perfil);
      }

      setFeedback({ tipo: "sucesso", texto: "Agente identificado com sucesso." });
      window.location.href = "/agente";
    } catch (error: any) {
      console.error("Erro na identificação do agente:", error);
      const status = error?.response?.status;
      const mensagemBackend = error?.response?.data?.erro || error?.response?.data?.mensagem;

      if (status === 400) {
        setFeedback({ tipo: "erro", texto: mensagemBackend || "Informe um CPF válido." });
      } else if (status === 404) {
        setFeedback({ tipo: "erro", texto: mensagemBackend || "CPF não cadastrado." });
      } else if (!error?.response) {
        setFeedback({ tipo: "erro", texto: "Erro de conexão com o backend. Verifique se o servidor está rodando na porta 3000." });
      } else {
        setFeedback({ tipo: "erro", texto: mensagemBackend || "Não foi possível identificar o agente agora." });
      }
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
            placeholder="xxxxxxxxx"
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
            placeholder="xxxxxxxxx"
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
            disabled={carregando}
          />
        </label>

        <button
          className="agente-identificacao-button"
          type="button"
          onClick={lidarComLoginSimulado}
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
