import { useCallback, useEffect, useMemo, useState } from "react";
import iconeLogo from "../../assets/iconeLogoBranco.svg";
import api from "../../services/api";
import "../../styles/historicoAlteracoes.css";

type HistoricoItem = {
  id?: string;
  idMoradia?: string | null;
  idPessoa?: string | null;
  entidadeAlterada?: string | null;
  campoAlterado?: string | null;
  valorAnterior?: unknown;
  valorNovo?: unknown;
  motivoAlteracao?: string | null;
  dataAlteracao?: string | null;
  statusVinculo?: string | null;
  operadorNome?: string | null;
  operadorCpf?: string | null;
};

type HistoricoAlteracoesProps = {
  cadastroId?: string | null;
  onVoltar?: () => void;
};

const NAO_INFORMADO = "N\u00e3o informado";

const CAMPOS_LABEL: Record<string, string> = {
  status: "Status",
  fotos: "Fotos",
  foto: "Foto",
  url: "Foto",
  nomeArquivo: "Nome do arquivo",
  nome_arquivo: "Nome do arquivo",
  operadorAtualizacaoNome: "Nome do gestor de atualização",
  operador_atualizacao_nome: "Nome do gestor de atualização",
  operadorAtualizacaoCpf: "CPF do gestor de atualização",
  operador_atualizacao_cpf: "CPF do gestor de atualização",
  operadorCadastroNome: "Nome do gestor de cadastro",
  operador_cadastro_nome: "Nome do gestor de cadastro",
  operadorCadastroCpf: "CPF do gestor de cadastro",
  operador_cadastro_cpf: "CPF do gestor de cadastro",
  telefone: "Telefone",
  grauRisco: "Grau de risco",
  grau_risco: "Grau de risco",
  historicoOcorrencias: "Sinais de risco",
  historico_ocorrencias: "Sinais de risco",
  sinaisRisco: "Sinais de risco",
  areaRisco: "\u00c1rea de risco",
  area_risco: "\u00c1rea de risco",
  bairro: "Bairro",
  rua: "Rua",
  numero: "N\u00famero",
  complemento: "Complemento",
  referencia: "Ponto de refer\u00eancia",
  nomeCompleto: "Nome completo",
  nome_completo: "Nome completo",
  nomeSocial: "Nome social",
  nome_social: "Nome social",
  cpf: "CPF",
  dataNascimento: "Data de nascimento",
  data_nascimento: "Data de nascimento",
  email: "E-mail",
  renda: "Renda",
  escolaridade: "Escolaridade",
  sexo: "Gênero",
  tipoConstrucao: "Tipo de constru\u00e7\u00e3o",
  tipo_construcao: "Tipo de constru\u00e7\u00e3o",
  numeroPavimentos: "N\u00famero de pavimentos",
  numero_pavimentos: "N\u00famero de pavimentos",
  usoImovel: "Uso do im\u00f3vel",
  uso_imovel: "Uso do im\u00f3vel",
  condicaoOcupacao: "Condi\u00e7\u00e3o de ocupa\u00e7\u00e3o",
  condicao_ocupacao: "Condi\u00e7\u00e3o de ocupa\u00e7\u00e3o",
  tempoResidencia: "Tempo de resid\u00eancia",
  tempo_residencia: "Tempo de resid\u00eancia",
  possuiVeiculo: "Possui ve\u00edculo",
  possui_veiculo: "Possui ve\u00edculo",
  destinoEvacuacao: "Destino de evacua\u00e7\u00e3o",
  destino_evacuacao: "Destino de evacua\u00e7\u00e3o",
  meioRecebimentoAlerta: "Meio de recebimento de alerta",
  meio_recebimento_alerta: "Meio de recebimento de alerta",
  tipoMobilidade: "Tipo de mobilidade",
  tipo_mobilidade: "Tipo de mobilidade",
  tipoDeficiencia: "Tipo de defici\u00eancia",
  tipo_deficiencia: "Tipo de defici\u00eancia",
  observacao: "Observa\u00e7\u00e3o",
  observacoes: "Observa\u00e7\u00f5es",
  necessitaMedicacao: "Necessita medica\u00e7\u00e3o",
  necessita_medicacao: "Necessita medica\u00e7\u00e3o",
  gestante: "Gestante",
  lactante: "Lactante",
  periodoGestacional: "Per\u00edodo gestacional",
  periodo_gestacao: "Per\u00edodo gestacional",
  periodoAmamentacao: "Per\u00edodo de amamenta\u00e7\u00e3o",
  periodo_amamentacao: "Per\u00edodo de amamenta\u00e7\u00e3o"
};

const CAMPOS_TECNICOS = new Set([
  "id",
  "idMoradia",
  "id_moradia",
  "idProfissional",
  "id_profissional",
  "offlineId",
  "versao",
  "criadoEm",
  "dataAtualizacao",
  "ultimaMutacaoCliente",
  "prioridadeEvacuacao",
  "pontuacaoPrioridade",
  "totalMoradores",
  "historicoAlteracao"
]);

function formatarValor(valor: unknown) {
  // O histórico pode registrar texto, booleano, JSON ou imagens; tudo vira resumo legível.
  if (valor === null || valor === undefined || valor === "") return NAO_INFORMADO;
  if (typeof valor === "boolean") return valor ? "Sim" : "N\u00e3o";
  const valorNormalizado = normalizarValorHistorico(valor);

  if (ehValorDeImagem(valorNormalizado)) return resumirValorDeImagem(valorNormalizado);
  if (valorNormalizado && typeof valorNormalizado === "object") return resumirObjeto(valorNormalizado);

  const texto = String(valorNormalizado);
  if (texto.length > 180) return `${texto.slice(0, 177)}...`;
  return texto;
}

function valorComparavel(valor: unknown) {
  if (valor === null || valor === undefined || valor === "") return "";
  return formatarValor(valor).trim();
}

function houveAlteracao(item: HistoricoItem) {
  return valorComparavel(item.valorAnterior) !== valorComparavel(item.valorNovo);
}

function campoFinal(campo?: string | null) {
  if (!campo) return "";
  return campo.split(".").filter((parte) => !parte.startsWith("id:")).at(-1) ?? campo;
}

function ehCampoTecnico(campo?: string | null) {
  // Campos técnicos são úteis para auditoria interna, mas poluem a leitura do gestor.
  if (!campo) return true;
  return campo
    .split(".")
    .some((parte) => CAMPOS_TECNICOS.has(parte) || parte.startsWith("id:"));
}

function formatarCampo(campo?: string | null) {
  const final = campoFinal(campo);
  if (!final) return NAO_INFORMADO;
  return CAMPOS_LABEL[final] ?? final.replaceAll("_", " ").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().replace(/(^|\s)\S/g, (letra) => letra.toUpperCase());
}

function normalizarValorHistorico(valor: unknown): unknown {
  if (typeof valor !== "string") return valor;
  const texto = valor.trim();

  if (!texto) return "";
  if (!(texto.startsWith("{") || texto.startsWith("["))) return texto;

  try {
    return JSON.parse(texto);
  } catch {
    return texto;
  }
}

function ehValorDeImagem(valor: unknown): boolean {
  if (typeof valor === "string") return valor.startsWith("data:image/") || valor.includes(";base64,");
  if (Array.isArray(valor)) return valor.some(ehValorDeImagem);
  if (valor && typeof valor === "object") {
    const objeto = valor as Record<string, unknown>;
    return ["url", "foto", "fotoUrl", "base64", "imagem"].some((chave) => ehValorDeImagem(objeto[chave]));
  }

  return false;
}

function resumirValorDeImagem(valor: unknown): string {
  if (Array.isArray(valor)) {
    const total = valor.length;
    if (total === 0) return "Nenhuma foto";
    return total === 1 ? "1 foto anexada" : `${total} fotos anexadas`;
  }

  if (valor && typeof valor === "object") return "Foto anexada";
  return "Imagem anexada";
}

function resumirObjeto(valor: object): string {
  if (Array.isArray(valor)) {
    if (valor.length === 0) return "Nenhum item";
    return `${valor.length} item(ns)`;
  }

  const texto = JSON.stringify(valor);
  return texto.length > 180 ? `${texto.slice(0, 177)}...` : texto;
}

function formatarDataCompleta(valor?: string | null) {
  if (!valor) return NAO_INFORMADO;
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return NAO_INFORMADO;
  return data.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function formatarDataGrupo(valor?: string | null) {
  if (!valor) return "Sem data";
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return "Sem data";
  return data.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function formatarAlteradoPor(item: HistoricoItem) {
  const nome = item.operadorNome?.trim() || NAO_INFORMADO;
  const cpf = item.operadorCpf?.trim() || NAO_INFORMADO;
  return `${nome} · CPF: ${cpf}`;
}

function dentroDoPeriodo(item: HistoricoItem, periodo: string) {
  if (periodo === "todos") return true;
  if (!item.dataAlteracao) return false;

  const data = new Date(item.dataAlteracao);
  if (Number.isNaN(data.getTime())) return false;

  const hoje = new Date();
  const inicio = new Date(hoje);
  inicio.setHours(0, 0, 0, 0);

  if (periodo === "hoje") return data >= inicio;
  if (periodo === "7") inicio.setDate(inicio.getDate() - 7);
  if (periodo === "30") inicio.setDate(inicio.getDate() - 30);

  return data >= inicio;
}

function normalizarTexto(valor: unknown) {
  return String(valor ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export default function HistoricoAlteracoes({ cadastroId, onVoltar }: HistoricoAlteracoesProps) {
  const [historico, setHistorico] = useState<HistoricoItem[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [periodo, setPeriodo] = useState("todos");

  const carregarHistorico = useCallback(async () => {
    if (!cadastroId) {
      setErro("Nenhum cadastro selecionado.");
      setCarregando(false);
      return;
    }

    try {
      setCarregando(true);
      setErro("");
      const resposta = await api.get(`/familias/${cadastroId}/historico`);
      setHistorico(resposta.data?.historicoAlteracao ?? []);
    } catch (error) {
      console.error("Erro ao carregar hist\u00f3rico:", error);
      setErro("N\u00e3o foi poss\u00edvel carregar o hist\u00f3rico de altera\u00e7\u00f5es.");
    } finally {
      setCarregando(false);
    }
  }, [cadastroId]);

  useEffect(() => {
    carregarHistorico();
  }, [carregarHistorico]);

  const historicoLimpo = useMemo(() => {
    // Remove eventos sem alteração real e campos internos antes de montar a linha do tempo.
    return historico.filter((item) => {
      return String(item.idMoradia) === String(cadastroId)
        && houveAlteracao(item)
        && valorComparavel(item.valorAnterior) !== valorComparavel(item.valorNovo)
        && !ehCampoTecnico(item.campoAlterado);
    });
  }, [cadastroId, historico]);

  const historicoFiltrado = useMemo(() => {
    const termo = normalizarTexto(busca);

    return historicoLimpo.filter((item) => {
      const conteudo = [
        formatarCampo(item.campoAlterado),
        item.id,
        item.idMoradia,
        item.operadorNome,
        item.operadorCpf,
        item.motivoAlteracao,
        formatarValor(item.valorAnterior),
        formatarValor(item.valorNovo)
      ].map(normalizarTexto).join(" ");

      if (termo && !conteudo.includes(termo)) return false;
      if (!dentroDoPeriodo(item, periodo)) return false;

      return true;
    });
  }, [busca, historicoLimpo, periodo]);

  const grupos = useMemo(() => {
    return historicoFiltrado.reduce<Record<string, HistoricoItem[]>>((acc, item) => {
      const data = formatarDataGrupo(item.dataAlteracao);
      acc[data] = [...(acc[data] ?? []), item];
      return acc;
    }, {});
  }, [historicoFiltrado]);

  return (
    <div className="historico-page">
      <header className="historico-topbar">
        <button className="historico-voltar" type="button" onClick={onVoltar}>
          Voltar
        </button>

        <div className="historico-logo" aria-label="GeoRisco">
          <span>GEO</span>
          <img src={iconeLogo} alt="" aria-hidden="true" />
          <span>RISC</span>
        </div>
      </header>

      <main className="historico-container">
        <div className="historico-titulo-linha">
          <div>
            <h1>Linha do Tempo de Alterações</h1>
            <p>Registro completo das modificações realizadas neste cadastro.</p>
          </div>
          <button type="button" onClick={carregarHistorico} disabled={carregando}>
            {carregando ? "Atualizando..." : "Atualizar Histórico"}
          </button>
        </div>

        <section className="historico-filtros historico-filtros-minimo" aria-label="Filtros do histórico">
          <label className="historico-busca">
            <span>Pesquisar</span>
            <input
              type="search"
              value={busca}
              onChange={(event) => setBusca(event.target.value)}
              placeholder="Pesquisar logs (ex: nome, ID, campo)..."
            />
          </label>

          <label>
            <span>Período</span>
            <select value={periodo} onChange={(event) => setPeriodo(event.target.value)}>
              <option value="todos">Todos</option>
              <option value="hoje">Hoje</option>
              <option value="7">Últimos 7 dias</option>
              <option value="30">Últimos 30 dias</option>
            </select>
          </label>

        </section>

        {carregando ? <p className="historico-estado">Carregando histórico...</p> : null}
        {erro ? <p className="historico-estado erro">{erro}</p> : null}

        {!carregando && !erro && historicoFiltrado.length === 0 ? (
          <p className="historico-estado">Cadastro ainda não sofreu alterações.</p>
        ) : null}

        {!carregando && !erro && historicoFiltrado.length > 0 ? (
          <section className="historico-linha-tempo">
            {Object.entries(grupos).map(([data, itens]) => (
              <div className="historico-grupo" key={data}>
                <div className="historico-data-marcador">
                  <span aria-hidden="true" />
                  <strong>DATA DA ALTERAÇÃO</strong>
                  <small>{data}</small>
                </div>

                <div className="historico-cards">
                  {itens.map((item, index) => (
                    <article className="historico-card" key={item.id ?? `${item.dataAlteracao}-${index}`}>
                      <div>
                        <label>DATA/HORA</label>
                        <p>{formatarDataCompleta(item.dataAlteracao)}</p>
                      </div>
                      <div>
                        <label>REGISTRO ID</label>
                        <p>{item.idMoradia ?? item.id ?? NAO_INFORMADO}</p>
                      </div>
                      <div>
                        <label>ALTERADO POR</label>
                        <p>{formatarAlteradoPor(item)}</p>
                      </div>
                      <div>
                        <label>CAMPO</label>
                        <p>{formatarCampo(item.campoAlterado)}</p>
                      </div>
                      <div className="historico-alteracao">
                        <label>ALTERAÇÃO</label>
                        <div>
                          <span>
                            VALOR ANTIGO
                            <strong className="valor-antigo">{formatarValor(item.valorAnterior)}</strong>
                          </span>
                          <b>→</b>
                          <span>
                            VALOR NOVO
                            <strong className="valor-novo">{formatarValor(item.valorNovo)}</strong>
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </section>
        ) : null}
      </main>
    </div>
  );
}
