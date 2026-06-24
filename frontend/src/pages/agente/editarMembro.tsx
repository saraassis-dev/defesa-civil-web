import { useState, useEffect } from "react";
import { aplicarEstadoVisualCampos } from "../../helpers/camposVisuais.helper";
import { dataNascimentoParaISO, dataNascimentoValida, formatarCpf, formatarDataNascimento, formatarMoedaRealInput, limparCpf, normalizarMoedaRealParaNumero } from "../../helpers/mascaras.helper";
import { normalizarTextoAoDigitar, normalizarTextoCapitalizado } from "../../helpers/texto.helper";
import "../../styles/editarMembro.css";
import logoSecundaria from "../../../../assets/logosecundaria.svg";

type GrupoOpcoes = {
  titulo: string;
  opcoes: string[];
  chave: string;
};

type EditarMembroProps = {
  modo?: "adicionar" | "editar";
  dados: any;
  membroEditando?: any;
  indiceMembroEditando?: number | null;
  onCancelar?: () => void;
  onSalvar?: () => void;
  onAtualizarDados: (novosDados: any) => void;
};

const gruposOpcoes: GrupoOpcoes[] = [
  { titulo: "Gênero", opcoes: ["Masculino", "Feminino", "Prefiro não responder"], chave: "sexo" },
];

const opcoesParentesco = [
  { valor: "conjuge", rotulo: "Cônjuge" },
  { valor: "filho", rotulo: "Filho" },
  { valor: "filha", rotulo: "Filha" },
  { valor: "pai", rotulo: "Pai" },
  { valor: "mae", rotulo: "Mãe" },
  { valor: "irmao", rotulo: "Irmão" },
  { valor: "irma", rotulo: "Irmã" },
  { valor: "avo", rotulo: "Avô" },
  { valor: "avoa", rotulo: "Avó" },
  { valor: "neto", rotulo: "Neto" },
  { valor: "neta", rotulo: "Neta" },
  { valor: "tio", rotulo: "Tio" },
  { valor: "tia", rotulo: "Tia" },
  { valor: "sobrinho", rotulo: "Sobrinho" },
  { valor: "sobrinha", rotulo: "Sobrinha" },
  { valor: "outro_parente", rotulo: "Outro parente" },
  { valor: "nao_parente", rotulo: "Não parente" },
];

const opcoesEscolaridade = [
  { valor: "nao_informado", rotulo: "Não informado" },
  { valor: "nao_alfabetizado", rotulo: "Não alfabetizado" },
  { valor: "fundamental_incompleto", rotulo: "Ensino fundamental incompleto" },
  { valor: "fundamental_completo", rotulo: "Ensino fundamental completo" },
  { valor: "medio_incompleto", rotulo: "Ensino médio incompleto" },
  { valor: "medio_completo", rotulo: "Ensino médio completo" },
  { valor: "superior_incompleto", rotulo: "Ensino superior incompleto" },
  { valor: "superior_completo", rotulo: "Ensino superior completo" },
  { valor: "pos_graduacao", rotulo: "Pós-graduação" },
];

function normalizarParentesco(valor: unknown) {
  const texto = String(valor ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "_");

  const aliases: Record<string, string> = {
    conjugue: "conjuge",
    cônjuge: "conjuge",
    esposo: "conjuge",
    esposa: "conjuge",
    companheiro: "conjuge",
    companheira: "conjuge",
    irmao: "irmao",
    irma: "irma",
    avo: "avo",
    avô: "avo",
    avoh: "avo",
    avoa: "avoa",
    avó: "avoa",
    mae: "mae",
    mãe: "mae",
    outro: "outro_parente",
    outros: "outro_parente",
    nao_parentesco: "nao_parente",
    sem_parentesco: "nao_parente",
  };

  const normalizado = aliases[texto] ?? texto;
  return opcoesParentesco.some((opcao) => opcao.valor === normalizado) ? normalizado : "";
}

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

export default function EditarMembro({
  modo = "editar",
  dados,
  membroEditando,
  indiceMembroEditando,
  onCancelar,
  onSalvar,
  onAtualizarDados
}: EditarMembroProps) {

  // Estados reais estruturados em camelCase para bater com o banco de dados
  const [nomeCompleto, setNomeCompleto] = useState("");
  const [nomeSocial, setNomeSocial] = useState("");
  const [apelido, setApelido] = useState("");
  const [cpf, setCpf] = useState("");
  const [renda, setRenda] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [parentesco, setParentesco] = useState("");
  const [parentescoOutro, setParentescoOutro] = useState("");
  const [escolaridade, setEscolaridade] = useState("");
  const [erro, setErro] = useState("");

  // Estados para as opções de seleção única (Radio Buttons)
  const [sexo, setSexo] = useState("Feminino");

  // ===================== EFEITO COLATERAL DE CARREGAMENTO (MOLDA EDIÇÃO) =====================
  useEffect(() => {
    if (modo === "editar" && membroEditando) {
      setNomeCompleto(membroEditando.nomeCompleto || membroEditando.nome_completo || "");
      setNomeSocial(membroEditando.nomeSocial || membroEditando.nome_social || "");
      setApelido(membroEditando.apelido || "");
      setCpf(formatarCpf(membroEditando.cpf || ""));
      setRenda(formatarMoedaRealInput(membroEditando.renda ?? ""));
      setDataNascimento(formatarDataNascimento(membroEditando.dataNascimento || membroEditando.data_nascimento || ""));
      setParentesco(normalizarParentesco(membroEditando.parentesco));
      setParentescoOutro(membroEditando.parentescoOutro || membroEditando.parentesco_outro || "");
      setEscolaridade(membroEditando.escolaridade || "");

      // Normaliza as respostas textuais do banco de dados para os botões visuais
      const sOriginal = String(membroEditando.sexo || "").toLowerCase();
      setSexo(sOriginal === "masculino" ? "Masculino" : sOriginal === "feminino" ? "Feminino" : "Prefiro não responder");

    } else {
      // Se mudar para o modo "adicionar", limpa os inputs da memória
      setNomeCompleto("");
      setNomeSocial("");
      setApelido("");
      setCpf("");
      setRenda("");
      setDataNascimento("");
      setParentesco("");
      setParentescoOutro("");
      setEscolaridade("");
      setSexo("Feminino");
    }
  }, [modo, membroEditando]);

  useEffect(() => {
    return aplicarEstadoVisualCampos(".editar-membro-page");
  }, [nomeCompleto, nomeSocial, apelido, cpf, renda, dataNascimento, parentesco, parentescoOutro, escolaridade]);

  // ===================== SALVAMENTO DINÂMICO CONFORME O MODO =====================
  const lidarComSalvar = (e: React.FormEvent) => {
    e.preventDefault();

    const camposFaltando: string[] = [];
    const camposInvalidos: string[] = [];

    if (!nomeCompleto.trim()) camposFaltando.push("nome completo");
    if (!dataNascimento.trim()) {
      camposFaltando.push("data de nascimento");
    } else if (!dataNascimentoValida(dataNascimento)) {
      camposInvalidos.push("data de nascimento deve seguir o formato dd/mm/aaaa e ser uma data real");
    }
    if (!parentesco.trim()) camposFaltando.push("parentesco");
    if (parentesco === "outro_parente" && !parentescoOutro.trim()) camposFaltando.push("descrição do parentesco");

    if (camposFaltando.length || camposInvalidos.length) {
      setErro([
        camposFaltando.length ? `Campos obrigatórios faltando: ${camposFaltando.join(", ")}.` : "",
        camposInvalidos.length ? `Campos inválidos: ${camposInvalidos.join("; ")}.` : "",
      ].filter(Boolean).join(" "));
      return;
    }

    // Monta o objeto final do morador no contrato exato do DTO do seu Backend
    const moradorTratado = {
      id: membroEditando?.id,
      nomeCompleto: normalizarTextoCapitalizado(nomeCompleto),
      nomeSocial: normalizarTextoCapitalizado(nomeSocial) || null,
      apelido: normalizarTextoCapitalizado(apelido) || null,
      cpf: limparCpf(cpf) || null,
      renda: normalizarMoedaRealParaNumero(renda) ?? 0,
      dataNascimento: dataNascimentoParaISO(dataNascimento),
      parentesco: normalizarParentesco(parentesco),
      parentescoOutro: parentesco === "outro_parente" ? normalizarTextoCapitalizado(parentescoOutro) : null,
      escolaridade: escolaridade.trim() || null,
      sexo: sexo === "Masculino" ? "masculino" : sexo === "Feminino" ? "feminino" : "nao_informado",
      statusVida: membroEditando?.statusVida || membroEditando?.status_vida || "ativo",
      vulnerabilidade: membroEditando?.vulnerabilidade || {
        tipoMobilidade: "normal",
        tipoDeficiencia: "nenhuma"
      }
    };

    if (modo === "adicionar") {
      // Adiciona um novo item no final do array existente
      const listaMembrosAtualizada = [...(dados.membros || []), moradorTratado];
      onAtualizarDados({ membros: listaMembrosAtualizada });
    } else if (modo === "editar" && typeof indiceMembroEditando === "number") {
      // Cria uma cópia do array e substitui especificamente a linha que o agente editou
      const listaMembrosAtualizada = [...(dados.membros || [])];
      listaMembrosAtualizada[indiceMembroEditando] = moradorTratado;
      onAtualizarDados({ membros: listaMembrosAtualizada });
    }

    setErro("");

    // Retorna para a tela de Composição Familiar atualizada
    if (onSalvar) onSalvar();
  };

  return (
    <main className="editar-membro-page">
      <header className="editar-membro-topbar">
        <LogoTopo />

        <nav className="editar-membro-etapas" aria-label="Etapas do cadastro">
          <button type="button">Residência</button>
          <button className="ativa" type="button">Família</button>
          <button type="button">Fotos</button>
        </nav>
      </header>

      <form className="editar-membro-form" onSubmit={lidarComSalvar}>
        <h1>{modo === "adicionar" ? "Adicionar Morador" : "Editar Morador"}</h1>

        {/* Bloco 1: Identificação */}
        <label className="editar-membro-field">
          <span>Nome Completo<strong> *</strong></span>
          <input type="text" value={nomeCompleto} onChange={(e) => setNomeCompleto(normalizarTextoAoDigitar(e.target.value))} placeholder="Digite o nome completo" />
        </label>

        <label className="editar-membro-field">
          <span>Nome Social</span>
          <input type="text" value={nomeSocial} onChange={(e) => setNomeSocial(normalizarTextoAoDigitar(e.target.value))} placeholder="Digite o nome social" />
        </label>

        <label className="editar-membro-field">
          <span>Apelido</span>
          <input type="text" value={apelido} onChange={(e) => setApelido(normalizarTextoAoDigitar(e.target.value))} placeholder="Digite o apelido" />
        </label>

        {/* Seleção de gênero */}
        <fieldset className="editar-membro-opcoes">
          <legend>Gênero</legend>
          <div>
            {gruposOpcoes[0].opcoes.map((opcao) => (
              <label key={opcao}>
                <input
                  type="radio"
                  name="sexo"
                  value={opcao}
                  checked={sexo === opcao}
                  onChange={() => setSexo(opcao)}
                />
                {opcao}
              </label>
            ))}
          </div>
        </fieldset>

        {/* Bloco 2: Socioeconômico e Idade */}
        <label className="editar-membro-field">
          <span>CPF</span>
          <input
            type="text"
            inputMode="numeric"
            maxLength={14}
            value={cpf}
            onChange={(e) => setCpf(formatarCpf(e.target.value))}
            placeholder="000.000.000-00"
          />
        </label>

        <label className="editar-membro-field">
          <span>Renda</span>
          <input type="text" inputMode="decimal" value={formatarMoedaRealInput(renda)} onChange={(e) => setRenda(formatarMoedaRealInput(e.target.value))} placeholder="R$ 0,00" />
        </label>

        <label className="editar-membro-field">
          <span>Data de Nascimento<strong> *</strong></span>
          <input
            type="text"
            inputMode="numeric"
            maxLength={10}
            value={formatarDataNascimento(dataNascimento)}
            onChange={(e) => setDataNascimento(formatarDataNascimento(e.target.value))}
            placeholder="dd/mm/aaaa"
          />
        </label>

        {/* Bloco 3: Escola e Parentesco */}
        <label className="editar-membro-field">
          <span>Parentesco<strong> *</strong></span>
          <select value={parentesco} onChange={(e) => {
            setParentesco(e.target.value);
            if (e.target.value !== "outro_parente") setParentescoOutro("");
          }}>
            <option value="">Selecione</option>
            {opcoesParentesco.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.rotulo}
              </option>
            ))}
          </select>
        </label>

        {parentesco === "outro_parente" ? (
          <label className="editar-membro-field">
            <span>Descreva o parentesco<strong> *</strong></span>
            <input
              type="text"
              value={parentescoOutro}
              onChange={(e) => setParentescoOutro(normalizarTextoAoDigitar(e.target.value))}
              placeholder="Ex: Enteado"
            />
          </label>
        ) : null}

        <label className="editar-membro-field">
          <span>Escolaridade</span>
          <select value={escolaridade} onChange={(e) => setEscolaridade(e.target.value)}>
            <option value="">Selecione</option>
            {opcoesEscolaridade.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.rotulo}
              </option>
            ))}
          </select>
        </label>

        {erro ? <p className="editar-membro-erro" role="alert">{erro}</p> : null}

        {/* Ações */}
        <footer className="editar-membro-actions">
          <button type="button" onClick={onCancelar}>
            Cancelar
          </button>
          <button type="submit">
            {modo === "adicionar" ? "Adicionar Morador" : "Salvar Alterações"}
          </button>
        </footer>
      </form>
    </main>
  );
}
