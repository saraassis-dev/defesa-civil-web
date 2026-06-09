import { useState, useEffect } from "react";
import filtroIcone from "../../assets/filtro.svg";
import iconeLogo from "../../assets/iconeLogoBranco.svg";
import pesquisarIcone from "../../assets/pesquisar.svg";
import setaIcone from "../../assets/seta.svg";
import vetorFiltro from "../../assets/vetorFiltro.svg";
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

function formatarDataRegistro(valor: unknown): string {
  if (!valor) return "Não informado";

  const data = new Date(String(valor));
  if (Number.isNaN(data.getTime())) return "Não informado";

  return data.toLocaleDateString("pt-BR");
}

function FiltroPopup({
  onClose,
  filtrosAtivos,
  onAlternarFiltro,
}: {
  onClose: () => void;
  filtrosAtivos: Record<string, boolean>;
  onAlternarFiltro: (nome: string) => void;
}) {
  const filtrosEstrutura = [
    { nome: "Idosos", color: "#109d47", tamanho: "grande", chave: "idosos" },
    { nome: "Tipo de construção", color: "#743814", chave: "construcao" },
    { nome: "Crianças", color: "#7628ae", tamanho: "grande", chave: "criancas" },
    { nome: "Desativados", color: "#000000", chave: "desativados" },
    { nome: "PCD", color: "#cb733f", tamanho: "grande", chave: "pcd" },
    { nome: "Período", color: "#858283", tamanho: "grande", chave: "periodo" },
    { nome: "Mobilidade reduzida", color: "#7a1c1c", chave: "mobilidade" },
    { nome: "Gestante / Lactante", color: "#c13c8c", chave: "gestante" },
    { nome: "Chefe de Família", color: "#c13c3e", chave: "chefe" },
  ];

  return (
    <div className="filtro-overlay" role="dialog" aria-modal="true" aria-labelledby="filtro-titulo">
      <section className="filtro-popup">
        <div className="filtro-header">
          <img className="filtro-header-icon" src={vetorFiltro} alt="" aria-hidden="true" />
          <h2 id="filtro-titulo">Filtrar por</h2>
          <button className="filtro-fechar" type="button" onClick={onClose} aria-label="Fechar filtros">
            x
          </button>
        </div>

        <div className="filtro-grid">
          {filtrosEstrutura.map((filtro) => {
            const isActive = filtrosAtivos[filtro.chave] || false;
            return (
              <button
                className={`${filtro.tamanho === "grande" ? "filtro-card grande" : "filtro-card"} ${isActive ? "ativo" : ""}`}
                type="button"
                key={filtro.nome}
                onClick={() => onAlternarFiltro(filtro.chave)}
                style={{
                  borderLeftColor: filtro.color,
                  color: isActive ? "#ffffff" : filtro.color,
                  backgroundColor: isActive ? filtro.color : "",
                }}
              >
                {filtro.nome}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

type InformacoesUsuariosProps = {
  onVoltar?: () => void;
  onSelecionarUsuario?: (id: string) => void;
};

export default function InformacoesUsuarios({ onVoltar, onSelecionarUsuario }: InformacoesUsuariosProps) {
  const [filtroAberto, setFiltroAberto] = useState(false);
  const [listaUsuarios, setListaUsuarios] = useState<UsuarioResumo[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [exportando, setExportando] = useState(false);
  const [pesquisaNome, setPesquisaNome] = useState("");
  const [erro, setErro] = useState("");
  const [feedback, setFeedback] = useState<{ tipo: "info" | "sucesso" | "erro"; texto: string } | null>(null);
  const [filtrosAtivos, setFiltrosAtivos] = useState<Record<string, boolean>>({
    idosos: false,
    criancas: false,
    pcd: false,
    mobilidade: false,
    gestante: false,
    chefe: false,
    desativados: false,
  });

  const alternarFiltro = (chave: string) => {
    setFiltrosAtivos((prev) => ({ ...prev, [chave]: !prev[chave] }));
  };

  const buscarUsuariosFiltrados = async () => {
    setCarregando(true);
    setErro("");
    setFeedback({ tipo: "info", texto: "Consultando cadastros no banco de dados..." });

    try {
      const params: any = {};

      if (pesquisaNome.trim() !== "") params.nome = pesquisaNome.trim();
      if (filtrosAtivos.idosos) params.idoso = "true";
      if (filtrosAtivos.criancas) params.crianca = "true";
      if (filtrosAtivos.gestante) params.gestante = "true";
      if (filtrosAtivos.pcd) params.vulnerabilidade = "pcd";
      if (filtrosAtivos.mobilidade) params.tipoMobilidade = "reduzida";
      if (filtrosAtivos.desativados) params.incluirInativos = "true";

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

      setListaUsuarios(usuariosMapeados);
      setFeedback({
        tipo: usuariosMapeados.length > 0 ? "sucesso" : "info",
        texto: usuariosMapeados.length > 0
          ? `${usuariosMapeados.length} cadastro(s) encontrado(s) para a consulta atual.`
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
  }, [pesquisaNome, filtrosAtivos]);

  async function exportarUsuarios() {
    setExportando(true);
    setFeedback({ tipo: "info", texto: "Gerando relatório consolidado. Aguarde..." });

    try {
      await baixarRelatorioCsv("relatorio-familias.csv");
      setFeedback({ tipo: "sucesso", texto: "Relatório exportado com sucesso." });
    } catch (error) {
      console.error("Erro ao exportar relatório:", error);
      setFeedback({ tipo: "erro", texto: "Não foi possível exportar o relatório." });
    } finally {
      setExportando(false);
    }
  }

  return (
    <div className="usuarios-page">
      <header className="usuarios-topbar">
        <div className="usuarios-logo" aria-label="GeoRisc">
          <span className="usuarios-logo-geo">GEO</span>
          <img className="usuarios-logo-icon" src={iconeLogo} alt="" aria-hidden="true" />
          <span className="usuarios-logo-risc">RISC</span>
        </div>

        <button className="usuarios-voltar" type="button" onClick={onVoltar} aria-label="Voltar">
          <img src={setaIcone} alt="" aria-hidden="true" />
        </button>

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
          onClick={() => setFiltroAberto(true)}
          aria-label="Filtrar usuários"
        >
          <img src={filtroIcone} alt="" aria-hidden="true" />
        </button>
      </header>

      <main className="usuarios-main">
        <h1>Cadastros</h1>
        <p className="usuarios-subtitulo">Selecione o cadastro para ver mais informações.</p>

        {feedback ? (
          <p className={`usuarios-feedback ${feedback.tipo}`} role="status">
            {feedback.texto}
          </p>
        ) : null}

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
                Nenhuma família encontrada para os filtros aplicados.<br />
                <span>Tente ajustar os critérios de vulnerabilidade ou o termo digitado.</span>
              </div>
            ) : null}
          </div>
        </section>
      </main>

      <footer className="usuarios-footer">
        <button type="button" onClick={exportarUsuarios} disabled={exportando}>
          {exportando ? "Exportando..." : "Exportar"}
        </button>
      </footer>

      {filtroAberto ? (
        <FiltroPopup
          onClose={() => setFiltroAberto(false)}
          filtrosAtivos={filtrosAtivos}
          onAlternarFiltro={alternarFiltro}
        />
      ) : null}
    </div>
  );
}
