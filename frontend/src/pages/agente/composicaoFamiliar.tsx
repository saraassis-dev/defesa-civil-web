import { useState, useEffect } from "react";
import "../../styles/composicaoFamiliar.css";
import logoSecundaria from "../../../../assets/logosecundaria.svg";

type ComposicaoFamiliarProps = {
  dados: any;
  onAtualizarDados: (novosDados: any) => void;
  onVoltar?: () => void;
  onCancelar?: () => void;
  onProximo?: () => void;
  onSalvarCadastro?: () => void;
  onAdicionarMembro?: () => void;
  onEditarMembro?: (indice?: number) => void;
  onEditarAnimal?: (indice?: number) => void;
};

const deficiencias = ["Motora", "Visual", "Auditiva", "Intelectual"];
const mobilidades = ["Sem restrição", "Mobilidade reduzida", "Acamado"];
const mapaDeficiencias: Record<string, string> = {
  Motora: "motora",
  Visual: "visual",
  Auditiva: "auditiva",
  Intelectual: "intelectual",
};
const mapaDeficienciasVisual: Record<string, string> = {
  motora: "Motora",
  visual: "Visual",
  auditiva: "Auditiva",
  intelectual: "Intelectual",
};

// ALTERADO APENAS AQUI: Ajuste estrutural focado na logo unificada global
function LogoTopo() {
  return (
    <div className="visao-agente-logo-container">
      <img
        className="visao-agente-logo-nova"
        src={logoSecundaria}
        alt="Logo GeoRisco"
      />
    </div>
  );
}

function formatarEspecie(especie: string) {
  const especies: Record<string, string> = {
    cao: "Cachorro",
    cachorro: "Cachorro",
    gato: "Gato",
    ave: "Ave",
    outro: "Outro",
  };

  return especies[especie] ?? especie ?? "Animal";
}

export default function ComposicaoFamiliar({
  dados,
  onAtualizarDados,
  onVoltar,
  onCancelar,
  onProximo,
  onSalvarCadastro,
  onAdicionarMembro,
  onEditarMembro,
  onEditarAnimal,
}: ComposicaoFamiliarProps) {
  const anoAtual = new Date().getFullYear();

  // ===================== ESTADOS REATIVOS DA SEÇÃO DE SAÚDE DINÂMICA =====================
  const [moradorSelecionadoId, setMoradorSelecionadoId] = useState("responsavel");
  const [deficienciasMarcadas, setDeficienciasMarcadas] = useState<string[]>([]);
  const [mobilidadeSelecionada, setMobilidadeSelecionada] = useState("Sem restrição");
  const [observacoesSaude, setObservacoesSaude] = useState("");

  const totalMembros =
    dados.membros.length + (dados.responsavel.nomeCompleto ? 1 : 0);

  let qtdCriancas = 0;
  let qtdIdosos = 0;

  const todosMoradores = [...dados.membros];

  if (dados.responsavel.nomeCompleto) {
    todosMoradores.push(dados.responsavel);
  }

  todosMoradores.forEach((morador) => {
    if (morador.dataNascimento) {
      const anoNasc =
        Number(morador.dataNascimento.split("-")[0]) ||
        Number(morador.dataNascimento.split("/")[2]);

      if (anoNasc) {
        const idade = anoAtual - anoNasc;

        if (idade <= 12) {
          qtdCriancas++;
        }

        if (idade >= 60) {
          qtdIdosos++;
        }
      }
    }
  });

  const resumoFamilia = [
    { label: "Crianças (0 - 12)", valor: qtdCriancas },
    { label: "Idosos (60+)", valor: qtdIdosos },
    { label: "Gestantes", valor: 0 },
    { label: "Total", valor: totalMembros },
  ];

  // ===================== MONITOR DE TROCA DE MORADOR (DROPDOWN) =====================
  useEffect(() => {
    let moradorAtual: any = null;

    if (moradorSelecionadoId === "responsavel") {
      moradorAtual = dados.responsavel;
    } else {
      moradorAtual = dados.membros[Number(moradorSelecionadoId)];
    }

    if (moradorAtual) {
      const vul = moradorAtual.vulnerabilidade || {};

      // Traduz o formato do banco de volta para a exibição visual amigável do componente
      const mobBanco = vul.tipoMobilidade || "normal";
      if (mobBanco === "mobilidade_reduzida" || mobBanco === "reduzida") setMobilidadeSelecionada("Mobilidade reduzida");
      else if (mobBanco === "acamado") setMobilidadeSelecionada("Acamado");
      else setMobilidadeSelecionada("Sem restrição");

      setObservacoesSaude(vul.observacao || vul.doencasCronicas || vul.observacoes || "");

      // Traduz as deficiências vindas do banco de dados (ex: "motora,visual") para o estado do formulário
      if (vul.tipoDeficiencia) {
        const arrayFormatado = String(vul.tipoDeficiencia)
          .split(",")
          .map((d: string) => mapaDeficienciasVisual[d.trim().toLowerCase()])
          .filter(Boolean);
        setDeficienciasMarcadas(arrayFormatado);
      } else {
        setDeficienciasMarcadas([]);
      }
    }
  }, [moradorSelecionadoId, dados.responsavel, dados.membros]);

  // ===================== SALVAMENTO EM TEMPO REAL NO ESTADO GLOBAL COM MAPEAMENTO BACKEND =====================
  const atualizarSaudeMorador = (tipoMobilidadeVisual: string, tipoDeficienciaArray: string[], observacoes: string) => {

    // Converte o texto da tela para as chaves normalizadas aceitas pelo banco/API (Evita o erro de validação offline)
    let mobilidadeMapeada = "normal";
    if (tipoMobilidadeVisual === "Mobilidade reduzida") {
      mobilidadeMapeada = "reduzida";
    } else if (tipoMobilidadeVisual === "Acamado") {
      mobilidadeMapeada = "acamado";
    }

    const deficienciasNormalizadas = tipoDeficienciaArray
      .map((deficiencia) => mapaDeficiencias[deficiencia] ?? deficiencia.toLowerCase())
      .filter(Boolean);

    const moradorAtual = moradorSelecionadoId === "responsavel"
      ? dados.responsavel
      : dados.membros[Number(moradorSelecionadoId)];

    const dadosVulnerabilidade = {
      ...(moradorAtual?.vulnerabilidade ?? {}),
      tipoMobilidade: mobilidadeMapeada,
      tipoDeficiencia: deficienciasNormalizadas.length > 0
        ? deficienciasNormalizadas.join(",")
        : "nenhuma",
      observacao: observacoes
    };

    if (moradorSelecionadoId === "responsavel") {
      onAtualizarDados({
        responsavel: {
          ...dados.responsavel,
          vulnerabilidade: dadosVulnerabilidade
        }
      });
    } else {
      const indexMembro = Number(moradorSelecionadoId);
      const copiaMembros = [...dados.membros];
      if (copiaMembros[indexMembro]) {
        copiaMembros[indexMembro] = {
          ...copiaMembros[indexMembro],
          vulnerabilidade: dadosVulnerabilidade
        };
        onAtualizarDados({ membros: copiaMembros });
      }
    }
  };

  const lidarMudancaDeficiencia = (deficiencia: string) => {
    const novasDeficiencias = deficienciasMarcadas.includes(deficiencia)
      ? deficienciasMarcadas.filter(d => d !== deficiencia)
      : [...deficienciasMarcadas, deficiencia];

    setDeficienciasMarcadas(novasDeficiencias);
    atualizarSaudeMorador(mobilidadeSelecionada, novasDeficiencias, observacoesSaude);
  };

  return (
    <main className="composicao-page">
      <header className="composicao-topbar cadastro-fluxo-topbar">
        <LogoTopo />

        <nav className="cadastro-etapas" aria-label="Etapas do cadastro">
          <button type="button" onClick={onVoltar}>
            Residência
          </button>

          <button className="ativa" type="button">
            Família
          </button>

          <button type="button" onClick={onProximo}>
            Fotos
          </button>
        </nav>

        <div className="cadastro-topbar-actions">
          <button className="cancelar" type="button" onClick={onCancelar}>Cancelar</button>
          <button type="button" onClick={onVoltar}>Voltar</button>
          <button type="button" onClick={onProximo}>Avançar</button>
          <button className="salvar-cadastro" type="button" onClick={onSalvarCadastro}>Salvar cadastro</button>
        </div>
      </header>

      <section className="composicao-section">
        <div className="composicao-section-header">
          <h1>Composição Familiar</h1>
        </div>

        <div className="membros-lista">
          {dados.responsavel.nomeCompleto && (
            <article
              className="membro-card"
              style={{ borderLeft: "4px solid #00336a" }}
            >
              <div>
                <strong>{dados.responsavel.nomeCompleto}</strong>
                <span>Responsável Familiar</span>
                <span>{dados.responsavel.dataNascimento}</span>
              </div>

              <span
                className="membro-status"
                style={{ background: "#e1f5fe", color: "#0288d1" }}
              >
                Chefe
              </span>
            </article>
          )}

          <button className="composicao-adicionar-button" type="button" onClick={onAdicionarMembro}>
            <span aria-hidden="true">+</span> Adicionar Membro
          </button>

          {dados.membros.length === 0 ? (
            <p style={{ color: "#7f8c8d", fontStyle: "italic", padding: "10px 0" }}>
              Nenhum membro foi cadastrado.
            </p>
          ) : (
            dados.membros.map((membro: any, index: number) => (
              <article className="membro-card" key={index}>
                <div>
                  <strong>{membro.nomeCompleto || membro.nome || "Não informado"}</strong>
                  <span>{membro.parentesco || "Outro"}</span>
                  <span>{membro.dataNascimento}</span>
                </div>

                <span className="membro-status">Ativo</span>

                <button type="button" onClick={() => onEditarMembro?.(index)}>
                  Editar
                </button>
              </article>
            ))
          )}
        </div>

        <div className="resumo-familia-grid">
          {resumoFamilia.map((item) => (
            <div className="resumo-familia-card" key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.valor}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="composicao-section">
        <h2>Saúde, Deficiência e Mobilidade</h2>

        <div className="saude-card">
          <label>
            Selecione o morador
            <select
              value={moradorSelecionadoId}
              onChange={(e) => setMoradorSelecionadoId(e.target.value)}
            >
              {dados.responsavel.nomeCompleto && (
                <option value="responsavel">
                  {dados.responsavel.nomeCompleto} (Resp.)
                </option>
              )}

              {dados.membros.map((membro: any, index: number) => (
                <option key={index} value={String(index)}>
                  {membro.nomeCompleto || membro.nome || `Morador ${index + 1}`}
                </option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend>Tipo de Deficiência (PCD)</legend>

            <div className="checkbox-grid">
              {deficiencias.map((deficiencia) => (
                <label key={deficiencia}>
                  <input
                    type="checkbox"
                    checked={deficienciasMarcadas.includes(deficiencia)}
                    onChange={() => lidarMudancaDeficiencia(deficiencia)}
                  /> {deficiencia}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Mobilidade</legend>

            <div className="radio-list">
              {mobilidades.map((mobilidade) => (
                <label key={mobilidade}>
                  <input
                    type="radio"
                    name="mobilidade-dinamica"
                    value={mobilidade}
                    checked={mobilidadeSelecionada === mobilidade}
                    onChange={(e) => {
                      setMobilidadeSelecionada(e.target.value);
                      atualizarSaudeMorador(e.target.value, deficienciasMarcadas, observacoesSaude);
                    }}
                  />{" "}
                  {mobilidade}
                </label>
              ))}
            </div>
          </fieldset>

          <label>
            Doenças crônicas / Observações
            <textarea
              placeholder="Ex: Diabetes, Hipertensão, uso de cadeira de rodas..."
              value={observacoesSaude}
              onChange={(e) => {
                setObservacoesSaude(e.target.value);
                atualizarSaudeMorador(mobilidadeSelecionada, deficienciasMarcadas, e.target.value);
              }}
            />
          </label>
        </div>
      </section>

      <section className="composicao-section">
        <div className="composicao-section-header">
          <h2>Animais domésticos</h2>
        </div>

        <div className="animais-lista">
          <button className="composicao-adicionar-button" type="button" onClick={() => onEditarAnimal?.()}>
            <span aria-hidden="true">+</span> Adicionar Animal
          </button>

          {dados.animais.length === 0 ? (
            <p style={{ color: "#7f8c8d", fontStyle: "italic", padding: "10px 0" }}>
              Nenhum animal registrado para esta residência.
            </p>
          ) : (
            dados.animais.map((animal: any, index: number) => (
              <article className="animal-composicao-card" key={animal.id ?? index}>
                <div>
                  <strong>
                    {formatarEspecie(
                      animal.especie || animal.tipo || animal.descricao
                    )}
                  </strong>

                  <span>
                    {animal.quantidade || 1} unidade(s) -{" "}
                    {animal.observacoes || "Sem observações"}
                  </span>
                </div>

                <button type="button" onClick={() => onEditarAnimal?.(index)}>
                  Editar
                </button>
              </article>
            ))
          )}
        </div>
      </section>

    </main>
  );
}
