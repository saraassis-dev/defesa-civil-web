import { useEffect, useState } from "react";
import iconeLogo from "../../assets/iconeLogoBranco.svg";
import setaIcone from "../../assets/seta.svg";
import { baixarRelatorioCsv } from "../../helpers/relatorio.helper";
import api from "../../services/api";
import "../../styles/detalhesCadastro.css";

type Prioridade = {
  nome: string;
  tipo: "maxima" | "alta" | "media" | "baixa";
};

type MembroFamilia = {
  nome: string;
  parentesco: string;
  nascimento: string;
  documento: string;
  sexo: string;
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
  grauRisco: string;
  nomeMae: string;
  nomePai: string;
  sexo: string;
  renda: string;
  escolaridade: string;
  nis: string;
  statusVida: string;
  estadoCivil: string;
  raca: string;
  mobilidade: string;
  deficiencia: string;
  gestante: string;
  tempoGestacao: string;
  lactante: string;
  tempoLactante: string;
  observacoes: string;
  historicoOcorrencias: string;
  observacoesSaude: string;
  prioridades: Prioridade[];
  fotos: Array<{ url: string; tipo: string }>;
  membrosFamilia: MembroFamilia[];
  animais: Array<{ descricao: string; observacoes: string; fotos: Array<{ url: string }> }>;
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

function GaleriaFotos({
  fotos,
  indice,
  onAnterior,
  onProxima,
  className,
  vazio,
  alt,
}: {
  fotos: Array<{ url: string; tipo?: string }>;
  indice: number;
  onAnterior: () => void;
  onProxima: () => void;
  className: string;
  vazio: string;
  alt: string;
}) {
  const fotoAtual = fotos[indice];

  return (
    <div className="detalhes-galeria">
      {fotoAtual ? (
        <img className={className} src={fotoAtual.url} alt={alt} />
      ) : (
        <div className={className}>{vazio}</div>
      )}

      {fotos.length > 1 ? (
        <div className="detalhes-galeria-controles">
          <button type="button" onClick={onAnterior} aria-label="Foto anterior">‹</button>
          <span>{indice + 1} / {fotos.length}</span>
          <button type="button" onClick={onProxima} aria-label="Próxima foto">›</button>
        </div>
      ) : null}
    </div>
  );
}

type DetalhesCadastroProps = {
  cadastroId?: string | null;
  onVoltar?: () => void;
  onEditar?: (id: string) => void;
  onHistorico?: () => void;
  onArquivado?: () => void;
};

function formatarValor(value: unknown, fallback = "Não informado") {
  return value === null || value === undefined || value === "" ? fallback : String(value);
}

function formatarEndereco(familia: any) {
  // Ajuste atual: monta o endereco exibido a partir do agregado real vindo do banco.
  const endereco = familia.endereco ?? {};
  return [
    endereco.rua,
    endereco.numero ? `n. ${endereco.numero}` : "",
    endereco.bairro,
    endereco.cidade,
    endereco.estado,
  ].filter(Boolean).join(" - ") || "Não informado";
}

function formatarCoordenadas(familia: any) {
  const coordenadas = familia.endereco?.coordenadas;
  if (!coordenadas) return "Não informado";
  return `${coordenadas.latitude}, ${coordenadas.longitude}`;
}

function formatarPrioridade(value: unknown) {
  const prioridade = String(value ?? "baixa");
  const labels: Record<string, string> = {
    maxima: "Máxima",
    alta: "Alta",
    media: "Média",
    baixa: "Baixa",
  };

  return labels[prioridade] ?? "Baixa";
}

function tipoPrioridade(value: unknown): Prioridade["tipo"] {
  const prioridade = String(value ?? "baixa");
  return prioridade === "maxima" ? "maxima" : prioridade === "media" ? "media" : prioridade === "alta" ? "alta" : "baixa";
}

function formatarGrauRisco(value: unknown) {
  const grau = String(value ?? "R1").trim().toUpperCase();
  const labels: Record<string, string> = {
    R1: "Sem risco",
    R3: "Alto-R3",
    R4: "Muito alto-R4",
  };

  return labels[grau] ?? "Nao informado";
}

function primeiraFotoAnimal(animal: any) {
  // Ajuste atual: aceita fotos vindas tanto do cadastro offline quanto do formato salvo no banco.
  if (typeof animal.fotoUrl === "string" && animal.fotoUrl) return animal.fotoUrl;
  if (typeof animal.urlFoto === "string" && animal.urlFoto) return animal.urlFoto;
  if (typeof animal.foto === "string" && animal.foto) return animal.foto;
  if (typeof animal.imagem === "string" && animal.imagem) return animal.imagem;

  const fotos = Array.isArray(animal.fotos)
    ? animal.fotos
    : Array.isArray(animal.fotosAnimal)
      ? animal.fotosAnimal
      : [];

  const primeiraFoto = fotos.find((foto: any) => foto?.url || foto?.fotoUrl || foto?.base64);
  return primeiraFoto?.url ?? primeiraFoto?.fotoUrl ?? primeiraFoto?.base64;
}

function fotosAnimal(animal: any) {
  const fotos = Array.isArray(animal.fotos)
    ? animal.fotos
    : Array.isArray(animal.fotosAnimal)
      ? animal.fotosAnimal
      : [];

  const normalizadas = fotos
    .map((foto: any) => ({ url: foto?.url ?? foto?.fotoUrl ?? foto?.base64 }))
    .filter((foto: { url?: string }) => Boolean(foto.url)) as Array<{ url: string }>;

  const primeira = primeiraFotoAnimal(animal);
  return normalizadas.length ? normalizadas : primeira ? [{ url: primeira }] : [];
}

function formatarNomeSocialApelido(responsavel: any) {
  const partes = [responsavel.nomeSocial, responsavel.nome_social, responsavel.apelido]
    .filter((valor) => typeof valor === "string" && valor.trim())
    .map((valor) => valor.trim());

  return partes.length ? partes.join(" / ") : "Não informado";
}

function juntarObservacoes(...valores: unknown[]) {
  const partes = valores
    .filter((valor) => valor !== null && valor !== undefined && String(valor).trim() !== "")
    .map((valor) => String(valor).trim());

  return partes.length ? partes.join("\n") : "Não informado";
}

function mapearFamiliaParaCadastro(familia: any): Cadastro {
  // Ajuste atual: converte GET /familias/:id para o formato que a tela de detalhes ja renderiza.
  const responsavel = familia.responsavel ?? {};
  const vulnerabilidade = responsavel.vulnerabilidade ?? {};
  const prioridade = familia.prioridadeEvacuacao ?? "baixa";
  const fotos = Array.isArray(familia.fotos) ? familia.fotos : [];

  return {
    nomeCompleto: formatarValor(responsavel.nomeCompleto),
    nomeSocial: formatarNomeSocialApelido(responsavel),
    cpf: formatarValor(responsavel.cpf),
    dataNascimento: formatarValor(responsavel.dataNascimento),
    telefone: formatarValor(responsavel.telefone),
    composicaoFamiliar: `${familia.totalMoradores ?? familia.moradores?.length ?? 0} pessoas`,
    endereco: formatarEndereco(familia),
    coordenadas: formatarCoordenadas(familia),
    pontoReferencia: formatarValor(familia.endereco?.referencia),
    email: formatarValor(responsavel.email),
    possuiVeiculo: familia.moradia?.possuiVeiculo === null || familia.moradia?.possuiVeiculo === undefined
      ? "Não informado"
      : familia.moradia.possuiVeiculo ? "Sim" : "Não",
    grauRisco: formatarGrauRisco(familia.construcao?.grauRisco ?? familia.construcao?.grau_risco ?? familia.moradia?.grauRisco),
    nomeMae: formatarValor(responsavel.nomeMae),
    nomePai: formatarValor(responsavel.nomePai),
    sexo: formatarValor(responsavel.sexo),
    renda: formatarValor(responsavel.renda),
    escolaridade: formatarValor(responsavel.escolaridade),
    nis: formatarValor(responsavel.nis),
    statusVida: formatarValor(responsavel.statusVida),
    estadoCivil: formatarValor(responsavel.estadoCivil),
    raca: formatarValor(responsavel.corRaca),
    mobilidade: formatarValor(vulnerabilidade.tipoMobilidade),
    deficiencia: formatarValor(vulnerabilidade.tipoDeficiencia),
    gestante: vulnerabilidade.gestante ? "Sim" : "Não",
    tempoGestacao: formatarValor(vulnerabilidade.periodoGestacional),
    lactante: vulnerabilidade.lactante ? "Sim" : "Não",
    tempoLactante: formatarValor(vulnerabilidade.periodoAmamentacao),
    observacoes: juntarObservacoes(familia.avaliacaoRisco?.observacoes, familia.avaliacao_risco?.observacoes),
    historicoOcorrencias: juntarObservacoes(
      familia.avaliacaoRisco?.sinaisRisco,
      familia.avaliacaoRisco?.sinais_risco,
      familia.avaliacao_risco?.sinaisRisco,
      familia.avaliacao_risco?.sinais_risco,
      familia.avaliacaoRisco?.historicoOcorrencias,
      familia.avaliacaoRisco?.historico_ocorrencias,
      familia.avaliacao_risco?.historicoOcorrencias,
      familia.avaliacao_risco?.historico_ocorrencias
    ),
    observacoesSaude: juntarObservacoes(
      vulnerabilidade.observacao,
      vulnerabilidade.observacoes,
      vulnerabilidade.doencasCronicas
    ),
    prioridades: [{ nome: formatarPrioridade(prioridade), tipo: tipoPrioridade(prioridade) }],
    fotos: fotos.map((foto: any) => ({
      url: foto.url,
      tipo: formatarValor(foto.tipo, "Foto"),
    })).filter((foto: { url: string }) => Boolean(foto.url)),
    membrosFamilia: (familia.membros ?? []).map((membro: any) => ({
      nome: formatarValor(membro.nomeCompleto),
      parentesco: formatarValor(membro.parentesco),
      nascimento: formatarValor(membro.dataNascimento),
      documento: formatarValor(membro.cpf),
      sexo: formatarValor(membro.sexo),
      escolaridade: formatarValor(membro.escolaridade),
      renda: formatarValor(membro.renda),
      statusVida: formatarValor(membro.statusVida),
      mobilidade: formatarValor(membro.vulnerabilidade?.tipoMobilidade),
      deficiencia: formatarValor(membro.vulnerabilidade?.tipoDeficiencia),
      statusCadastro: familia.moradia?.status === "inativo" ? "Desativado" : "Ativo",
    })),
    animais: (familia.animais ?? []).map((animal: any) => ({
      descricao: `${formatarValor(animal.especie, "Animal")} | Porte ${formatarValor(animal.porte)}`,
      observacoes: formatarValor(animal.observacoes),
      fotos: fotosAnimal(animal),
    })),
  };
}

export default function DetalhesCadastro({ cadastroId, onVoltar, onEditar, onHistorico, onArquivado }: DetalhesCadastroProps) {
  const [cadastro, setCadastro] = useState<Cadastro | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [processandoAcao, setProcessandoAcao] = useState("");
  const [feedbackAcao, setFeedbackAcao] = useState<{ tipo: "info" | "sucesso" | "erro"; texto: string } | null>(null);
  const [indiceFotoResidencia, setIndiceFotoResidencia] = useState(0);
  const [indicesFotosAnimais, setIndicesFotosAnimais] = useState<Record<number, number>>({});

  useEffect(() => {
    async function carregarDetalhes() {
      if (!cadastroId) {
        setErro("Nenhum cadastro selecionado.");
        setCarregando(false);
        return;
      }

      try {
        setCarregando(true);
        setErro("");
        setFeedbackAcao({ tipo: "info", texto: "Carregando detalhes do cadastro..." });
        const resposta = await api.get(`/familias/${cadastroId}`);
        setCadastro(mapearFamiliaParaCadastro(resposta.data.familia));
        setIndiceFotoResidencia(0);
        setIndicesFotosAnimais({});
        setFeedbackAcao(null);
      } catch (error) {
        console.error("Erro ao carregar detalhe do cadastro:", error);
        setFeedbackAcao({ tipo: "erro", texto: "Não foi possível carregar o detalhe do cadastro." });
        setErro("Não foi possível carregar o detalhe do cadastro.");
      } finally {
        setCarregando(false);
      }
    }

    carregarDetalhes();
  }, [cadastroId]);

  function editarCadastro() {
    if (!cadastroId) return;
    onEditar?.(cadastroId);
  }

  async function arquivarCadastro() {
    if (!cadastroId || processandoAcao) return;
    const confirmou = window.confirm("Arquivar este cadastro? Ele ficará inativo para edição.");
    if (!confirmou) return;

    try {
      setProcessandoAcao("arquivar");
      setFeedbackAcao({ tipo: "info", texto: "Arquivando cadastro. Aguarde..." });
      await api.put(`/familias/${cadastroId}/inativar`, {
        motivoAlteracao: "Cadastro arquivado pelo gestor",
      });
      setFeedbackAcao({ tipo: "sucesso", texto: "Cadastro arquivado com sucesso." });
      window.setTimeout(() => onArquivado?.(), 900);
    } catch (error: any) {
      console.error("Erro ao arquivar cadastro:", error);
      setFeedbackAcao({ tipo: "erro", texto: error?.response?.data?.erro || "Não foi possível arquivar o cadastro." });
    } finally {
      setProcessandoAcao("");
    }
  }

  async function exportarCadastro() {
    if (processandoAcao) return;

    try {
      setProcessandoAcao("exportar");
      setFeedbackAcao({ tipo: "info", texto: "Gerando relatório. Aguarde..." });
      await baixarRelatorioCsv(`relatorio-familia-${cadastroId}.csv`, { idMoradia: cadastroId, incluirInativos: "true" });
      setFeedbackAcao({ tipo: "sucesso", texto: "Relatório exportado com sucesso." });
    } catch (error) {
      console.error("Erro ao exportar relatório:", error);
      setFeedbackAcao({ tipo: "erro", texto: "Não foi possível exportar o relatório." });
    } finally {
      setProcessandoAcao("");
    }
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

        {feedbackAcao ? (
          <p className={`detalhes-feedback ${feedbackAcao.tipo}`} role="status">
            {feedbackAcao.texto}
          </p>
        ) : null}

        {carregando ? <p>Carregando dados do banco...</p> : null}
        {erro ? <p>{erro}</p> : null}
        {!cadastro && !carregando && !erro ? <p>Nenhum cadastro encontrado.</p> : null}

        {cadastro ? <section className="cadastro-card">
          <div className="main-grid">
            <div className="dados-grid">
              <InfoField label="Nome completo" value={cadastro.nomeCompleto} large />
              <InfoField label="Nome social / Apelido" value={cadastro.nomeSocial} large />
              <InfoField label="CPF" value={cadastro.cpf} />
              <InfoField label="Data de nascimento" value={cadastro.dataNascimento} />
              <InfoField label="Telefone" value={cadastro.telefone} />
              <InfoField label="Composição familiar" value={cadastro.composicaoFamiliar} />
              <InfoField label="Endereço" value={cadastro.endereco} large />
              <InfoField label="Coordenadas" value={cadastro.coordenadas} />
              <InfoField label="Ponto de referência" value={cadastro.pontoReferencia} />
              <InfoField label="E-mail" value={cadastro.email} />
              <InfoField label="Grau de risco da casa" value={cadastro.grauRisco} />
              <InfoField label="Sinais de risco" value={cadastro.historicoOcorrencias} large />
              <InfoField label="Possui veículo?" value={cadastro.possuiVeiculo} />
            </div>

            <aside className="prioridades-box">
              <h2>Prioridades</h2>

              <div className="prioridades-lista">
                {cadastro.prioridades.map((prioridade) => (
                  <div key={prioridade.nome} className={`prioridade-card ${prioridade.tipo}`}>
                    {prioridade.nome}
                  </div>
                ))}
              </div>

              <div className="fotos-box">
                <p>Fotos</p>
                <GaleriaFotos
                  fotos={cadastro.fotos}
                  indice={Math.min(indiceFotoResidencia, Math.max(cadastro.fotos.length - 1, 0))}
                  onAnterior={() => setIndiceFotoResidencia((indice) => (indice - 1 + cadastro.fotos.length) % cadastro.fotos.length)}
                  onProxima={() => setIndiceFotoResidencia((indice) => (indice + 1) % cadastro.fotos.length)}
                  className="foto-placeholder"
                  vazio="Imagem"
                  alt="Foto do cadastro"
                />
              </div>
            </aside>
          </div>

          <section className="dados-complementares">
            <InfoField label="Nome da mãe" value={cadastro.nomeMae} large />
            <InfoField label="Nome do pai" value={cadastro.nomePai} large />

            <InfoField label="Sexo" value={cadastro.sexo} />
            <InfoField label="Renda" value={cadastro.renda} />
            <InfoField label="Escolaridade" value={cadastro.escolaridade} />

            <InfoField label="NIS" value={cadastro.nis} />
            <InfoField label="Status de vida" value={cadastro.statusVida} />
            <InfoField label="Estado civil" value={cadastro.estadoCivil} />
            <InfoField label="Raça" value={cadastro.raca} />

            <InfoField label="Mobilidade" value={cadastro.mobilidade} />
            <InfoField label="Deficiência" value={cadastro.deficiencia} />
            <InfoField label="Gestante" value={cadastro.gestante} />
            <InfoField label="Tempo de gestação" value={cadastro.tempoGestacao} />
            <InfoField label="Lactante" value={cadastro.lactante} />
            <InfoField label="Tempo de lactante" value={cadastro.tempoLactante} />
            <InfoField label="Observacoes da saude" value={cadastro.observacoesSaude} large />
            <InfoField label="Observacoes da avaliacao de risco" value={cadastro.observacoes} large />
          </section>

          <section className="familia-section">
            <h2>Composição familiar</h2>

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
                  <strong>{membro.escolaridade}</strong>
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

            {cadastro.animais.map((animal, index) => (
              <article className="animal-card" key={`${animal.descricao}-${index}`} tabIndex={0}>
                <strong>{animal.descricao}</strong>
                <span>{animal.observacoes}</span>
                <GaleriaFotos
                  fotos={animal.fotos}
                  indice={Math.min(indicesFotosAnimais[index] ?? 0, Math.max(animal.fotos.length - 1, 0))}
                  onAnterior={() => setIndicesFotosAnimais((indices) => ({
                    ...indices,
                    [index]: ((indices[index] ?? 0) - 1 + animal.fotos.length) % animal.fotos.length,
                  }))}
                  onProxima={() => setIndicesFotosAnimais((indices) => ({
                    ...indices,
                    [index]: ((indices[index] ?? 0) + 1) % animal.fotos.length,
                  }))}
                  className="animal-placeholder"
                  vazio="Foto do animal"
                  alt={`Foto do animal: ${animal.descricao}`}
                />
              </article>
            ))}
          </section>
        </section> : null}
      </main>

      <footer className="footer-actions">
        <button type="button" onClick={exportarCadastro} disabled={Boolean(processandoAcao)}>
          {processandoAcao === "exportar" ? "Exportando..." : "Exportar relatório"}
        </button>

        <button type="button" onClick={editarCadastro} disabled={Boolean(processandoAcao) || !cadastroId}>
          Editar
        </button>

        <button type="button" onClick={onHistorico} disabled={Boolean(processandoAcao) || !cadastroId}>
          {"Hist\u00f3rico"}
        </button>

        <button type="button" onClick={arquivarCadastro} disabled={Boolean(processandoAcao) || !cadastroId}>
          {processandoAcao === "arquivar" ? "Arquivando..." : "Arquivar"}
        </button>
      </footer>
    </div>
  );
}
