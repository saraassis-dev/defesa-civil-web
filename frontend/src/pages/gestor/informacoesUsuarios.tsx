import { useState, useEffect } from "react";
import api from "../../services/api"; // Importação do Axios para comunicar com o backend
import filtroIcone from "../../assets/filtro.svg";
import iconeLogo from "../../assets/iconeLogoBranco.svg";
import pesquisarIcone from "../../assets/pesquisar.svg";
import setaIcone from "../../assets/seta.svg";
import vetorFiltro from "../../assets/vetorFiltro.svg";
import "../../styles/informacoesUsuarios.css";

type Prioridade = "alta" | "media" | "baixa";
type StatusCadastro = "Ativo" | "Desativado";

type UsuarioResumo = {
  idUnico: string;
  nome: string;
  prioridade: Prioridade;
  membros: number;
  regiao: string;
  status: StatusCadastro;
};

const prioridadeLabel: Record<Prioridade, string> = {
  alta: "Alta",
  media: "Média",
  baixa: "Baixa",
};

// Interface interna do PopUp para gerenciar os estados de filtro passados pelo componente pai
function FiltroPopup({
  onClose,
  filtrosAtivos,
  onAlternarFiltro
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
                  color: isActive ? "#white" : filtro.color,
                  backgroundColor: isActive ? filtro.color : ""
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
  // Modificado para repassar o objeto completo do Supabase para o componente pai salvar
  onSelecionarUsuario?: (usuarioCompleto: any) => void;
};

export default function InformacoesUsuarios({ onVoltar, onSelecionarUsuario }: InformacoesUsuariosProps) {
  const [filtroAberto, setFiltroAberto] = useState(false);

  // ===================== ESTADOS DINÂMICOS DA TASK #233 =====================
  const [listaUsuarios, setListaUsuarios] = useState<UsuarioResumo[]>([]);
  const [dadosBrutos, setDadosBrutos] = useState<any[]>([]); // Guarda o array original do Supabase
  const [carregando, setCarregando] = useState(false);
  const [pesquisaNome, setPesquisaNome] = useState("");

  // Dicionário de controle dos filtros ativos do popup
  const [filtrosAtivos, setFiltrosAtivos] = useState<Record<string, boolean>>({
    idosos: false,
    criancas: false,
    pcd: false,
    mobilidade: false,
    gestante: false,
    chefe: false,
    desativados: false
  });

  // Alternador de estado para os botões do PopUp
  const alternarFiltro = (chave: string) => {
    setFiltrosAtivos((prev) => ({ ...prev, [chave]: !prev[chave] }));
  };

  // ===================== FUNÇÃO CENTRAL DE BUSCA ATUALIZADA E EM PORTUGUÊS =====================
  const buscarUsuariosFiltrados = async () => {
    setCarregando(true);
    try {
      const params: any = {};

      if (pesquisaNome.trim() !== "") params.nome = pesquisaNome.trim();

      // Mapeamento dos filtros para strings textuais exigidas pelo DTO
      if (filtrosAtivos.idosos) params.idoso = "true";
      if (filtrosAtivos.criancas) params.crianca = "true";
      if (filtrosAtivos.gestante) params.gestante = "true";
      if (filtrosAtivos.pcd) params.tipoDeficiencia = "true";
      if (filtrosAtivos.mobilidade) params.tipoMobilidade = "reduzida";
      if (filtrosAtivos.desativados) params.incluirInativos = "true";

      console.log("[GeoRisc] Requisitando GET /familias/busca com filtros:", params);

      const resposta = await api.get("/familias/busca", { params });

      // Captura o array de registros vindo da camada de serviço
      const registrosBanco = resposta.data?.registros || [];
      setDadosBrutos(registrosBanco); // Preserva o dado bruto para o clique de detalhes

      // Mapeia o retorno estruturado tratando as chaves e prioridades de forma segura
      const usuariosMapeados: UsuarioResumo[] = registrosBanco.map((item: any) => {

        // Converte dados do banco (números de 1-4 ou Strings R1-R4) de forma robusta
        let prioridadeTexto: Prioridade = "media";
        const pOriginal = String(item.prioridadeEvacuacao || item.grauRisco || item.nivelPrioridade || "").toLowerCase().trim();

        if (pOriginal === "4" || pOriginal === "r4" || pOriginal === "maxima" || pOriginal === "alta") {
          prioridadeTexto = "alta";
        } else if (pOriginal === "1" || pOriginal === "r1" || pOriginal === "baixa") {
          prioridadeTexto = "baixa";
        } else {
          prioridadeTexto = "media"; // Fallback seguro para R2, R3, 2, 3
        }

        return {
          // Evita erros de chaves duplicadas usando chaves estáveis
          idUnico: item.idMoradia || item.id_moradia || item.id || Math.random().toString(),
          nome: item.responsavel?.nomeCompleto || item.responsavel?.nome_completo || "Não informado",
          prioridade: prioridadeTexto,
          membros: Number(item.totalMoradores || item.membros?.length || item.moradores?.length || 0),
          regiao: item.endereco?.bairro || "Não informado",
          status: item.moradia?.status === "inativo" || item.status === "inativo" ? "Desativado" : "Ativo"
        };
      });

      setListaUsuarios(usuariosMapeados);
    } catch (error) {
      console.error("Erro ao buscar famílias com filtros:", error);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarUsuariosFiltrados();
  }, [pesquisaNome, filtrosAtivos]);

  function exportarUsuarios() {
    console.log("Exportar usuarios para relatório");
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
        <h1>Informações dos usuários</h1>

        <section className="usuarios-card" aria-label="Tabela de usuários">
          <div className="usuarios-grid usuarios-grid-header">
            <span>Nome</span>
            <span>Prioridade</span>
            <span>Membros</span>
            <span>Região</span>
            <span>Status</span>
          </div>

          <div className="usuarios-lista">
            {carregando ? (
              <div style={{ textAlign: "center", padding: "20px", color: "#666" }}>Carregando dados da Defesa Civil...</div>
            ) : listaUsuarios.length > 0 ? (
              listaUsuarios.map((usuario, index) => {
                // Recupera o objeto real completo do Supabase correspondente a essa linha
                const registroCompleto = dadosBrutos[index];

                return (
                  <button
                    className="usuarios-grid usuarios-linha"
                    type="button"
                    key={usuario.idUnico} // Chave única corrigida
                    onClick={() => onSelecionarUsuario?.(registroCompleto)} // Repassa o dado para os detalhes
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
                  </button>
                );
              })
            ) : (
              <div style={{ textAlign: "center", padding: "30px", color: "#666", fontWeight: "500" }}>
                Nenhuma família encontrada para os filtros aplicados.<br />
                <span style={{ fontSize: "14px", color: "#999" }}>Tente ajustar os critérios de vulnerabilidade ou o termo digitado.</span>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="usuarios-footer">
        <button type="button" onClick={exportarUsuarios}>
          Exportar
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