import iconeLogo from "../../assets/iconeLogoBranco.svg";
import "../../styles/composicaoFamiliar.css";

type MembroFamilia = {
  nome: string;
  parentesco: string;
  nascimento: string;
  status: "Ativo";
};

type ResumoFamilia = {
  label: string;
  valor: number;
};

type AnimalDomestico = {
  descricao: string;
  observacoes: string;
};

type ComposicaoFamiliarProps = {
  onVoltar?: () => void;
  onProximo?: () => void;
  onAdicionarMembro?: () => void;
  onEditarMembro?: () => void;
  onEditarAnimal?: () => void;
};

const membrosFamilia: MembroFamilia[] = [
  { nome: "Maria Flor", parentesco: "Filha", nascimento: "11/05/2018", status: "Ativo" },
  { nome: "Jose Leonardo", parentesco: "Filho", nascimento: "27/06/2019", status: "Ativo" },
  { nome: "Joao Vitor", parentesco: "Filho", nascimento: "19/04/2020", status: "Ativo" },
];

const resumoFamilia: ResumoFamilia[] = [
  { label: "Criancas (0 - 12)", valor: 3 },
  { label: "Idosos (60+)", valor: 0 },
  { label: "Gestantes", valor: 0 },
  { label: "Total", valor: 3 },
];

const deficiencias = ["Motora", "Visual", "Auditiva", "Intelectual"];
const mobilidades = ["Sem Restricao", "Mobilidade Reduzida", "Acamado"];

const animais: AnimalDomestico[] = [
  { descricao: "2 Cachorros porte medio", observacoes: "Observacoes / Necessidades" },
  { descricao: "Especie Quantidade Porte", observacoes: "Observacoes / Necessidades" },
  { descricao: "Especie Quantidade Porte", observacoes: "Observacoes / Necessidades" },
];

// Listas mockadas para preview; depois devem vir do cadastro/familia retornado pelo backend.
function LogoTopo() {
  return (
    <div className="composicao-logo" aria-label="GeoRisc">
      <span className="composicao-logo-geo">GEO</span>
      <img className="composicao-logo-icon" src={iconeLogo} alt="" aria-hidden="true" />
      <span className="composicao-logo-risc">RISC</span>
    </div>
  );
}

export default function ComposicaoFamiliar({
  onVoltar,
  onProximo,
  onAdicionarMembro,
  onEditarMembro,
  onEditarAnimal,
}: ComposicaoFamiliarProps) {
  return (
    <main className="composicao-page">
      <header className="composicao-topbar">
        <LogoTopo />

        <nav className="composicao-etapas" aria-label="Etapas do cadastro">
          <button type="button">Residencia</button>
          <button className="ativa" type="button">
            Familia
          </button>
          <button type="button">Fotos</button>
        </nav>
      </header>

      <section className="composicao-section">
        <div className="composicao-section-header">
          <h1>Composicao Familiar</h1>
          <button type="button" onClick={onAdicionarMembro}>
            <span aria-hidden="true">+</span>
            Adicionar Membro
          </button>
        </div>

        <div className="membros-lista">
          {membrosFamilia.map((membro) => (
            <article className="membro-card" key={membro.nome}>
              <div>
                <strong>{membro.nome}</strong>
                <span>{membro.parentesco}</span>
                <span>{membro.nascimento}</span>
              </div>
              <span className="membro-status">{membro.status}</span>
              <button type="button" onClick={onEditarMembro}>
                Editar
              </button>
            </article>
          ))}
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
        <h2>Saude, Deficiencia e Mobilidade</h2>

        <div className="saude-card">
          <label>
            Selecione o morador
            <select defaultValue="Maria Flor">
              {membrosFamilia.map((membro) => (
                <option key={membro.nome} value={membro.nome}>
                  {membro.nome}
                </option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend>Tipo de Deficiencia (PCD)</legend>
            <div className="checkbox-grid">
              {deficiencias.map((deficiencia) => (
                <label key={deficiencia}>
                  <input type="checkbox" />
                  {deficiencia}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Mobilidade</legend>
            <div className="radio-list">
              {mobilidades.map((mobilidade, index) => (
                <label key={mobilidade}>
                  <input type="radio" name="mobilidade" defaultChecked={index === 0} />
                  {mobilidade}
                </label>
              ))}
            </div>
          </fieldset>

          <label>
            Doencas Cronicas / Observacoes
            <textarea />
          </label>
        </div>
      </section>

      <section className="composicao-section">
        <div className="composicao-section-header">
          <h2>Animais Domesticos</h2>
          <button type="button" onClick={onEditarAnimal}>
            <span aria-hidden="true">+</span>
            Adicionar Animal
          </button>
        </div>

        <div className="animais-lista">
          {animais.map((animal, index) => (
            <article className="animal-composicao-card" key={`${animal.descricao}-${index}`}>
              <div>
                <strong>{animal.descricao}</strong>
                <span>{animal.observacoes}</span>
              </div>
              <button type="button" onClick={onEditarAnimal}>
                Editar
              </button>
            </article>
          ))}
        </div>
      </section>

      <footer className="composicao-actions">
        <button type="button" onClick={onVoltar}>
          Voltar
        </button>
        <button type="button" onClick={onProximo}>
          Proximo
        </button>
      </footer>
    </main>
  );
}
