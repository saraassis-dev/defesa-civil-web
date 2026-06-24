import { useState, useEffect } from "react";
import filtroIcone from "../../assets/filtro.svg";
import pesquisarIcone from "../../assets/pesquisar.svg";
import logoSecundaria from "../../../../assets/logosecundaria.svg";
import { baixarRelatorioCsv } from "../../helpers/relatorio.helper";
import api from "../../services/api";
import "../../styles/informacoesUsuarios.css";

type Prioridade = "maxima" | "alta" | "media" | "baixa";
type StatusCadastro = "Ativo" | "Desativado";

type UsuarioResumo = {
  idUnico: string;
  nome: string;
  prioridade: Prioridade;
  membros: number;
  regiao: string;
  status: StatusCadastro;
  dataRegistro: string;
};

const prioridadeLabel: Record<Prioridade, string> = {
  maxima: "Máxima",
  alta: "Alta",
  media: "Média",
  baixa: "Baixa",
};

const filtrosEstrutura = [
  { nome: "Idosos", color: "#109d47", tamanho: "grande", chave: "idosos" },
  { nome: "Tipo de construção", color: "#743814", chave: "construcao" },
  { nome: "Grau de risco", color: "#a92f2f", chave: "grauRisco" },
  { nome: "Crianças", color: "#7628ae", tamanho: "grande", chave: "criancas" },
  { nome: "Cadastro ativo", color: "#176b36", chave: "ativos" },
  { nome: "Inativos/arquivados", color: "#000000", chave: "inativos" },
  { nome: "PCD", color: "#cb733f", tamanho: "grande", chave: "pcd" },
  { nome: "Período de Cadastro", color: "#858283", tamanho: "grande", chave: "periodo" },
  { nome: "Mobilidade reduzida", color: "#7a1c1c", chave: "mobilidade" },
  { nome: "Gestante / Lactante", color: "#c13c8c", chave: "gestante" },
  { nome: "Chefe de Família", color: "#c13c3e", chave: "chefe" },
  { nome: "A-Z", color: "#00336a", tamanho: "grande", chave: "az" },
];

const filtroLabels = filtrosEstrutura.reduce<Record<string, string>>((acc, filtro) => {
  acc[filtro.chave] = filtro.nome;
  return acc;
}, {});

const filtroCores = filtrosEstrutura.reduce<Record<string, string>>((acc, filtro) => {
  acc[filtro.chave] = filtro.color;
  return acc;
}, {});

function criarFiltrosVazios(): Record<string, boolean> {
  // Mantém o estado dos filtros alinhado com a lista visual declarada acima.
  return filtrosEstrutura.reduce<Record<string, boolean>>((acc, filtro) => {
    acc[filtro.chave] = false;
    return acc;
  }, {});
}

function formatarDataRegistro(valor: unknown): string {
  if (!valor) return "Não informado";

  const data = new Date(String(valor));
  if (Number.isNaN(data.getTime())) return "Não informado";

  return data.toLocaleDateString("pt-BR");
}

function FiltroPopup({
  onClose,
  onFiltrar,
  filtrosAtivos,
  onAlternarFiltro,
  onLimparFiltros,
  dataInicio,
  setDataInicio,
  dataFim,
  setDataFim,
  tipoConstrucao,
  setTipoConstrucao,
  grauRisco,
  setGrauRisco,
}: {
  onClose: () => void;
  onFiltrar: () => void;
  filtrosAtivos: Record<string, boolean>;
  onAlternarFiltro: (nome: string) => void;
  onLimparFiltros: () => void;
  dataInicio: string;
  setDataInicio: (data: string) => void;
  dataFim: string;
  setDataFim: (data: string) => void;
  tipoConstrucao: string;
  setTipoConstrucao: (tipo: string) => void;
  grauRisco: string;
  setGrauRisco: (grau: string) => void;
}) {
  return (
    <div className="filtro-overlay" role="dialog" aria-modal="true" aria-labelledby="filtro-titulo">
      <section className="filtro-popup">
        <div className="filtro-header">
          <button className="filtro-limpar-button" type="button" onClick={onLimparFiltros} aria-label="Limpar filtros">
            Limpar
          </button>
          <h2 id="filtro-titulo">Filtrar por</h2>
          <button className="filtro-fechar" type="button" onClick={onClose} aria-label="Fechar filtros">
            x
          </button>
        </div>

        <div className="filtro-grid">
          {filtrosEstrutura.map((filtro) => {
            const isActive = filtrosAtivos[filtro.chave] || false;
            const isPeriodo = filtro.chave === "periodo";
            const isConstrucao = filtro.chave === "construcao";
            const isGrauRisco = filtro.chave === "grauRisco";

            return (
              <div
                key={filtro.nome}
                className={filtro.tamanho === "grande" ? "filtro-wrapper grande" : "filtro-wrapper"}
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <button
                  className={`filtro-card ${filtro.tamanho === "grande" ? "grande" : ""} ${isActive ? "ativo" : ""} ${isPeriodo ? "filtro-periodo-unico" : ""}`}
                  type="button"
                  onClick={() => onAlternarFiltro(filtro.chave)}
                  style={{
                    width: "100%",
                    borderLeftColor: filtro.color,
                    color: isActive ? "#ffffff" : filtro.color,
                    backgroundColor: isActive ? filtro.color : "",
                  }}
                >
                  {filtro.nome}
                </button>

                {isPeriodo && isActive && (
                  <div
                    className="filtro-calendario-container"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "8px",
                      padding: "8px",
                      background: "#f0f0f0",
                      borderRadius: "var(--raio-caixa)",
                      border: `1px solid ${filtro.color}`
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <label style={{ display: "flex", flexDirection: "column", fontSize: "11px", color: "#333", fontWeight: "bold" }}>
                      Início
                      <input
                        type="date"
                        value={dataInicio}
                        onChange={(e) => setDataInicio(e.target.value)}
                        style={{ width: "100%", height: "30px", border: "1px solid #ccc", borderRadius: "var(--raio-caixa)", padding: "2px 4px", fontSize: "12px" }}
                      />
                    </label>
                    <label style={{ display: "flex", flexDirection: "column", fontSize: "11px", color: "#333", fontWeight: "bold" }}>
                      Fim
                      <input
                        type="date"
                        value={dataFim}
                        onChange={(e) => setDataFim(e.target.value)}
                        style={{ width: "100%", height: "30px", border: "1px solid #ccc", borderRadius: "var(--raio-caixa)", padding: "2px 4px", fontSize: "12px" }}
                      />
                    </label>
                  </div>
                )}

                {isConstrucao && isActive && (
                  <select
                    value={tipoConstrucao}
                    onChange={(e) => setTipoConstrucao(e.target.value)}
                    style={{ height: "34px", border: `1px solid ${filtro.color}`, borderRadius: "var(--raio-caixa)", padding: "4px 8px" }}
                  >
                    <option value="">Selecione</option>
                    <option value="alvenaria">Alvenaria</option>
                    <option value="madeira">Madeira</option>
                    <option value="misto">Misto</option>
                    <option value="metalica">Metálica</option>
                    <option value="outro">Outro</option>
                  </select>
                )}

                {isGrauRisco && isActive && (
                  <select
                    value={grauRisco}
                    onChange={(e) => setGrauRisco(e.target.value)}
                    style={{ height: "34px", border: `1px solid ${filtro.color}`, borderRadius: "var(--raio-caixa)", padding: "4px 8px" }}
                  >
                    <option value="">Selecione</option>
                    <option value="R1">Sem risco</option>
                    <option value="R3">Alto-R3</option>
                    <option value="R4">Muito alto-R4</option>
                  </select>
                )}
              </div>
            );
          })}
        </div>

        <div className="filtro-actions">
          <button className="filtro-aplicar" type="button" onClick={onFiltrar}>
            Filtrar
          </button>
        </div>
      </section>
    </div>
  );
}

type InformacoesUsuariosProps = {
  onVoltar?: () => void;
  onSelecionarUsuario?: (id: string) => void;
  onArquivados?: () => void;
  apenasArquivados?: boolean;
};

export default function InformacoesUsuarios({ onVoltar, onSelecionarUsuario, onArquivados, apenasArquivados = false }: InformacoesUsuariosProps) {
  const [filtroAberto, setFiltroAberto] = useState(false);
  const [listaUsuarios, setListaUsuarios] = useState<UsuarioResumo[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [exportando, setExportando] = useState(false);
  const [pesquisaNome, setPesquisaNome] = useState("");
  const [erro, setErro] = useState("");
  const [feedback, setFeedback] = useState<{ tipo: "info" | "sucesso" | "erro"; texto: string } | null>(null);

  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");
  const [dataInicioAplicada, setDataInicioAplicada] = useState("");
  const [dataFimAplicada, setDataFimAplicada] = useState("");
  const [tipoConstrucao, setTipoConstrucao] = useState("");
  const [tipoConstrucaoAplicado, setTipoConstrucaoAplicado] = useState("");
  const [grauRisco, setGrauRisco] = useState("");
  const [grauRiscoAplicado, setGrauRiscoAplicado] = useState("");

  const [filtrosAtivos, setFiltrosAtivos] = useState<Record<string, boolean>>(criarFiltrosVazios);
  const [filtrosAplicados, setFiltrosAplicados] = useState<Record<string, boolean>>(criarFiltrosVazios);

  const alternarFiltro = (chave: string) => {
    // Alguns filtros são mutuamente exclusivos para evitar consultas contraditórias.
    setFiltrosAtivos((prev) => {
      const novoEstado = { ...prev, [chave]: !prev[chave] };
      if (chave === "periodo" && prev.periodo === true) {
        setDataInicio("");
        setDataFim("");
      }
      if (chave === "construcao" && prev.construcao === true) {
        setTipoConstrucao("");
      }
      if (chave === "grauRisco" && prev.grauRisco === true) {
        setGrauRisco("");
      }
      if (chave === "ativos") {
        novoEstado.inativos = false;
      }
      if (chave === "inativos") {
        novoEstado.ativos = false;
      }
      return novoEstado;
    });
  };

  function obterFiltrosAplicadosDetalhes() {
    return Object.entries(filtrosAplicados)
      .filter(([, ativo]) => ativo)
      .map(([chave]) => {
        let label = filtroLabels[chave] ?? chave;

        if (chave === "periodo") {
          const inicio = dataInicioAplicada ? formatarDataRegistro(dataInicioAplicada) : "início não informado";
          const fim = dataFimAplicada ? formatarDataRegistro(dataFimAplicada) : "fim não informado";
          label = `${label} (${inicio} até ${fim})`;
        }
        if (chave === "construcao" && tipoConstrucaoAplicado) label = `${label} (${tipoConstrucaoAplicado})`;
        if (chave === "grauRisco" && grauRiscoAplicado) label = `${label} (${grauRiscoAplicado})`;

        return {
          chave,
          label,
          color: filtroCores[chave] ?? "#00336a",
        };
      });
  }

  function montarParametrosConsulta(
    filtrosConsulta = filtrosAplicados,
    inicioConsulta = dataInicioAplicada,
    fimConsulta = dataFimAplicada,
    construcaoConsulta = tipoConstrucaoAplicado,
    riscoConsulta = grauRiscoAplicado
  ) {
    // Converte filtros visuais em query params entendidos pelo backend.
    const params: Record<string, string> = {};
    const nome = pesquisaNome.trim();

    if (nome) {
      if (filtrosConsulta.chefe) params.chefeFamilia = nome;
      else params.nome = nome;
    }
    if (filtrosConsulta.idosos) params.idoso = "true";
    if (filtrosConsulta.criancas) params.crianca = "true";
    if (filtrosConsulta.gestante) params.gestante = "true";
    if (filtrosConsulta.pcd) params.vulnerabilidade = "pcd";
    if (filtrosConsulta.mobilidade) params.tipoMobilidade = "reduzida";
    if (filtrosConsulta.construcao && construcaoConsulta) params.tipoConstrucao = construcaoConsulta;
    if (filtrosConsulta.grauRisco && riscoConsulta) params.grauRisco = riscoConsulta;
    if (filtrosConsulta.ativos) params.status = "ativo";
    if (filtrosConsulta.inativos) {
      params.status = "inativo";
      params.incluirInativos = "true";
    }
    if (apenasArquivados) {
      params.status = "inativo";
      params.incluirInativos = "true";
    }
    if (filtrosConsulta.periodo && inicioConsulta) params.dataInicio = inicioConsulta;
    if (filtrosConsulta.periodo && fimConsulta) params.dataFim = fimConsulta;

    return params;
  }

  const buscarUsuariosFiltrados = async (
    mostrarResumoFiltros = false,
    filtrosConsulta = filtrosAplicados,
    inicioConsulta = dataInicioAplicada,
    fimConsulta = dataFimAplicada,
    construcaoConsulta = tipoConstrucaoAplicado,
    riscoConsulta = grauRiscoAplicado
  ) => {
    // A busca sempre consulta a API para refletir arquivamentos e alterações recentes.
    setCarregando(true);
    setErro("");
    setFeedback({ tipo: "info", texto: "Consultando cadastros no banco de dados..." });

    try {
      const params = montarParametrosConsulta(
        filtrosConsulta,
        inicioConsulta,
        fimConsulta,
        construcaoConsulta,
        riscoConsulta
      );

      const resposta = await api.get("/familias/busca", { params });
      const registrosBanco = resposta.data?.registros || [];

      const usuariosMapeados: UsuarioResumo[] = registrosBanco.map((item: any) => {
        let prioridadeTexto: Prioridade = "media";
        const pOriginal = String(item.prioridadeEvacuacao || item.grauRisco || item.nivelPrioridade || "").toLowerCase().trim();

        if (pOriginal === "maxima") prioridadeTexto = "maxima";
        else if (pOriginal === "4" || pOriginal === "r4" || pOriginal === "alta") prioridadeTexto = "alta";
        else if (pOriginal === "1" || pOriginal === "r1" || pOriginal === "baixa") prioridadeTexto = "baixa";

        return {
          idUnico: String(item.idMoradia || item.id_moradia || item.id || ""),
          nome: item.responsavel?.nomeCompleto || item.responsavel?.nome_completo || "Não informado",
          prioridade: prioridadeTexto,
          membros: Number(item.totalMoradores || item.membros?.length || item.moradores?.length || 0),
          regiao: item.endereco?.bairro || "Não informado",
          status: item.moradia?.status === "inativo" || item.status === "inativo" ? "Desativado" : "Ativo",
          dataRegistro: formatarDataRegistro(item.dataAtualizacao || item.data_atualizacao || item.criadoEm || item.data_criacao),
        };
      }).filter((usuario: UsuarioResumo) => Boolean(usuario.idUnico));

      const usuariosOrdenados = filtrosConsulta.az
        ? [...usuariosMapeados].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" }))
        : usuariosMapeados;

      setListaUsuarios(usuariosOrdenados);

      setFeedback({
        tipo: usuariosOrdenados.length > 0 ? "sucesso" : "info",
        texto: mostrarResumoFiltros
          ? `${usuariosOrdenados.length} cadastro(s) encontrado(s).`
          : usuariosOrdenados.length > 0
            ? `${usuariosOrdenados.length} cadastro(s) encontrado(s) para a consulta atual.`
            : "Nenhum cadastro encontrado para os filtros aplicados.",
      });
    } catch (error) {
      console.error("Erro ao buscar famílias com filtros:", error);
      setErro("Não foi possível carregar os dados do banco.");
      setFeedback({ tipo: "erro", texto: "Não foi possível carregar os dados do banco." });
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarUsuariosFiltrados();
  }, [pesquisaNome, apenasArquivados]);

  function abrirFiltros() {
    setFiltrosAtivos(filtrosAplicados);
    setDataInicio(dataInicioAplicada);
    setDataFim(dataFimAplicada);
    setTipoConstrucao(tipoConstrucaoAplicado);
    setGrauRisco(grauRiscoAplicado);
    setFiltroAberto(true);
  }

  function fecharFiltros() {
    setFiltrosAtivos(filtrosAplicados);
    setDataInicio(dataInicioAplicada);
    setDataFim(dataFimAplicada);
    setTipoConstrucao(tipoConstrucaoAplicado);
    setGrauRisco(grauRiscoAplicado);
    setFiltroAberto(false);
  }

  function aplicarFiltros() {
    setFiltrosAplicados(filtrosAtivos);
    setDataInicioAplicada(dataInicio);
    setDataFimAplicada(dataFim);
    setTipoConstrucaoAplicado(tipoConstrucao);
    setGrauRiscoAplicado(grauRisco);
    setFiltroAberto(false);
    buscarUsuariosFiltrados(true, filtrosAtivos, dataInicio, dataFim, tipoConstrucao, grauRisco);
  }

  function limparFiltros() {
    const filtrosVazios = criarFiltrosVazios();

    setFiltrosAtivos(filtrosVazios);
    setFiltrosAplicados(filtrosVazios);
    setDataInicio("");
    setDataFim("");
    setDataInicioAplicada("");
    setDataFimAplicada("");
    setTipoConstrucao("");
    setTipoConstrucaoAplicado("");
    setGrauRisco("");
    setGrauRiscoAplicado("");
    buscarUsuariosFiltrados(false, filtrosVazios, "", "", "", "");
  }

  function removerFiltroAplicado(chave: string) {
    const novosFiltros = { ...filtrosAplicados, [chave]: false };
    const novoInicio = chave === "periodo" ? "" : dataInicioAplicada;
    const novoFim = chave === "periodo" ? "" : dataFimAplicada;
    const novaConstrucao = chave === "construcao" ? "" : tipoConstrucaoAplicado;
    const novoRisco = chave === "grauRisco" ? "" : grauRiscoAplicado;

    setFiltrosAplicados(novosFiltros);
    setFiltrosAtivos((prev) => ({ ...prev, [chave]: false }));

    if (chave === "periodo") {
      setDataInicio("");
      setDataFim("");
      setDataInicioAplicada("");
      setDataFimAplicada("");
    }

    if (chave === "construcao") {
      setTipoConstrucao("");
      setTipoConstrucaoAplicado("");
    }
    if (chave === "grauRisco") {
      setGrauRisco("");
      setGrauRiscoAplicado("");
    }

    buscarUsuariosFiltrados(true, novosFiltros, novoInicio, novoFim, novaConstrucao, novoRisco);
  }

  async function exportarUsuarios() {
    const confirmou = window.confirm("Tem certeza que deseja exportar o relatório consolidado com chefe da família, membros, vulnerabilidades e prioridades de evacuação?");
    if (!confirmou) return;

    setExportando(true);
    setFeedback({ tipo: "info", texto: "Gerando relatório consolidado. Aguarde..." });

    try {
      await baixarRelatorioCsv("relatorio-familias.csv", montarParametrosConsulta());
      setFeedback({ tipo: "sucesso", texto: "Relatório exportado com sucesso." });
    } catch (error) {
      console.error("Erro ao exportar relatório:", error);
      setFeedback({ tipo: "erro", texto: "Não foi possível exportar o relatório." });
    } finally {
      setExportando(false);
    }
  }

  const filtrosAplicadosDetalhes = obterFiltrosAplicadosDetalhes();

  return (
    <div className="usuarios-page">
      <header className="usuarios-topbar">
        <button className="usuarios-voltar" type="button" onClick={onVoltar}>
          Voltar
        </button>

        {/* RETORNADO EXATAMENTE COMO ESTAVA ORIGINALMENTE PARA USAR O iconeLogo COMPILADO */}
        <label className="usuarios-busca">
          <span className="sr-only">Buscar usuário</span>
          <input
            type="search"
            aria-label="Buscar usuário"
            placeholder="Buscar por nome..."
            value={pesquisaNome}
            onChange={(e) => setPesquisaNome(e.target.value)}
          />
          <img src={pesquisarIcone} alt="" aria-hidden="true" />
        </label>

        <button
          className="usuarios-filtrar"
          type="button"
          onClick={abrirFiltros}
          aria-label="Filtrar usuários"
        >
          <img src={filtroIcone} alt="" aria-hidden="true" />
        </button>

        <button
          className={`usuarios-arquivados ${apenasArquivados ? "ativo" : ""}`}
          type="button"
          onClick={onArquivados}
          aria-label={apenasArquivados ? "Sair dos cadastros arquivados" : "Ver cadastros arquivados"}
          title="Arquivados"
        >
          <span className="usuarios-arquivados-icone" aria-hidden="true" />
        </button>

        <div className="visao-agente-logo-container">
          <img className="visao-agente-logo-nova" src={logoSecundaria} alt="GeoRisco" />
        </div>
      </header>

      <main className="usuarios-main">
        <h1>{apenasArquivados ? "Cadastros arquivados" : "Cadastros"}</h1>
        <p className="usuarios-subtitulo">
          {apenasArquivados
            ? "Selecione um cadastro arquivado para ver as informações ou desarquivar."
            : "Selecione o cadastro para ver mais informações."}
        </p>

        {filtrosAplicadosDetalhes.length > 0 ? (
          <div className="usuarios-filtros-aplicados" aria-label="Filtros aplicados">
            {filtrosAplicadosDetalhes.map((filtro) => (
              <span className="usuarios-filtro-chip" style={{ backgroundColor: filtro.color }} key={filtro.chave}>
                {filtro.label}
                <button
                  className="usuarios-filtro-remover"
                  type="button"
                  onClick={() => removerFiltroAplicado(filtro.chave)}
                  aria-label={`Remover filtro ${filtro.label}`}
                >
                  x
                </button>
              </span>
            ))}
          </div>
        ) : null}

        {feedback ? <p className={`usuarios-feedback ${feedback.tipo}`} role="status">{feedback.texto}</p> : null}

        <section className="usuarios-card" aria-label="Tabela de usuários">
          <div className="usuarios-grid usuarios-grid-header">
            <span>Nome do chefe de família</span>
            <span>Prioridade</span>
            <span>Membros</span>
            <span>Região</span>
            <span>Status</span>
            <span>Data do registro</span>
          </div>

          <div className="usuarios-lista">
            {carregando ? <div className="usuarios-estado">Carregando dados da Defesa Civil...</div> : null}
            {erro ? <p className="usuarios-estado erro">{erro}</p> : null}

            {!carregando && !erro && listaUsuarios.length > 0 ? (
              listaUsuarios.map((usuario) => (
                <button
                  className="usuarios-grid usuarios-linha"
                  type="button"
                  key={usuario.idUnico}
                  onClick={() => onSelecionarUsuario?.(usuario.idUnico)}
                >
                  <strong>{usuario.nome}</strong>
                  <span className={`prioridade-badge ${usuario.prioridade}`}>
                    {prioridadeLabel[usuario.prioridade]}
                  </span>
                  <span>{usuario.membros}</span>
                  <span>{usuario.regiao}</span>
                  <span className={usuario.status === "Ativo" ? "status ativo" : "status desativado"}>
                    {usuario.status}
                  </span>
                  <span>{usuario.dataRegistro}</span>
                </button>
              ))
            ) : null}

            {!carregando && !erro && listaUsuarios.length === 0 ? (
              <div className="usuarios-estado">
                {apenasArquivados ? "Nenhum cadastro arquivado encontrado." : "Nenhuma família encontrada para os filtros aplicados."}<br />
                <span>{apenasArquivados ? "Cadastros desarquivados voltam para a lista principal." : "Tente ajustar os critérios de vulnerabilidade ou o termo digitado."}</span>
              </div>
            ) : null}
          </div>
        </section>
      </main>

      <footer className="usuarios-footer">
        <button type="button" onClick={exportarUsuarios} disabled={exportando}>
          {exportando ? "Exportando..." : "Exportar relatório"}
        </button>
      </footer>

      {filtroAberto ? (
        <FiltroPopup
          onClose={fecharFiltros}
          onFiltrar={aplicarFiltros}
          filtrosAtivos={filtrosAtivos}
          onAlternarFiltro={alternarFiltro}
          onLimparFiltros={limparFiltros}
          dataInicio={dataInicio}
          setDataInicio={setDataInicio}
          dataFim={dataFim}
          setDataFim={setDataFim}
          tipoConstrucao={tipoConstrucao}
          setTipoConstrucao={setTipoConstrucao}
          grauRisco={grauRisco}
          setGrauRisco={setGrauRisco}
        />
      ) : null}
    </div>
  );
}
