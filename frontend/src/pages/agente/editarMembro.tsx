import { useEffect } from "react";
import iconeLogo from "../../assets/iconeLogoBranco.svg";
import { aplicarEstadoVisualCampos } from "../../helpers/camposVisuais.helper";
import "../../styles/editarMembro.css";

type CampoMembro = {
  label: string;
  valor: string;
  obrigatorio?: boolean;
};

type GrupoOpcoes = {
  titulo: string;
  opcoes: string[];
};

type EditarMembroProps = {
  modo?: "adicionar" | "editar";
  onCancelar?: () => void;
  onSalvar?: () => void;
};

const camposMembro: CampoMembro[] = [
  { label: "Nome Completo", valor: "Maria Flor", obrigatorio: true },
  { label: "Nome Social", valor: "Maria Flor" },
  { label: "Apelido", valor: "Maria" },
  { label: "CPF", valor: "123.456.789-00" },
  { label: "Renda", valor: "0" },
  { label: "Data de Nascimento", valor: "11/05/2018", obrigatorio: true },
  { label: "Parentesco", valor: "Filha", obrigatorio: true },
  { label: "Escolaridade", valor: "Ensino Fundamental" },
];

const gruposOpcoes: GrupoOpcoes[] = [
  { titulo: "Sexo", opcoes: ["Masculino", "Feminino", "Prefiro não responder"] },
  { titulo: "Situação ocupacional", opcoes: ["Estudante", "Aposentado", "Autônomo", "Empregado"] },
  { titulo: "Status de Vida", opcoes: ["Falecido", "Vivo", "Desaparecido"] },
];

// A prop modo separa adicionar membro vazio de editar membro com dados carregados da API.
function LogoTopo() {
  return (
    <div className="editar-membro-logo" aria-label="GeoRisc">
      <span className="editar-membro-logo-geo">GEO</span>
      <img className="editar-membro-logo-icon" src={iconeLogo} alt="" aria-hidden="true" />
      <span className="editar-membro-logo-risc">RISC</span>
    </div>
  );
}

function Campo({ label, valor, obrigatorio }: CampoMembro) {
  return (
    <label className="editar-membro-field">
      <span>
        {label}
        {obrigatorio ? <strong> *</strong> : null}
      </span>
      <input type="text" defaultValue={valor} />
    </label>
  );
}

function GrupoCheckbox({ titulo, opcoes }: GrupoOpcoes) {
  return (
    <fieldset className="editar-membro-opcoes">
      <legend>{titulo}</legend>
      <div>
        {opcoes.map((opcao) => (
          <label key={opcao}>
            <input type="checkbox" />
            {opcao}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function EditarMembro({ modo = "editar", onCancelar, onSalvar }: EditarMembroProps) {
  const camposFormulario = modo === "adicionar" ? camposMembro.map((campo) => ({ ...campo, valor: "" })) : camposMembro;

  useEffect(() => {
    return aplicarEstadoVisualCampos(".editar-membro-page");
  }, [modo]);

  return (
    <main className="editar-membro-page">
      <header className="editar-membro-topbar">
        <LogoTopo />

        <nav className="editar-membro-etapas" aria-label="Etapas do cadastro">
          <button className="ativa" type="button">
            Residência
          </button>
          <button type="button">Família</button>
          <button type="button">Fotos</button>
        </nav>
      </header>

      <form className="editar-membro-form">
        <h1>Composição Familiar</h1>

        {camposFormulario.slice(0, 3).map((campo) => (
          <Campo key={campo.label} {...campo} />
        ))}

        <GrupoCheckbox {...gruposOpcoes[0]} />

        {camposFormulario.slice(3, 6).map((campo) => (
          <Campo key={campo.label} {...campo} />
        ))}

        <GrupoCheckbox {...gruposOpcoes[1]} />

        {camposFormulario.slice(6).map((campo) => (
          <Campo key={campo.label} {...campo} />
        ))}

        <GrupoCheckbox {...gruposOpcoes[2]} />

        <footer className="editar-membro-actions">
          <button type="button" onClick={onCancelar}>
            Cancelar
          </button>
          <button type="button" onClick={onSalvar}>
            Salvar
          </button>
        </footer>
      </form>
    </main>
  );
}
