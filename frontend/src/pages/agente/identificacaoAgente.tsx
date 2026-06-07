import { useState } from "react";
import api from "../../services/api"; // Importação do Axios para falar com a porta 3000
import "../../styles/identificacaoAgente.css";

export default function IdentificacaoAgente() {
  // Estados para capturar o Nome e o CPF digitados pelo agente no tablet
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [carregando, setCarregando] = useState(false);

  const lidarComLoginSimulado = async () => {
    if (!nome.trim() || !cpf.trim()) {
      alert("Por favor, preencha o Nome e o CPF antes de entrar!");
      return;
    }

    setCarregando(true);
    try {
      // Envia os dados para a nossa rota simulada no backend (porta 3000)
      const resposta = await api.post("/usuarios/login", {
        nome: nome.trim(),
        cpf: cpf.trim()
      });

      // Pega o ID gerado automaticamente pelo mock do backend
      const idRealDoProfissional = resposta.data.id;

      // Guarda os dados no LocalStorage do navegador
      localStorage.setItem('profissional-id', String(idRealDoProfissional));
      localStorage.setItem('profissional-nome', nome.trim());

      // Força um redirecionamento limpo para atualizar os estados do aplicativo.tsx
      window.location.href = "/agente";

    } catch (error: any) {
      console.error("Erro na identificação do agente:", error);
      alert("Erro ao conectar com o backend. Certifique-se de que rodou 'npm run dev' no terminal do servidor!");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="agente-identificacao-page">
      <section className="agente-identificacao-card" aria-labelledby="identificacao-titulo">

        {/* Input do Nome integrado ao estado React */}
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

        {/* Input do CPF integrado ao estado React */}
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

        {/* Botão original chamando a função assíncrona do Axios */}
        <button
          className="agente-identificacao-button"
          type="button"
          onClick={lidarComLoginSimulado}
          disabled={carregando}
        >
          {carregando ? "Carregando..." : "Entrar"}
        </button>

      </section>
    </main>
  );
}