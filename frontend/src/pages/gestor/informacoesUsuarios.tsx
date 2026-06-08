import { useEffect, useState } from "react";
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
  id: string;
  nome: string;
  prioridade: Prioridade;
  membros: number;
  regiao: string;
  status: StatusCadastro;
};

type Filtro = {
  nome: string;
  cor: string;
  tamanho?: "grande" | "normal";
};

// Filtros visuais do prototipo; quando houver suporte na API, mapear cada filtro para query params.
const filtros: Filtro[] = [
  { nome: "Idosos", cor: "#109d47", tamanho: "grande" },
  { nome: "Tipo de construção", cor: "#743814" },
  { nome: "Crianças", cor: "#7628ae", tamanho: "grande" },
  { nome: "Desativados", cor: "#000000" },
  { nome: "PCD", cor: "#cb733f", tamanho: "grande" },
  { nome: "Período", cor: "#858283", tamanho: "grande" },
  { nome: "Mobilidade reduzida", cor: "#7a1c1c" },
  { nome: "Gestante / Lactante", cor: "#c13c8c" },
  { nome: "Chefe de Família", cor: "#c13c3e" },
];

const prioridadeLabel: Record<Prioridade, string> = {
  maxima: "Máxima",
  alta: "Alta",
  media: "Média",
  baixa: "Baixa",
};

function mapearFamiliaParaResumo(familia: any): UsuarioResumo {
  // Ajuste atual: converte o agregado do backend no formato da tabela do gestor.
  return {
    id: String(familia.idMoradia ?? familia.id),
    nome: familia.responsavel?.nomeCompleto ?? "Sem responsável",
    prioridade: familia.prioridadeEvacuacao ?? "baixa",
    membros: familia.totalMoradores ?? familia.moradores?.length ?? 0,
    regiao: familia.endereco?.bairro ?? familia.moradia?.bairro ?? "Não informado",
    status: familia.moradia?.status === "inativo" ? "Desativado" : "Ativo",
  };
}

function FiltroPopup({ onClose }: { onClose: () => void }) {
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
          {filtros.map((filtro) => (
            <button
              className={filtro.tamanho === "grande" ? "filtro-card grande" : "filtro-card"}
              type="button"
              key={filtro.nome}
              style={{ borderLeftColor: filtro.cor, color: filtro.cor }}
            >
              {filtro.nome}
            </button>
          ))}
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
  const [usuarios, setUsuarios] = useState<UsuarioResumo[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarFamilias() {
      try {
        setCarregando(true);
        setErro("");
        const resposta = await api.get("/familias", {
          params: { limite: 100, incluir_inativos: true },
        });

        setUsuarios((resposta.data.registros ?? []).map(mapearFamiliaParaResumo));
      } catch (error) {
        console.error("Erro ao carregar famílias do banco:", error);
        setErro("Não foi possível carregar os dados do banco.");
      } finally {
        setCarregando(false);
      }
    }

    carregarFamilias();
  }, []);

  async function exportarUsuarios() {
    try {
      await baixarRelatorioCsv("relatorio-familias.csv");
    } catch (error) {
      console.error("Erro ao exportar relatório:", error);
      alert("Não foi possível exportar o relatório.");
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
          <input type="search" aria-label="Buscar usuário" />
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
            {carregando ? <p>Carregando dados do banco...</p> : null}
            {erro ? <p>{erro}</p> : null}
            {!carregando && !erro && usuarios.length === 0 ? <p>Nenhum cadastro encontrado.</p> : null}

            {usuarios.map((usuario) => (
              <button
                className="usuarios-grid usuarios-linha"
                type="button"
                key={usuario.id}
                onClick={() => onSelecionarUsuario?.(usuario.id)}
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
            ))}
          </div>
        </section>
      </main>

      <footer className="usuarios-footer">
        <button type="button" onClick={exportarUsuarios}>
          Exportar
        </button>
      </footer>

      {filtroAberto ? <FiltroPopup onClose={() => setFiltroAberto(false)} /> : null}
    </div>
  );
}
