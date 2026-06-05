import iconeLogo from "../../assets/iconeLogoBranco.svg";
import "../../styles/editarAnimal.css";

type EditarAnimalProps = {
  onCancelar?: () => void;
  onSalvar?: () => void;
};

const portes = ["Pequeno", "Medio", "Grande"];

// Tela reaproveitavel para adicionar/editar animal; onSalvar deve enviar o payload ao backend.
function LogoTopo() {
  return (
    <div className="editar-animal-logo" aria-label="GeoRisc">
      <span className="editar-animal-logo-geo">GEO</span>
      <img className="editar-animal-logo-icon" src={iconeLogo} alt="" aria-hidden="true" />
      <span className="editar-animal-logo-risc">RISC</span>
    </div>
  );
}

function CampoTexto({ label, valor }: { label: string; valor: string }) {
  return (
    <label className="editar-animal-field">
      <span>{label}</span>
      <input type="text" defaultValue={valor} />
    </label>
  );
}

export default function EditarAnimal({ onCancelar, onSalvar }: EditarAnimalProps) {
  return (
    <main className="editar-animal-page">
      <header className="editar-animal-topbar">
        <LogoTopo />

        <nav className="editar-animal-etapas" aria-label="Etapas do cadastro">
          <button className="ativa" type="button">
            Residencia
          </button>
          <button type="button">Familia</button>
          <button type="button">Fotos</button>
        </nav>
      </header>

      <form className="editar-animal-form">
        <h1>Adicionar animal</h1>

        <CampoTexto label="Especie" valor="cachorro" />

        <fieldset className="editar-animal-porte">
          <legend>Porte</legend>
          <div>
            {portes.map((porte) => (
              <label key={porte}>
                <input type="checkbox" />
                {porte}
              </label>
            ))}
          </div>
        </fieldset>

        <CampoTexto label="Quantidade" valor="123.456.789-00" />
        <CampoTexto label="Observacao" valor="0" />

        <section className="editar-animal-fotos" aria-labelledby="editar-animal-fotos-title">
          <h2 id="editar-animal-fotos-title">Fotos</h2>

          <div className="editar-animal-fotos-grid">
            <div className="editar-animal-captura">
              <div className="editar-animal-camera" aria-hidden="true">
                <span />
              </div>
              <button type="button">Tirar Foto</button>
              <button className="editar-animal-galeria" type="button">
                Selecionar da Galeria
              </button>
            </div>

            <div className="editar-animal-preview">
              <button type="button">Excluir</button>
            </div>
          </div>
        </section>

        <footer className="editar-animal-actions">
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
