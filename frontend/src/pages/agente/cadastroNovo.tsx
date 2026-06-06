import iconeLogo from "../../assets/iconeLogoBranco.svg";
import "../../styles/cadastroNovo.css";

type CampoFormulario = {
  label: string;
  valor: string;
  obrigatorio?: boolean;
  meio?: boolean;
};

type GrupoOpcoes = {
  titulo: string;
  opcoes: string[];
};

type CadastroNovoProps = {
  onCancelar?: () => void;
  onProximo?: () => void;
};

const camposResidencia: CampoFormulario[] = [
  { label: "Endereco (Rua, N.)", valor: "Rua das Oliveiras, n. 123 - Santo Andre, SP", obrigatorio: true },
  { label: "Complemento", valor: "", meio: true },
  { label: "Bairro/Regiao", valor: "Vila Luzita", obrigatorio: true, meio: true },
  { label: "Uso do imovel", valor: "Alugado" },
  { label: "Tempo de Residencia", valor: "5 meses" },
  { label: "Tipo de Construcao", valor: "Madeira", obrigatorio: true },
];

const camposResponsavel: CampoFormulario[] = [
  { label: "Nome Completo", valor: "Maria Silva Dos Santos" },
  { label: "Nome Social", valor: "Maria", obrigatorio: true },
  { label: "Apelido", valor: "Maria", obrigatorio: true },
  { label: "CPF", valor: "123.456.708-00" },
  { label: "Data de Nascimento", valor: "12/02/1980", obrigatorio: true },
  { label: "Renda", valor: "0" },
  { label: "Parentesco", valor: "Filha", obrigatorio: true },
  { label: "Escolaridade", valor: "Ensino Fundamental" },
  { label: "Telefone / Contato", valor: "(98)765432001" },
  { label: "E-mail", valor: "mariasilvaaaaaaaaaaaaaaaaaa57@gmail.com" },
  { label: "Telefone de Emergencia", valor: "(01)0003853003" },
  { label: "Nome da Mae", valor: "Maria de Lurdes" },
  { label: "Nome do Pai", valor: "Jose da Silva" },
  { label: "Nis", valor: "209403940392093" },
];

const gruposOpcoes: GrupoOpcoes[] = [
  { titulo: "Sexo", opcoes: ["Masculino", "Feminino", "Prefiro nao responder"] },
  { titulo: "Situacao Ocupacional", opcoes: ["Estudante", "Aposentado", "Autonomo", "Empregado"] },
  { titulo: "Status de Vida", opcoes: ["Falecido", "Vivo", "Desaparecido"] },
  { titulo: "Raca", opcoes: ["Pretos", "Pardos", "Brancos", "Indigenas", "Amarelos"] },
  { titulo: "Estado Civil", opcoes: ["Solteiro", "Casado", "Viuvo", "Divorciado"] },
  { titulo: "Tem Veiculo", opcoes: ["Sim", "Nao"] },
];

// Dados mockados para preview; ao conectar o backend, preencher via API ou estado do formulario.
function LogoTopo() {
  return (
    <div className="cadastro-logo" aria-label="GeoRisc">
      <span className="cadastro-logo-geo">GEO</span>
      <img className="cadastro-logo-icon" src={iconeLogo} alt="" aria-hidden="true" />
      <span className="cadastro-logo-risc">RISC</span>
    </div>
  );
}

function Campo({ label, valor, obrigatorio, meio = false }: CampoFormulario) {
  return (
    <label className={meio ? "cadastro-field meio" : "cadastro-field"}>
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
    <fieldset className="cadastro-opcoes">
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

export default function CadastroNovo({ onCancelar, onProximo }: CadastroNovoProps) {
  return (
    <main className="cadastro-novo-page">
      <header className="cadastro-topbar">
        <LogoTopo />

        <nav className="cadastro-etapas" aria-label="Etapas do cadastro">
          <button className="ativa" type="button">
            Residencia
          </button>
          <button type="button">Familia</button>
          <button type="button">Fotos</button>
        </nav>
      </header>

      <section className="cadastro-gps-card" aria-label="Status de sincronizacao do GPS">
        <div>
          <h2>Status de sincronizacao do GPS</h2>
          <p>-23.6642, -46.5383</p>
        </div>

        <div className="cadastro-gps-actions">
          <button type="button">Sincronizar</button>
          <button type="button">Inserir Manual</button>
        </div>
      </section>

      <form className="cadastro-form">
        <section className="cadastro-section">
          <h1>Localizacao da Residencia</h1>

          <div className="cadastro-grid">
            {camposResidencia.map((campo) => (
              <Campo key={campo.label} {...campo} />
            ))}
          </div>
        </section>

        <section className="cadastro-section">
          <h2>Responsavel Familiar</h2>

          <div className="cadastro-grid">
            {camposResponsavel.slice(0, 5).map((campo) => (
              <Campo key={campo.label} {...campo} />
            ))}
          </div>

          {gruposOpcoes.slice(0, 3).map((grupo) => (
            <GrupoCheckbox key={grupo.titulo} {...grupo} />
          ))}

          <div className="cadastro-grid">
            {camposResponsavel.slice(5, 8).map((campo) => (
              <Campo key={campo.label} {...campo} />
            ))}
          </div>

          {gruposOpcoes.slice(3, 4).map((grupo) => (
            <GrupoCheckbox key={grupo.titulo} {...grupo} />
          ))}

          <div className="cadastro-grid">
            {camposResponsavel.slice(8).map((campo) => (
              <Campo key={campo.label} {...campo} />
            ))}
          </div>

          {gruposOpcoes.slice(4).map((grupo) => (
            <GrupoCheckbox key={grupo.titulo} {...grupo} />
          ))}
        </section>

        <footer className="cadastro-actions">
          <button type="button" onClick={onCancelar}>
            Cancelar
          </button>
          <button type="button" onClick={onProximo}>
            Proximo
          </button>
        </footer>
      </form>
    </main>
  );
}
