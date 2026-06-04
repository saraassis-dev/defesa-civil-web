import iconeLogo from "../../assets/iconeLogoBranco.svg";
import setaIcone from "../../assets/seta.svg";
import "../../styles/detalhesCadastro.css";

type Prioridade = {
  nome: string;
  tipo: "alta" | "media" | "baixa";
};

type MembroFamilia = {
  nome: string;
  parentesco: string;
  nascimento: string;
  documento: string;
  sexo: string;
  ocupacao: string;
  escolaridade: string;
  renda: string;
  statusVida: string;
  mobilidade: string;
  deficiencia: string;
  statusCadastro: string;
};

type Cadastro = {
  nomeCompleto: string;
  nomeSocial: string;
  cpf: string;
  dataNascimento: string;
  telefone: string;
  composicaoFamiliar: string;
  endereco: string;
  coordenadas: string;
  pontoReferencia: string;
  email: string;
  possuiVeiculo: string;
  nomeMae: string;
  nomePai: string;
  sexo: string;
  renda: string;
  situacaoOcupacional: string;
  escolaridade: string;
  nis: string;
  statusVida: string;
  estadoCivil: string;
  raca: string;
  mobilidade: string;
  deficiencia: string;
  observacoes: string;
  prioridades: Prioridade[];
  membrosFamilia: MembroFamilia[];
  animais: string[];
};

// Mock do detalhe: substituir por GET /familias/:id usando o id selecionado na lista.
const cadastroMock: Cadastro = {
  nomeCompleto: "Maria Silva Dos Santos",
  nomeSocial: "Dona Maria",
  cpf: "123.456.708-00",
  dataNascimento: "12/02/1980",
  telefone: "(98) 76543-2001",
  composicaoFamiliar: "3 pessoas",
  endereco: "Rua das Oliveiras, n. 123 - Santo Andre, SP",
  coordenadas: "-23.6642, -46.5383",
  pontoReferencia: "Proximo a Escola Estadual",
  email: "dona.maria.007@gmail.com",
  possuiVeiculo: "Nao",
  nomeMae: "Valkiria Silva Pereira",
  nomePai: "Joao Pedro dos Santos",
  sexo: "Feminino",
  renda: "R$ 1.000,00",
  situacaoOcupacional: "Autonomo",
  escolaridade: "Ensino Medio Completo",
  nis: "2836462824",
  statusVida: "Vivo",
  estadoCivil: "Solteiro",
  raca: "Pardo",
  mobilidade: "Sem Restricao",
  deficiencia: "N/A",
  observacoes: "N/A",
  prioridades: [
    { nome: "Mobilidade reduzida", tipo: "alta" },
    { nome: "Criancas", tipo: "media" },
  ],
  membrosFamilia: [
    {
      nome: "Maria Flor",
      parentesco: "Filha",
      nascimento: "11/05/2018",
      documento: "123.456.78-05",
      sexo: "Feminino",
      ocupacao: "Estudante",
      escolaridade: "Ensino Fundamental",
      renda: "R$ 0,00",
      statusVida: "Vivo",
      mobilidade: "Sem restricao de mobilidade",
      deficiencia: "Sem deficiencia",
      statusCadastro: "Ativo",
    },
  ],
  animais: ["Cachorro | Porte pequeno"],
};

function InfoField({
  label,
  value,
  large = false,
}: {
  label: string;
  value: string;
  large?: boolean;
}) {
  return (
    <div className={large ? "info-field large" : "info-field"}>
      <label>{label}</label>
      <div className="info-value">{value}</div>
    </div>
  );
}

type DetalhesCadastroProps = {
  onVoltar?: () => void;
};

export default function DetalhesCadastro({ onVoltar }: DetalhesCadastroProps) {
  const cadastro = cadastroMock;

  function editarCadastro() {
    // Integrar com PUT /familias/:id ou endpoints especificos de responsavel/residencia.
    console.log("Editar cadastro");
  }

  function arquivarCadastro() {
    // Integrar com PUT /familias/:id/inativar para desativar o cadastro.
    console.log("Arquivar cadastro");
  }

  function exportarCadastro() {
    // Integrar com a rota de relatorio/exportacao se o backend expuser download por familia.
    console.log("Exportar cadastro");
  }

  return (
    <div className="detalhes-page">
      <header className="topbar">
        <div className="logo" aria-label="GeoRisc">
          <span className="logo-geo">GEO</span>
          <img className="logo-icon" src={iconeLogo} alt="" aria-hidden="true" />
          <span className="logo-risc">RISC</span>
        </div>

        <button className="detalhes-voltar" type="button" onClick={onVoltar} aria-label="Voltar">
          <img src={setaIcone} alt="" aria-hidden="true" />
        </button>
      </header>

      <main className="detalhes-container">
        <h1>Detalhes do cadastro</h1>

        <section className="cadastro-card">
          <div className="main-grid">
            <div className="dados-grid">
              <InfoField label="Nome completo" value={cadastro.nomeCompleto} large />
              <InfoField label="Nome social / Apelido" value={cadastro.nomeSocial} large />
              <InfoField label="CPF" value={cadastro.cpf} />
              <InfoField label="Data de nascimento" value={cadastro.dataNascimento} />
              <InfoField label="Telefone" value={cadastro.telefone} />
              <InfoField label="Composicao familiar" value={cadastro.composicaoFamiliar} />
              <InfoField label="Endereco" value={cadastro.endereco} large />
              <InfoField label="Coordenadas" value={cadastro.coordenadas} />
              <InfoField label="Ponto de referencia" value={cadastro.pontoReferencia} />
              <InfoField label="E-mail" value={cadastro.email} />
              <InfoField label="Possui veiculo?" value={cadastro.possuiVeiculo} />
            </div>

            <aside className="prioridades-box">
              <h2>Prioridades</h2>
              <span className="nivel-alta">Alta</span>

              <div className="prioridades-lista">
                {cadastro.prioridades.map((prioridade) => (
                  <div key={prioridade.nome} className={`prioridade-card ${prioridade.tipo}`}>
                    {prioridade.nome}
                  </div>
                ))}
              </div>

              <div className="fotos-box">
                <p>Fotos</p>
                <div className="foto-placeholder">Imagem</div>
              </div>
            </aside>
          </div>

          <section className="dados-complementares">
            <InfoField label="Nome da mae" value={cadastro.nomeMae} large />
            <InfoField label="Nome do pai" value={cadastro.nomePai} large />

            <InfoField label="Sexo" value={cadastro.sexo} />
            <InfoField label="Renda" value={cadastro.renda} />
            <InfoField label="Situacao ocupacional" value={cadastro.situacaoOcupacional} />
            <InfoField label="Escolaridade" value={cadastro.escolaridade} />

            <InfoField label="NIS" value={cadastro.nis} />
            <InfoField label="Status de vida" value={cadastro.statusVida} />
            <InfoField label="Estado civil" value={cadastro.estadoCivil} />
            <InfoField label="Raca" value={cadastro.raca} />

            <InfoField label="Mobilidade" value={cadastro.mobilidade} />
            <InfoField label="Deficiencia" value={cadastro.deficiencia} />
            <InfoField label="Doencas cronicas / Observacoes" value={cadastro.observacoes} large />
          </section>

          <section className="familia-section">
            <h2>Composicao familiar</h2>

            {cadastro.membrosFamilia.map((membro) => (
              <div className="familia-card" key={membro.nome}>
                <div>
                  <strong>{membro.nome}</strong>
                  <span>{membro.parentesco}</span>
                  <span>{membro.nascimento}</span>
                </div>

                <div>
                  <strong>{membro.nome}</strong>
                  <span>{membro.documento}</span>
                  <span>{membro.sexo}</span>
                </div>

                <div>
                  <strong>{membro.ocupacao}</strong>
                  <span>{membro.escolaridade}</span>
                  <span>{membro.renda}</span>
                </div>

                <div>
                  <span>{membro.statusVida}</span>
                  <span>{membro.mobilidade}</span>
                  <span>{membro.deficiencia}</span>
                </div>

                <span className="status-badge">{membro.statusCadastro}</span>
              </div>
            ))}
          </section>

          <section className="animais-section">
            <h2>Animais</h2>

            {cadastro.animais.map((animal) => (
              <div className="animal-card" key={animal}>
                <strong>{animal}</strong>
                <div className="animal-placeholder">Foto do animal</div>
              </div>
            ))}
          </section>
        </section>
      </main>

      <footer className="footer-actions">
        <button type="button" onClick={exportarCadastro}>
          Exportar
        </button>

        <button type="button" onClick={editarCadastro}>
          Editar
        </button>

        <button type="button" onClick={arquivarCadastro}>
          Arquivar
        </button>
      </footer>
    </div>
  );
}
