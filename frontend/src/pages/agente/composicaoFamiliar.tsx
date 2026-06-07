import iconeLogo from "../../assets/iconeLogoBranco.svg";
import "../../styles/composicaoFamiliar.css";

type ComposicaoFamiliarProps = {
  dados: any;
  onAtualizarDados: (novosDados: any) => void;
  onVoltar?: () => void;
  onProximo?: () => void;
  onAdicionarMembro?: () => void;
  onEditarMembro?: () => void;
  onEditarAnimal?: (indice?: number) => void;
};

const deficiencias = ["Motora", "Visual", "Auditiva", "Intelectual"];
const mobilidades = ["Sem Restricao", "Mobilidade Reduzida", "Acamado"];

function LogoTopo() {
  return (
    <div className="composicao-logo" aria-label="GeoRisc">
      <span className="composicao-logo-geo">GEO</span>
      <img
        className="composicao-logo-icon"
        src={iconeLogo}
        alt=""
        aria-hidden="true"
      />
      <span className="composicao-logo-risc">RISC</span>
    </div>
  );
}

function formatarEspecie(especie: string) {
  const especies: Record<string, string> = {
    cao: "Cachorro",
    cachorro: "Cachorro",
    gato: "Gato",
    ave: "Ave",
    outro: "Outro",
  };

  return especies[especie] ?? especie ?? "Animal";
}

export default function ComposicaoFamiliar({
  dados,
  onVoltar,
  onProximo,
  onAdicionarMembro,
  onEditarMembro,
  onEditarAnimal,
}: ComposicaoFamiliarProps) {
  const anoAtual = new Date().getFullYear();

  const totalMembros =
    dados.membros.length + (dados.responsavel.nomeCompleto ? 1 : 0);

  let qtdCriancas = 0;
  let qtdIdosos = 0;

  const todosMoradores = [...dados.membros];

  if (dados.responsavel.nomeCompleto) {
    todosMoradores.push(dados.responsavel);
  }

  todosMoradores.forEach((morador) => {
    if (morador.dataNascimento) {
      const anoNasc =
        Number(morador.dataNascimento.split("-")[0]) ||
        Number(morador.dataNascimento.split("/")[2]);

      if (anoNasc) {
        const idade = anoAtual - anoNasc;

        if (idade <= 12) {
          qtdCriancas++;
        }

        if (idade >= 60) {
          qtdIdosos++;
        }
      }
    }
  });

  const resumoFamilia = [
    { label: "Criancas (0 - 12)", valor: qtdCriancas },
    { label: "Idosos (60+)", valor: qtdIdosos },
    { label: "Gestantes", valor: 0 },
    { label: "Total", valor: totalMembros },
  ];

  return (
    <main className="composicao-page">
      <header className="composicao-topbar">
        <LogoTopo />

        <nav className="cadastro-etapas" aria-label="Etapas do cadastro">
          <button type="button" onClick={onVoltar}>
            Residencia
          </button>

          <button className="ativa" type="button">
            Familia
          </button>

          <button type="button" onClick={onProximo}>
            Fotos
          </button>
        </nav>
      </header>

      <section className="composicao-section">
        <div className="composicao-section-header">
          <h1>Composicao Familiar</h1>

          <button type="button" onClick={onAdicionarMembro}>
            <span aria-hidden="true">+</span> Adicionar Membro
          </button>
        </div>

        <div className="membros-lista">
          {dados.responsavel.nomeCompleto && (
            <article
              className="membro-card"
              style={{ borderLeft: "4px solid #00336a" }}
            >
              <div>
                <strong>{dados.responsavel.nomeCompleto}</strong>
                <span>Responsável Familiar</span>
                <span>{dados.responsavel.dataNascimento}</span>
              </div>

              <span
                className="membro-status"
                style={{ background: "#e1f5fe", color: "#0288d1" }}
              >
                Chefe
              </span>
            </article>
          )}

          {dados.membros.length === 0 ? (
            <p
              style={{
                color: "#7f8c8d",
                fontStyle: "italic",
                padding: "10px 0",
              }}
            >
              Nenhum membro adicional cadastrado.
            </p>
          ) : (
            dados.membros.map((membro: any, index: number) => (
              <article className="membro-card" key={index}>
                <div>
                  <strong>{membro.nome || "Não informado"}</strong>
                  <span>{membro.parentesco || "Outro"}</span>
                  <span>{membro.dataNascimento}</span>
                </div>

                <span className="membro-status">Ativo</span>

                <button type="button" onClick={onEditarMembro}>
                  Editar
                </button>
              </article>
            ))
          )}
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
            <select defaultValue={dados.responsavel.nomeCompleto || "padrao"}>
              {dados.responsavel.nomeCompleto && (
                <option value={dados.responsavel.nomeCompleto}>
                  {dados.responsavel.nomeCompleto} (Resp.)
                </option>
              )}

              {dados.membros.map((membro: any, index: number) => (
                <option key={index} value={membro.nome}>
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
                  <input type="checkbox" /> {deficiencia}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Mobilidade</legend>

            <div className="radio-list">
              {mobilidades.map((mobilidade, index) => (
                <label key={mobilidade}>
                  <input
                    type="radio"
                    name="mobilidade"
                    defaultChecked={index === 0}
                  />{" "}
                  {mobilidade}
                </label>
              ))}
            </div>
          </fieldset>

          <label>
            Doencas Cronicas / Observacoes
            <textarea placeholder="Ex: Diabetes, Hipertensão, uso de cadeira de rodas..." />
          </label>
        </div>
      </section>

      <section className="composicao-section">
        <div className="composicao-section-header">
          <h2>Animais Domesticos</h2>

          <button type="button" onClick={() => onEditarAnimal?.()}>
            <span aria-hidden="true">+</span> Adicionar Animal
          </button>
        </div>

        <div className="animais-lista">
          {dados.animais.length === 0 ? (
            <p
              style={{
                color: "#7f8c8d",
                fontStyle: "italic",
                padding: "10px 0",
              }}
            >
              Nenhum animal registrado para esta residência.
            </p>
          ) : (
            dados.animais.map((animal: any, index: number) => (
              <article
                className="animal-composicao-card"
                key={animal.id ?? index}
              >
                <div>
                  <strong>
                    {formatarEspecie(
                      animal.especie || animal.tipo || animal.descricao
                    )}
                  </strong>

                  <span>
                    {animal.quantidade || 1} unidade(s) -{" "}
                    {animal.observacoes || "Sem observações"}
                  </span>
                </div>

                <button type="button" onClick={() => onEditarAnimal?.(index)}>
                  Editar
                </button>
              </article>
            ))
          )}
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