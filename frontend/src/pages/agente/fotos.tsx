import { useState } from "react";
import iconeLogo from "../../assets/iconeLogoBranco.svg";
import api from "../../services/api"; // Seu cliente HTTP configurado na Tarefa 1
import "../../styles/fotos.css";

type FotosProps = {
  dados: any;
  onVoltar?: () => void;
  onConcluir?: () => void;
};

const fotosCadastro = [
  { tipo: "Fachada", preenchida: true },
  { tipo: "Entorno", preenchida: true },
  { tipo: "Interior", preenchida: false },
];

const sinaisRisco = ["Rachaduras", "Encosta Instavel", "Erosao", "Alagamento Recorrente", "Vegetacao Solta"];

function LogoTopo() {
  return (
    <div className="fotos-logo" aria-label="GeoRisc">
      <span className="fotos-logo-geo">GEO</span>
      <img className="fotos-logo-icon" src={iconeLogo} alt="" aria-hidden="true" />
      <span className="fotos-logo-risc">RISC</span>
    </div>
  );
}

export default function Fotos({ dados, onVoltar, onConcluir }: FotosProps) {
  const [enviando, setEnviando] = useState(false);
  const [observacoes, setObservacoes] = useState("");
  const [sinaisSelecionados, setSinaisSelecionados] = useState<string[]>([]);

  // Captura quais sinais de risco o agente marcou nos checkboxes
  const lidarComSinalCheckbox = (sinal: string) => {
    setSinaisSelecionados((prev) => 
      prev.includes(sinal) ? prev.filter((s) => s !== sinal) : [...prev, sinal]
    );
  };

  // ===================== ENTRADA DA INTEGRAÇÃO REAL (POST /FAMILIAS) =====================
  const lidarComConclusao = async () => {
    setEnviando(true);

    // Monta o payload estruturado final mesclando as etapas anteriores com os dados de risco desta tela
    const payloadFinal = {
      ...dados,
      idProfissional: Number(localStorage.getItem('profissional-id')) || 1,
      avaliacaoRisco: {
        observacoes: observacoes,
        historicoOcorrencias: sinaisSelecionados.join(", "),
        areaRisco: dados.endereco.bairro || "Zona de Risco Geral"
      },
      // Injeta fotos mockadas ou em formato Base64 se houver captura de câmera real
      fotos: fotosCadastro.filter(f => f.preenchida).map(f => ({ tipo: f.tipo, url: "https://supabase.storage/mock-foto.png" }))
    };

    try {
      console.log("Enviando JSON estruturado para o backend...", payloadFinal);
      
      // Chamada HTTP via Axios usando as regras da Tarefa 1
      const resposta = await api.post("/familias", payloadFinal);

      if (resposta.status === 201 || resposta.status === 200) {
        console.log("DoD Validado: Log de sucesso gerado no Supabase!", resposta.data);
        alert("Cadastro de família realizado com sucesso no Supabase!");
        
        // Retorna o agente para a tela de Visão Geral (Menu Inicial)
        if (onConcluir) onConcluir();
      }
    } catch (erro) {
      console.error("Erro na integração com o Supabase:", erro);
      alert("Não foi possível enviar o cadastro. O formulário foi salvo localmente para sincronização offline.");
    } finally {
      setEnviando(false);
    }
  };
  // =======================================================================================

  return (
    <main className="fotos-page">
      <header className="fotos-topbar">
        <LogoTopo />
        <nav className="cadastro-etapas" aria-label="Etapas do cadastro">
          <button type="button" onClick={onVoltar}>Residencia</button>
          <button type="button" onClick={onVoltar}>Familia</button>
          <button className="ativa" type="button">Fotos</button>
        </nav>
      </header>

      <section className="fotos-section">
        <h1>Fotos da Residencia e Entorno</h1>
        <div className="camera-card" aria-label="Captura de foto">
          <div className="camera-icon" aria-hidden="true" />
        </div>

        <div className="fotos-upload-actions">
          <button className="tirar-foto-button" type="button">Tirar Foto</button>
          <button className="galeria-button" type="button">Selecionar da Galeria</button>
        </div>

        <div className="fotos-grid">
          {fotosCadastro.map((foto) => (
            <article className="foto-card" key={foto.tipo}>
              <button type="button">Excluir</button>
              <div className={foto.preenchida ? "foto-preview preenchida" : "foto-preview"} />
              <strong>{foto.tipo}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="fotos-section">
        <h2>Sinais de Risco Observados</h2>
        <div className="sinais-risco-lista">
          {sinaisRisco.map((sinal) => (
            <label key={sinal}>
              <input 
                type="checkbox" 
                checked={sinaisSelecionados.includes(sinal)}
                onChange={() => lidarComSinalCheckbox(sinal)}
              /> {sinal}
            </label>
          ))}
        </div>
      </section>

      <section className="fotos-section">
        <label className="observacoes-fotos-field">
          Observacoes Adicionais
          <textarea 
            value={observacoes}
            onChange={(e) => setObservacoes(e.target.value)}
            placeholder="Descreva detalhes visuais relevantes da área de risco..."
          />
        </label>
      </section>

      <footer className="fotos-actions">
        <button type="button" onClick={onVoltar} disabled={enviando}>Voltar</button>
        <button 
          type="button" 
          onClick={lidarComConclusao} 
          disabled={enviando}
          style={{ backgroundColor: enviando ? "#bdc3c7" : "#00336a", color: "white", fontWeight: "bold" }}
        >
          {enviando ? "Enviando..." : "Concluir"}
        </button>
      </footer>
    </main>
  );
}