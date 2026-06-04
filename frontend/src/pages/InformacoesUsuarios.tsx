import { useState } from "react";
import filtroIcone from "../assets/filtro.svg";
import iconeLogo from "../assets/iconelogobranco.svg";
import pesquisarIcone from "../assets/pesquisar.svg";
import setaIcone from "../assets/seta.svg";
import vetorFiltro from "../assets/vetorfiltro.svg";
import "../styles/informacoesUsuarios.css";

type Prioridade = "alta" | "media" | "baixa";
type StatusCadastro = "Ativo" | "Desativado";

type UsuarioResumo = {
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

const usuarios: UsuarioResumo[] = [
  { nome: "Maria Silva", prioridade: "alta", membros: 3, regiao: "Sitio dos Vianas", status: "Ativo" },
  { nome: "Joao Carlos", prioridade: "alta", membros: 2, regiao: "Parque Miami", status: "Ativo" },
  { nome: "Larissa Oliveira", prioridade: "baixa", membros: 3, regiao: "Sitio dos Vianas", status: "Ativo" },
  { nome: "Manuel Goncalves", prioridade: "media", membros: 4, regiao: "Cata Preta", status: "Ativo" },
  { nome: "Jose Almeida", prioridade: "media", membros: 3, regiao: "Sitio dos Vianas", status: "Ativo" },
  { nome: "Bruno Leon", prioridade: "baixa", membros: 1, regiao: "Jardim Alzira Franco", status: "Ativo" },
  { nome: "Carlos Lucas", prioridade: "alta", membros: 1, regiao: "Sitio dos Vianas", status: "Desativado" },
  { nome: "Ana Santos", prioridade: "media", membros: 2, regiao: "Sitio dos Vianas", status: "Desativado" },
  { nome: "Paulo Roberto", prioridade: "baixa", membros: 2, regiao: "Vila Luzita", status: "Desativado" },
];

const filtros: Filtro[] = [
  { nome: "Idosos", cor: "#109d47", tamanho: "grande" },
  { nome: "Tipo de construcao", cor: "#743814" },
  { nome: "Criancas", cor: "#7628ae", tamanho: "grande" },
  { nome: "Desativados", cor: "#000000" },
  { nome: "PCD", cor: "#cb733f", tamanho: "grande" },
  { nome: "Periodo", cor: "#858283", tamanho: "grande" },
  { nome: "Mobilidade reduzida", cor: "#7a1c1c" },
  { nome: "Gestante / Lactante", cor: "#c13c8c" },
  { nome: "Chefe de Familia", cor: "#c13c3e" },
];

const prioridadeLabel: Record<Prioridade, string> = {
  alta: "Alta",
  media: "Media",
  baixa: "Baixa",
};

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
  onSelecionarUsuario?: () => void;
};

export default function InformacoesUsuarios({ onVoltar, onSelecionarUsuario }: InformacoesUsuariosProps) {
  const [filtroAberto, setFiltroAberto] = useState(false);

  function exportarUsuarios() {
    console.log("Exportar usuarios");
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
          <span className="sr-only">Buscar usuario</span>
          <input type="search" aria-label="Buscar usuario" />
          <img src={pesquisarIcone} alt="" aria-hidden="true" />
        </label>

        <button
          className="usuarios-filtrar"
          type="button"
          onClick={() => setFiltroAberto(true)}
          aria-label="Filtrar usuarios"
        >
          <img src={filtroIcone} alt="" aria-hidden="true" />
        </button>
      </header>

      <main className="usuarios-main">
        <h1>Informacoes dos usuarios</h1>

        <section className="usuarios-card" aria-label="Tabela de usuarios">
          <div className="usuarios-grid usuarios-grid-header">
            <span>Nome</span>
            <span>Prioridade</span>
            <span>Membros</span>
            <span>Regiao</span>
            <span>Status</span>
          </div>

          <div className="usuarios-lista">
            {usuarios.map((usuario) => (
              <button
                className="usuarios-grid usuarios-linha"
                type="button"
                key={usuario.nome}
                onClick={onSelecionarUsuario}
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
