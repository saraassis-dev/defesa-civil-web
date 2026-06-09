import { useState, useEffect } from "react";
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
      <div className="info-value">{value || "Não informado"}</div>
    </div>
  );
}

type DetalhesCadastroProps = {
  usuario?: any; // Objeto dinâmico com o agregado completo vindo do Supabase
  onVoltar?: () => void;
};

export default function DetalhesCadastro({ usuario, onVoltar }: DetalhesCadastroProps) {

  // ===================== MAPEAMENTO DO CONTRATO DO BANCO PARA A TELA VIZUAL =====================
  const chefe = usuario?.responsavel || {};
  const enderecoObj = usuario?.endereco || {};
  const construcaoObj = usuario?.construcao || {};
  const avaliacaoObj = usuario?.avaliacaoRisco || usuario?.avaliacao_risco || {};
  const moradoresLista = usuario?.membros || usuario?.moradores || [];
  const animaisLista = usuario?.animais || [];
  const fotosLista = usuario?.fotos || [];

  // Formata o endereço completo para exibição na caixa de texto grande
  const enderecoCompleto = enderecoObj.rua
    ? `${enderecoObj.rua}, n. ${enderecoObj.numero}${enderecoObj.bairro ? ` - ${enderecoObj.bairro}` : ""}${enderecoObj.cidade ? ` - ${enderecoObj.cidade}, ${enderecoObj.estado || "SP"}` : ""}`
    : "Não informado";

  // Formata as coordenadas georreferenciadas salvadas pelo tablet
  const coordenadasTexto = enderecoObj.coordenadas?.latitude
    ? `${enderecoObj.coordenadas.latitude}, ${enderecoObj.coordenadas.longitude}`
    : enderecoObj.coordenadas || "Não cadastrado";

  // Mapeia dinamicamente os sinalizadores de prioridade calculados pelo service
  const prioridadesMapeadas: Prioridade[] = [];
  if (chefe?.vulnerabilidade?.idoso || usuario?.vulnerabilidade?.idoso) {
    prioridadesMapeadas.push({ nome: "Idoso na residência", tipo: "alta" });
  }
  if (chefe?.vulnerabilidade?.tipoDeficiencia !== "nenhuma" && chefe?.vulnerabilidade?.tipoDeficiencia) {
    prioridadesMapeadas.push({ nome: "Pessoa com Deficiência", tipo: "alta" });
  }
  if (construcaoObj.grauRisco === "R4" || construcaoObj.grauRisco === "R3") {
    prioridadesMapeadas.push({ nome: `Área de Risco Crítico (${construcaoObj.grauRisco})`, tipo: "alta" });
  }

  // Mapeia o array de membros secundários vindo do Supabase para o grid visual
  const membrosFamilia: MembroFamilia[] = moradoresLista.map((m: any) => ({
    nome: m.nomeCompleto || m.nome_completo || "Não informado",
    parentesco: m.parentesco || "Parente",
    nascimento: m.dataNascimento || m.data_nascimento || "Não informado",
    documento: m.cpf || "Sem CPF cadastrado",
    sexo: m.sexo === "feminino" ? "Feminino" : "Masculino",
    ocupacao: m.profissao || "Não informado",
    escolaridade: m.escolaridade || "Não informado",
    renda: m.renda ? `R$ ${Number(m.renda).toFixed(2)}` : "R$ 0,00",
    statusVida: m.statusVida === "ativo" ? "Vivo" : "Inativo",
    mobilidade: m.vulnerabilidade?.tipoMobilidade || "Sem restrição",
    deficiencia: m.vulnerabilidade?.tipoDeficiencia || "Nenhuma",
    statusCadastro: "Ativo"
  }));

  // Mapeia a lista de animais de estimação cadastrados
  const animaisMapeados: string[] = animaisLista.map((a: any) =>
    `${a.especie === "cao" ? "Cachorro" : a.especie === "gato" ? "Gato" : a.especie} | Porte ${a.porte || "médio"} (${a.quantidade || 1}x)`
  );

  function editarCadastro() {
    console.log("Editar cadastro id:", usuario?.idMoradia);
  }

  function arquivarCadastro() {
    console.log("Arquivar cadastro id:", usuario?.idMoradia);
  }

  function exportarCadastro() {
    console.log("Exportar cadastro para relatório de vistoria");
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
              <InfoField label="Nome completo" value={chefe.nomeCompleto || chefe.nome_completo} large />
              <InfoField label="Nome social / Apelido" value={chefe.nomeSocial || chefe.nome_social || "N/A"} large />
              <InfoField label="CPF" value={chefe.cpf} />
              <InfoField label="Data de nascimento" value={chefe.dataNascimento || chefe.data_nascimento} />
              <InfoField label="Telefone" value={chefe.telefone || "Não cadastrado"} />
              <InfoField label="Composição familiar" value={`${moradoresLista.length + 1} pessoas`} />
              <InfoField label="Endereço" value={enderecoCompleto} large />
              <InfoField label="Coordenadas" value={coordenadasTexto} />
              <InfoField label="Ponto de referência" value={enderecoObj.referencia || "N/A"} />
              <InfoField label="E-mail" value={chefe.email || "Não informado"} />
              <InfoField label="Grau de Risco do Imóvel" value={construcaoObj.grauRisco || "Não avaliado"} />
            </div>

            <aside className="prioridades-box">
              <h2>Prioridade Geral</h2>
              <span className={`nivel-${(usuario?.prioridadeEvacuacao || usuario?.nivelPrioridade || "media").toLowerCase()}`}>
                {usuario?.prioridadeEvacuacao || "Média"}
              </span>

              <div className="prioridades-lista">
                {prioridadesMapeadas.length > 0 ? (
                  prioridadesMapeadas.map((prioridade) => (
                    <div key={prioridade.nome} className={`prioridade-card ${prioridade.tipo}`}>
                      {prioridade.nome}
                    </div>
                  ))
                ) : (
                  <div className="prioridade-card baixa">Sem alertas de vulnerabilidade críticos</div>
                )}
              </div>

              <div className="fotos-box">
                <p>Fotos da Vistoria</p>
                {fotosLista.length > 0 ? (
                  <div className="foto-preview-container" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    {fotosLista.map((f: any, idx: number) => (
                      <img
                        key={idx}
                        src={f.url}
                        alt={`Vistoria ${f.tipo}`}
                        style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "6px" }}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="foto-placeholder">Nenhuma imagem anexada</div>
                )}
              </div>
            </aside>
          </div>

          <section className="dados-complementares">
            <InfoField label="Nome da mãe" value={chefe.nomeMae || chefe.nome_mae} large />
            <InfoField label="Nome do pai" value={chefe.nomePai || chefe.nome_pai || "Não informado"} large />

            <InfoField label="Sexo" value={chefe.sexo === "feminino" ? "Feminino" : "Masculino"} />
            <InfoField label="Renda do Chefe" value={chefe.renda ? `R$ ${Number(chefe.renda).toFixed(2)}` : "Não informada"} />
            <InfoField label="Situação ocupacional" value={chefe.profissao || "Não informado"} />
            <InfoField label="Escolaridade" value={chefe.escolaridade || "Não informado"} />

            <InfoField label="NIS" value={chefe.nis || "N/A"} />
            <InfoField label="Status de vida" value={chefe.statusVida === "falecido" ? "Falecido" : "Ativo"} />
            <InfoField label="Estado civil" value={chefe.estadoCivil || "Não informado"} />
            <InfoField label="Raça / Cor" value={chefe.corRaca || chefe.cor_raca || "Não informada"} />

            <InfoField label="Mobilidade" value={chefe.vulnerabilidade?.tipoMobilidade || "Sem restrições"} />
            <InfoField label="Deficiência" value={chefe.vulnerabilidade?.tipoDeficiencia || "Nenhuma"} />
            <InfoField label="Observações de Risco Operacional" value={avaliacaoObj.observacoes || "N/A"} large />
          </section>

          <section className="familia-section">
            <h2>Composição familiar secundária ({membrosFamilia.length} moradores agregados)</h2>
            {membrosFamilia.length > 0 ? (
              membrosFamilia.map((membro, idx) => (
                <div className="familia-card" key={idx}>
                  <div>
                    <strong>{membro.nome}</strong>
                    <span>{membro.parentesco}</span>
                    <span>Nascimento: {membro.nascimento}</span>
                  </div>
                  <div>
                    <strong>Documento</strong>
                    <span>{membro.documento}</span>
                    <span>Sexo: {membro.sexo}</span>
                  </div>
                  <div>
                    <strong>Ocupação / Economia</strong>
                    <span>{membro.ocupacao}</span>
                    <span>{membro.escolaridade}</span>
                    <span>Renda: {membro.renda}</span>
                  </div>
                  <div>
                    <strong>Saúde e Mobilidade</strong>
                    <span>{membro.statusVida}</span>
                    <span>Mobilidade: {membro.mobilidade}</span>
                    <span>Deficiência: {membro.deficiencia}</span>
                  </div>
                  <span className="status-badge">{membro.statusCadastro}</span>
                </div>
              ))
            ) : (
              <div style={{ padding: "15px", color: "#777", fontStyle: "italic" }}>Nenhum membro familiar adicional cadastrado para esta moradia.</div>
            )}
          </section>

          <section className="animais-section">
            <h2>Animais de Estimação Protegidos</h2>
            {animaisMapeados.length > 0 ? (
              animaisMapeados.map((animal, idx) => (
                <div className="animal-card" key={idx}>
                  <strong>{animal}</strong>
                  <div className="animal-placeholder" style={{ background: "#e0e7ff", color: "#4f46e5" }}>Animal Registrado para Resgate</div>
                </div>
              ))
            ) : (
              <div style={{ padding: "15px", color: "#777", fontStyle: "italic" }}>Nenhum animal doméstico registrado nesta vistoria.</div>
            )}
          </section>
        </section>
      </main>

      <footer className="footer-actions">
        <button type="button" onClick={exportarCadastro}>Exportar</button>
        <button type="button" onClick={editarCadastro}>Editar</button>
        <button type="button" onClick={arquivarCadastro}>Arquivar</button>
      </footer>
    </div>
  );
}