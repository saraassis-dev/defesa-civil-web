import { useEffect, useState } from "react";
import logoSecundaria from "../../../../assets/logosecundaria.svg";
import { dataNascimentoParaISO, formatarDataBrasileira, formatarMoedaReal } from "../../helpers/mascaras.helper";
import { baixarRelatorioCsv } from "../../helpers/relatorio.helper";
import api from "../../services/api";
import "../../styles/detalhesCadastro.css";

type Prioridade = {
  titulo: string;
  nome: string;
  idade: string;
  vulnerabilidades: string[];
  detalhe: string;
  tipo: "maxima" | "alta" | "media" | "baixa";
};

type MembroFamilia = {
  nome: string;
  nomeSocial: string;
  apelido: string;
  parentesco: string;
  nascimento: string;
  idade: string;
  documento: string;
  sexo: string;
  escolaridade: string;
  renda: string;
  statusVida: string;
  mobilidade: string;
  deficiencia: string;
  gestante: string;
  tempoGestacao: string;
  lactante: string;
  tempoLactante: string;
  necessitaMedicacao: string;
  medicacao: string;
  observacoesSaude: string;
  grauRisco: string;
  vulnerabilidades: string[];
  statusCadastro: string;
};

type Cadastro = {
  nomeCompleto: string;
  nomeSocial: string;
  apelido: string;
  cpf: string;
  dataNascimento: string;
  telefone: string;
  telefoneEmergencia: string;
  composicaoFamiliar: string;
  logradouro: string;
  numero: string;
  bairro: string;
  complemento: string;
  cidade: string;
  estado: string;
  pais: string;
  cep: string;
  localizacaoResumo: string;
  coordenadas: string;
  precisaoGps: string;
  origemGps: string;
  pontoReferencia: string;
  email: string;
  possuiVeiculo: string;
  condicaoOcupacao: string;
  tempoResidencia: string;
  tipoConstrucao: string;
  numeroPavimentos: string;
  usoImovel: string;
  grauRisco: string;
  areaRisco: string;
  sinaisRisco: string;
  historicoOcorrencias: string;
  destinoEvacuacao: string;
  meioRecebimentoAlerta: string;
  statusMoradia: string;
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
  observacoesSaude: string;
  necessitaMedicacao: string;
  medicacao: string;
  prioridades: Prioridade[];
  prioridadeGeral: Prioridade;
  riscoMoradia: Prioridade;
  fotos: Array<{ url: string; tipo: string; descricao?: string }>;
  membrosFamilia: MembroFamilia[];
  animais: Array<{ especie: string; porte: string; quantidade: string; observacoes: string; fotos: Array<{ url: string }> }>;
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

const VALORES_MEMBRO_VAZIOS = new Set([
  "",
  "nao",
  "nao informado",
  "nao informada",
  "nenhuma",
  "nenhuma vulnerabilidade especifica informada",
  "nao se aplica",
  "sem restricao",
  "baixa",
]);

// Evita mostrar, no detalhe expandido, campos que não acrescentam informação real.
function valorMembroPreenchido(value: unknown) {
  const texto = String(value ?? "").trim();
  if (!texto) return false;

  const normalizado = texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  return !VALORES_MEMBRO_VAZIOS.has(normalizado);
}

function GrupoCamposMembro({
  titulo,
  campos,
}: {
  titulo: string;
  campos: Array<{ label: string; value: string }>;
}) {
  // Cada grupo só aparece quando existe pelo menos um campo preenchido.
  const camposVisiveis = campos.filter((campo) => valorMembroPreenchido(campo.value));
  if (!camposVisiveis.length) return null;

  return (
    <div className="familia-detalhe-grupo">
      <strong>{titulo}</strong>
      {camposVisiveis.map((campo) => (
        <span key={`${titulo}-${campo.label}`}>{campo.label}: {campo.value}</span>
      ))}
    </div>
  );
}

function GaleriaFotos({
  fotos,
  indice,
  onAnterior,
  onProxima,
  onAbrirFoto,
  className,
  vazio,
  alt,
}: {
  fotos: Array<{ url: string; tipo?: string; descricao?: string }>;
  indice: number;
  onAnterior: () => void;
  onProxima: () => void;
  onAbrirFoto?: (url: string) => void;
  className: string;
  vazio: string;
  alt: string;
}) {
  const indiceSeguro = fotos.length ? Math.min(Math.max(indice, 0), fotos.length - 1) : 0;
  const fotoAtual = fotos[indiceSeguro];

  // A mesma galeria atende fotos da residência e fotos dos animais, mantendo navegação consistente.
  return (
    <div className="detalhes-galeria">
      {fotoAtual ? (
        <button
          className="detalhes-foto-botao atual"
          type="button"
          onClick={() => onAbrirFoto?.(fotoAtual.url)}
          aria-label={`Abrir foto ${indiceSeguro + 1} em tela cheia`}
        >
          <img className={className} src={fotoAtual.url} alt={`${alt} ${indiceSeguro + 1}`} />
        </button>
      ) : (
        <div className={className}>{vazio}</div>
      )}

      {fotos.length > 1 ? (
        <div className="detalhes-galeria-controles">
          <button type="button" onClick={onAnterior} aria-label="Foto anterior">‹</button>
          <span>{indiceSeguro + 1} / {fotos.length}</span>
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
  onDesarquivado?: () => void;
};

function formatarValor(value: unknown, fallback = "Não informado") {
  return value === null || value === undefined || value === "" ? fallback : String(value);
}

function formatarEndereco(familia: any) {
  // Monta o endereço exibido a partir do agregado real vindo do banco.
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

function montarLocalizacaoResumo(familia: any) {
  const endereco = familia.endereco ?? {};
  const localizacaoPorEndereco = [
    endereco.rua,
    endereco.numero ? `nº ${endereco.numero}` : "",
    endereco.bairro,
    endereco.cidade,
    endereco.estado,
  ].filter((valor) => valor !== null && valor !== undefined && String(valor).trim()).join(" - ");

  if (localizacaoPorEndereco) return localizacaoPorEndereco;

  const coordenadas = formatarCoordenadas(familia);
  return coordenadas === "Não informado" ? "Localização não informada" : `Coordenadas: ${coordenadas}`;
}

function CartaoPrioridade({ prioridade }: { prioridade: Prioridade }) {
  return (
    <article className={`prioridade-card ${prioridade.tipo}`}>
      <strong>{prioridade.titulo}</strong>
      <div className="prioridade-pessoa-linha">
        <span>{prioridade.nome}</span>
        <span>{prioridade.idade}</span>
      </div>
      <ul>
        {prioridade.vulnerabilidades.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <p>{prioridade.detalhe}</p>
    </article>
  );
}

function CartaoRiscoMoradia({ cadastro }: { cadastro: Cadastro }) {
  return (
    <article className={`risco-resumo-card ${cadastro.riscoMoradia.tipo}`}>
      <strong>Risco da moradia</strong>
      <div className="risco-resumo-destaque">{cadastro.grauRisco}</div>
      <dl>
        <div>
          <dt>Localização</dt>
          <dd>{cadastro.localizacaoResumo}</dd>
        </div>
        <div>
          <dt>Área/setor</dt>
          <dd>{cadastro.areaRisco}</dd>
        </div>
        <div>
          <dt>Risco identificado</dt>
          <dd>{cadastro.sinaisRisco}</dd>
        </div>
      </dl>
    </article>
  );
}

function CartaoVulnerabilidadePessoas({ pessoas }: { pessoas: Prioridade[] }) {
  const lista = pessoas.length ? pessoas : [{
    titulo: "Baixa · Pessoas da família",
    nome: "Família",
    idade: "Idade não informada",
    vulnerabilidades: ["Nenhuma vulnerabilidade específica informada"],
    detalhe: "Sem observações adicionais",
    tipo: "baixa" as const,
  }];

  return (
    <article className="risco-resumo-card pessoas">
      <strong>Vulnerabilidade das pessoas</strong>
      <div className="risco-pessoas-lista">
        {lista.map((pessoa, indice) => (
          <div className={`risco-pessoa-item ${pessoa.tipo}`} key={`${pessoa.nome}-${indice}`}>
            <div className="risco-pessoa-cabecalho">
              <span>{pessoa.nome}</span>
              <span>{pessoa.idade}</span>
            </div>
            <span className="risco-grau">Grau de risco: {formatarPrioridade(pessoa.tipo)}</span>
            <p>{pessoa.vulnerabilidades.join(", ")}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

function formatarEnum(value: unknown) {
  if (value === null || value === undefined || String(value).trim() === "") return "Não informado";

  const rotulos: Record<string, string> = {
    proprio: "Próprio",
    alugado: "Alugado",
    cedido: "Cedido",
    irregular: "Irregular",
    invasao: "Invasão",
    alvenaria: "Alvenaria",
    madeira: "Madeira",
    misto: "Misto",
    metalica: "Metálica",
    residencial: "Residencial",
    comercial: "Comercial",
    ativo: "Ativo",
    inativo: "Inativo",
    masculino: "Masculino",
    feminino: "Feminino",
    nao_informado: "Não informado",
    uniao_estavel: "União estável",
    mobilidade_reduzida: "Mobilidade reduzida",
    reduzida: "Mobilidade reduzida",
    normal: "Sem restrição",
    acamado: "Acamado",
    nenhuma: "Nenhuma",
    cao: "Cachorro",
    medio: "Médio",
    nao_aplicavel: "Não se aplica",
  };
  const chave = String(value).trim().toLowerCase();
  if (rotulos[chave]) return rotulos[chave];
  return chave.replace(/_/g, " ").replace(/(^|\s)\S/g, (letra) => letra.toUpperCase());
}

function formatarOutro(rotulo: string, detalhe: unknown) {
  const texto = String(detalhe ?? "").trim();
  return texto ? `${rotulo}: ${texto}` : rotulo;
}

function calcularIdade(dataNascimento: unknown) {
  if (!dataNascimento) return "Não informada";
  const iso = dataNascimentoParaISO(dataNascimento);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "Não informada";
  const [ano, mes, dia] = iso.split("-").map(Number);
  const hoje = new Date();
  let idade = hoje.getFullYear() - ano;
  const aniversarioAindaNaoOcorreu = hoje.getMonth() + 1 < mes
    || (hoje.getMonth() + 1 === mes && hoje.getDate() < dia);
  if (aniversarioAindaNaoOcorreu) idade -= 1;
  return `${Math.max(idade, 0)} anos`;
}

function listarVulnerabilidades(pessoa: any) {
  // A tela do gestor resume vulnerabilidades em termos úteis para decisão operacional.
  const vulnerabilidade = pessoa?.vulnerabilidade ?? {};
  const itens: string[] = [];
  const idade = Number.parseInt(calcularIdade(pessoa?.dataNascimento), 10);
  const mobilidade = String(vulnerabilidade.tipoMobilidade ?? "normal");
  const deficiencia = String(vulnerabilidade.tipoDeficiencia ?? "nenhuma");

  if (Number.isFinite(idade) && idade <= 17) itens.push(idade <= 5 ? "Criança de primeira infância" : "Criança/adolescente");
  if (Number.isFinite(idade) && idade >= 60) itens.push("Pessoa idosa");
  if (mobilidade !== "normal" && mobilidade !== "sem_restricao") itens.push(formatarEnum(mobilidade));
  if (deficiencia && deficiencia !== "nenhuma") itens.push(`PCD: ${formatarEnum(deficiencia)}`);
  if (vulnerabilidade.gestante) itens.push(`Gestante${vulnerabilidade.periodoGestacional ? ` (${vulnerabilidade.periodoGestacional})` : ""}`);
  if (vulnerabilidade.lactante) itens.push(`Lactante${vulnerabilidade.periodoAmamentacao ? ` (${vulnerabilidade.periodoAmamentacao})` : ""}`);
  if (vulnerabilidade.necessitaMedicacao) itens.push(`Necessita medicação${vulnerabilidade.medicacao ? `: ${vulnerabilidade.medicacao}` : ""}`);
  if (vulnerabilidade.observacao) itens.push(String(vulnerabilidade.observacao));
  return itens;
}

function nivelVulnerabilidade(pessoa: any): Prioridade["tipo"] {
  const vulnerabilidade = pessoa?.vulnerabilidade ?? {};
  const idade = Number.parseInt(calcularIdade(pessoa?.dataNascimento), 10);
  if (vulnerabilidade.tipoMobilidade === "acamado") return "maxima";
  if (vulnerabilidade.tipoMobilidade === "reduzida" || vulnerabilidade.tipoMobilidade === "mobilidade_reduzida") return "alta";
  if ((vulnerabilidade.tipoDeficiencia && vulnerabilidade.tipoDeficiencia !== "nenhuma") || vulnerabilidade.gestante) return "alta";
  if ((Number.isFinite(idade) && (idade <= 17 || idade >= 60)) || vulnerabilidade.lactante || vulnerabilidade.necessitaMedicacao) return "media";
  return "baixa";
}

function criarPrioridadePessoa(pessoa: any, identificacao: string): Prioridade {
  const vulnerabilidades = listarVulnerabilidades(pessoa);
  const tipo = nivelVulnerabilidade(pessoa);
  return {
    titulo: `${formatarPrioridade(tipo)} · ${identificacao}`,
    nome: formatarValor(pessoa?.nomeCompleto),
    idade: calcularIdade(pessoa?.dataNascimento),
    vulnerabilidades: vulnerabilidades.length ? vulnerabilidades : ["Nenhuma vulnerabilidade específica informada"],
    detalhe: formatarValor(pessoa?.vulnerabilidade?.observacao, "Sem observações adicionais"),
    tipo,
  };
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

  return labels[grau] ?? "Não informado";
}

function primeiraFotoAnimal(animal: any) {
  // Aceita fotos vindas tanto do cadastro offline quanto do formato salvo no banco.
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
  // Transforma a resposta da API em um modelo pronto para renderização da tela de detalhes.
  const responsavel = familia.responsavel ?? {};
  const vulnerabilidade = responsavel.vulnerabilidade ?? {};
  const prioridade = familia.prioridadeEvacuacao ?? "baixa";
  const fotos = Array.isArray(familia.fotos) ? familia.fotos : [];
  const endereco = familia.endereco ?? {};
  const moradia = familia.moradia ?? {};
  const construcao = familia.construcao ?? {};
  const avaliacaoRisco = familia.avaliacaoRisco ?? familia.avaliacao_risco ?? {};
  const grauRiscoOriginal = construcao.grauRisco ?? construcao.grau_risco ?? moradia.grauRisco ?? "R1";
  const pessoas = [responsavel, ...(familia.membros ?? [])];
  const prioridades = pessoas.map((pessoa: any, indice: number) =>
    criarPrioridadePessoa(pessoa, indice === 0 ? "Responsável familiar" : "Membro da família")
  );

  return {
    nomeCompleto: formatarValor(responsavel.nomeCompleto),
    nomeSocial: formatarValor(responsavel.nomeSocial ?? responsavel.nome_social),
    apelido: formatarValor(responsavel.apelido),
    cpf: formatarValor(responsavel.cpf),
    dataNascimento: formatarDataBrasileira(responsavel.dataNascimento),
    telefone: formatarValor(responsavel.telefone),
    telefoneEmergencia: formatarValor(responsavel.telefoneEmergencia),
    composicaoFamiliar: `${familia.totalMoradores ?? familia.moradores?.length ?? pessoas.length} pessoas`,
    logradouro: formatarValor(endereco.rua),
    numero: formatarValor(endereco.numero),
    bairro: formatarValor(endereco.bairro),
    complemento: formatarValor(endereco.complemento),
    cidade: formatarValor(endereco.cidade),
    estado: formatarValor(endereco.estado),
    pais: formatarValor(endereco.pais),
    cep: formatarValor(endereco.cep),
    localizacaoResumo: montarLocalizacaoResumo(familia),
    coordenadas: formatarCoordenadas(familia),
    precisaoGps: endereco.coordenadas?.accuracy === null || endereco.coordenadas?.accuracy === undefined
      ? "Não informada"
      : `${Math.round(Number(endereco.coordenadas.accuracy))} m`,
    origemGps: formatarEnum(endereco.coordenadas?.origem),
    pontoReferencia: formatarValor(endereco.referencia),
    email: formatarValor(responsavel.email),
    possuiVeiculo: moradia.possuiVeiculo === null || moradia.possuiVeiculo === undefined ? "Não informado" : moradia.possuiVeiculo ? "Sim" : "Não",
    condicaoOcupacao: formatarEnum(construcao.condicaoOcupacao),
    tempoResidencia: formatarValor(construcao.tempoResidencia),
    tipoConstrucao: construcao.tipoConstrucao === "outro"
      ? formatarOutro("Outro", construcao.tipoConstrucaoOutro ?? construcao.tipo_construcao_outro)
      : formatarEnum(construcao.tipoConstrucao),
    numeroPavimentos: formatarValor(construcao.numeroPavimentos),
    usoImovel: formatarEnum(construcao.usoImovel),
    grauRisco: formatarGrauRisco(grauRiscoOriginal),
    areaRisco: formatarValor(avaliacaoRisco.areaRisco),
    sinaisRisco: formatarValor(avaliacaoRisco.sinaisRisco),
    historicoOcorrencias: formatarValor(avaliacaoRisco.historicoOcorrencias),
    destinoEvacuacao: formatarValor(moradia.destinoEvacuacao),
    meioRecebimentoAlerta: formatarValor(moradia.meioRecebimentoAlerta),
    statusMoradia: formatarEnum(moradia.status),
    nomeMae: formatarValor(responsavel.nomeMae),
    nomePai: formatarValor(responsavel.nomePai),
    sexo: formatarEnum(responsavel.sexo),
    renda: formatarMoedaReal(responsavel.renda) || "Não informado",
    escolaridade: formatarEnum(responsavel.escolaridade),
    nis: formatarValor(responsavel.nis),
    statusVida: formatarEnum(responsavel.statusVida),
    estadoCivil: formatarEnum(responsavel.estadoCivil),
    raca: formatarEnum(responsavel.corRaca),
    mobilidade: formatarEnum(vulnerabilidade.tipoMobilidade),
    deficiencia: formatarEnum(vulnerabilidade.tipoDeficiencia),
    gestante: vulnerabilidade.gestante ? "Sim" : "Não",
    tempoGestacao: formatarValor(vulnerabilidade.periodoGestacional),
    lactante: vulnerabilidade.lactante ? "Sim" : "Não",
    tempoLactante: formatarValor(vulnerabilidade.periodoAmamentacao),
    necessitaMedicacao: vulnerabilidade.necessitaMedicacao ? "Sim" : "Não",
    medicacao: formatarValor(vulnerabilidade.medicacao),
    observacoes: formatarValor(avaliacaoRisco.observacoes),
    observacoesSaude: juntarObservacoes(vulnerabilidade.observacao, vulnerabilidade.observacoes, vulnerabilidade.doencasCronicas),
    prioridades,
    prioridadeGeral: {
      titulo: `${formatarPrioridade(prioridade)} · Prioridade geral da família`,
      nome: `${familia.totalMoradores ?? familia.moradores?.length ?? pessoas.length} morador(es)`,
      idade: `Pontuação: ${formatarValor(familia.pontuacaoPrioridade, "não informada")}`,
      vulnerabilidades: prioridades.flatMap((item) => item.vulnerabilidades).filter((item, indice, lista) => lista.indexOf(item) === indice),
      detalhe: "Classificação conjunta das vulnerabilidades das pessoas e do risco da moradia.",
      tipo: tipoPrioridade(prioridade),
    },
    riscoMoradia: {
      titulo: `${formatarGrauRisco(grauRiscoOriginal)} · Risco da moradia`,
      nome: `Construção: ${formatarEnum(construcao.tipoConstrucao)}`,
      idade: `Área/setor: ${formatarValor(avaliacaoRisco.areaRisco)}`,
      vulnerabilidades: [
        `Grau técnico: ${String(grauRiscoOriginal).toUpperCase()}`,
        `Sinais observados: ${formatarValor(avaliacaoRisco.sinaisRisco)}`,
        `Histórico: ${formatarValor(avaliacaoRisco.historicoOcorrencias)}`,
      ],
      detalhe: formatarValor(avaliacaoRisco.observacoes, "Sem observações adicionais sobre o risco"),
      tipo: tipoPrioridade(String(grauRiscoOriginal).toUpperCase() === "R4" ? "maxima" : String(grauRiscoOriginal).toUpperCase() === "R3" ? "alta" : "baixa"),
    },
    fotos: fotos.map((foto: any) => ({
      url: foto.url ?? foto.fotoUrl ?? foto.base64,
      tipo: formatarEnum(foto.tipo ?? foto.descricao ?? foto.legenda),
      descricao: foto.descricao ?? foto.legenda,
    })).filter((foto: { url: string }) => Boolean(foto.url)),
    membrosFamilia: (familia.membros ?? []).map((membro: any) => ({
      nome: formatarValor(membro.nomeCompleto),
      nomeSocial: formatarValor(membro.nomeSocial),
      apelido: formatarValor(membro.apelido),
      parentesco: membro.parentesco === "outro_parente"
        ? formatarOutro("Outro parente", membro.parentescoOutro ?? membro.parentesco_outro)
        : formatarEnum(membro.parentesco),
      nascimento: formatarDataBrasileira(membro.dataNascimento),
      idade: calcularIdade(membro.dataNascimento),
      documento: formatarValor(membro.cpf),
      sexo: formatarEnum(membro.sexo),
      escolaridade: formatarEnum(membro.escolaridade),
      renda: formatarMoedaReal(membro.renda) || "Não informado",
      statusVida: formatarEnum(membro.statusVida),
      mobilidade: formatarEnum(membro.vulnerabilidade?.tipoMobilidade),
      deficiencia: formatarEnum(membro.vulnerabilidade?.tipoDeficiencia),
      gestante: membro.vulnerabilidade?.gestante ? "Sim" : "Não",
      tempoGestacao: formatarValor(membro.vulnerabilidade?.periodoGestacional),
      lactante: membro.vulnerabilidade?.lactante ? "Sim" : "Não",
      tempoLactante: formatarValor(membro.vulnerabilidade?.periodoAmamentacao),
      necessitaMedicacao: membro.vulnerabilidade?.necessitaMedicacao ? "Sim" : "Não",
      medicacao: formatarValor(membro.vulnerabilidade?.medicacao),
      observacoesSaude: juntarObservacoes(membro.vulnerabilidade?.observacao, membro.vulnerabilidade?.observacoes, membro.vulnerabilidade?.doencasCronicas),
      grauRisco: formatarPrioridade(nivelVulnerabilidade(membro)),
      vulnerabilidades: listarVulnerabilidades(membro),
      statusCadastro: moradia.status === "inativo" ? "Desativado" : "Ativo",
    })),
    animais: (familia.animais ?? []).map((animal: any) => ({
      especie: formatarEnum(animal.especie),
      porte: formatarEnum(animal.porte),
      quantidade: formatarValor(animal.quantidade, "1"),
      observacoes: formatarValor(animal.observacoes),
      fotos: fotosAnimal(animal),
    })),
  };
}

export default function DetalhesCadastro({ cadastroId, onVoltar, onEditar, onHistorico, onArquivado, onDesarquivado }: DetalhesCadastroProps) {
  const [cadastro, setCadastro] = useState<Cadastro | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [processandoAcao, setProcessandoAcao] = useState("");
  const [feedbackAcao, setFeedbackAcao] = useState<{ tipo: "info" | "sucesso" | "erro"; texto: string } | null>(null);
  const [indiceFotoResidencia, setIndiceFotoResidencia] = useState(0);
  const [indicesFotosAnimais, setIndicesFotosAnimais] = useState<Record<number, number>>({});
  const [fotoAberta, setFotoAberta] = useState<string | null>(null);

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

  async function desarquivarCadastro() {
    if (!cadastroId || processandoAcao) return;
    const confirmou = window.confirm("Desarquivar este cadastro? Ele voltará para a lista principal.");
    if (!confirmou) return;

    try {
      setProcessandoAcao("desarquivar");
      setFeedbackAcao({ tipo: "info", texto: "Desarquivando cadastro. Aguarde..." });
      await api.put(`/familias/${cadastroId}/desarquivar`, {
        motivoAlteracao: "Cadastro desarquivado pelo gestor",
      });
      setFeedbackAcao({ tipo: "sucesso", texto: "Cadastro desarquivado com sucesso." });
      window.setTimeout(() => onDesarquivado?.(), 900);
    } catch (error: any) {
      console.error("Erro ao desarquivar cadastro:", error);
      setFeedbackAcao({ tipo: "erro", texto: error?.response?.data?.erro || "Não foi possível desarquivar o cadastro." });
    } finally {
      setProcessandoAcao("");
    }
  }

  async function exportarCadastro() {
    if (processandoAcao) return;
    // A confirmação evita gerar arquivo por clique acidental.
    const confirmou = window.confirm("Tem certeza que deseja exportar o relatório individual deste cadastro com chefe da família, membros, vulnerabilidades e prioridades de evacuação?");
    if (!confirmou) return;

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
        <button className="detalhes-voltar" type="button" onClick={onVoltar}>
          Voltar
        </button>

        <div className="visao-agente-logo-container">
          <img className="visao-agente-logo-nova" src={logoSecundaria} alt="GeoRisco" />
        </div>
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
          <section className="detalhes-bloco prioridades-box prioridades-topo">
            <h2>Prioridades e vulnerabilidades</h2>
            <div className="riscos-resumo-grid">
              <CartaoRiscoMoradia cadastro={cadastro} />
              <CartaoVulnerabilidadePessoas pessoas={cadastro.prioridades} />
            </div>
          </section>

          <section className="detalhes-bloco">
            <h2>Responsável familiar</h2>
            <div className="dados-grid detalhes-grid-quatro">
              <InfoField label="Nome completo" value={cadastro.nomeCompleto} large />
              <InfoField label="Nome social" value={cadastro.nomeSocial} />
              <InfoField label="Apelido" value={cadastro.apelido} />
              <InfoField label="CPF" value={cadastro.cpf} />
              <InfoField label="Data de nascimento" value={cadastro.dataNascimento} />
              <InfoField label="Gênero" value={cadastro.sexo} />
              <InfoField label="Estado civil" value={cadastro.estadoCivil} />
              <InfoField label="Telefone / Contato" value={cadastro.telefone} />
              <InfoField label="Telefone de emergência" value={cadastro.telefoneEmergencia} />
              <InfoField label="E-mail" value={cadastro.email} />
              <InfoField label="NIS" value={cadastro.nis} />
              <InfoField label="Escolaridade" value={cadastro.escolaridade} />
              <InfoField label="Renda bruta mensal" value={cadastro.renda} />
              <InfoField label="Raça" value={cadastro.raca} />
              <InfoField label="Status de vida" value={cadastro.statusVida} />
              <InfoField label="Nome da mãe" value={cadastro.nomeMae} large />
              <InfoField label="Nome do pai" value={cadastro.nomePai} large />
            </div>
          </section>

          <section className="detalhes-bloco familia-section">
            <h2>Composição familiar</h2>

            {cadastro.membrosFamilia.length === 0 ? (
              <p className="detalhes-estado-vazio">Nenhum membro adicional cadastrado.</p>
            ) : null}

            {cadastro.membrosFamilia.map((membro) => (
              <article className="familia-card" key={membro.nome}>
                <div className="familia-card-header">
                  <div>
                    <strong>{membro.nome}</strong>
                    {valorMembroPreenchido(membro.parentesco) ? <span>{membro.parentesco}</span> : null}
                    {valorMembroPreenchido(membro.nascimento) ? (
                      <span>Nascimento: {membro.nascimento} ({membro.idade})</span>
                    ) : null}
                  </div>
                </div>

                <details className="familia-card-detalhes">
                  <summary>
                    <span className="familia-card-ver-mais">Ver mais</span>
                    <span className="familia-card-ver-menos">Ver menos</span>
                  </summary>

                  <div className="familia-card-conteudo">
                    <GrupoCamposMembro
                      titulo="Identificação"
                      campos={[
                        { label: "Nome social", value: membro.nomeSocial },
                        { label: "Apelido", value: membro.apelido },
                        { label: "CPF", value: membro.documento },
                        { label: "Gênero", value: membro.sexo },
                      ]}
                    />

                    <GrupoCamposMembro
                      titulo="Dados sociais"
                      campos={[
                        { label: "Escolaridade", value: membro.escolaridade },
                        { label: "Renda", value: membro.renda },
                        { label: "Status de vida", value: membro.statusVida },
                      ]}
                    />

                    <GrupoCamposMembro
                      titulo="Saúde e vulnerabilidades"
                      campos={[
                        { label: "Grau de risco", value: membro.grauRisco },
                        { label: "Mobilidade", value: membro.mobilidade },
                        { label: "Deficiência", value: membro.deficiencia },
                        { label: "Gestante", value: membro.gestante },
                        { label: "Tempo de gestação", value: membro.tempoGestacao },
                        { label: "Lactante", value: membro.lactante },
                        { label: "Tempo de lactante", value: membro.tempoLactante },
                        { label: "Necessita medicação", value: membro.necessitaMedicacao },
                        { label: "Medicação", value: membro.medicacao },
                        { label: "Observações", value: membro.observacoesSaude },
                      ]}
                    />

                    {membro.vulnerabilidades.some(valorMembroPreenchido) ? (
                      <div className="familia-vulnerabilidades">
                        <strong>Vulnerabilidades identificadas</strong>
                        <ul>
                          {membro.vulnerabilidades.filter(valorMembroPreenchido).map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </details>
              </article>
            ))}
          </section>

          <section className="detalhes-bloco">
            <h2>Residência e localização</h2>
            <div className="dados-grid detalhes-grid-quatro">
              <InfoField label="Logradouro (Rua)" value={cadastro.logradouro} large />
              <InfoField label="Número" value={cadastro.numero} />
              <InfoField label="Complemento" value={cadastro.complemento} />
              <InfoField label="Bairro / Região" value={cadastro.bairro} />
              <InfoField label="Cidade" value={cadastro.cidade} />
              <InfoField label="Estado" value={cadastro.estado} />
              <InfoField label="País" value={cadastro.pais} />
              <InfoField label="CEP" value={cadastro.cep} />
              <InfoField label="Ponto de referência" value={cadastro.pontoReferencia} large />
              <InfoField label="Coordenadas" value={cadastro.coordenadas} large />
              <InfoField label="Precisão do GPS" value={cadastro.precisaoGps} />
              <InfoField label="Origem da localização" value={cadastro.origemGps} />
              <InfoField label="Condição de ocupação" value={cadastro.condicaoOcupacao} />
              <InfoField label="Tempo de residência" value={cadastro.tempoResidencia} />
              <InfoField label="Tipo de construção" value={cadastro.tipoConstrucao} />
              <InfoField label="Número de pavimentos" value={cadastro.numeroPavimentos} />
              <InfoField label="Uso do imóvel" value={cadastro.usoImovel} />
              <InfoField label="Possui veículo?" value={cadastro.possuiVeiculo} />
              <InfoField label="Status da moradia" value={cadastro.statusMoradia} />
              <InfoField label="Composição familiar" value={cadastro.composicaoFamiliar} />
              <InfoField label="Destino de evacuação" value={cadastro.destinoEvacuacao} large />
              <InfoField label="Meio de recebimento de alerta" value={cadastro.meioRecebimentoAlerta} large />
            </div>
          </section>

          <section className="detalhes-bloco">
            <h2>Avaliação de risco da moradia</h2>
            <div className="dados-grid detalhes-grid-quatro">
              <InfoField label="Grau de risco da casa" value={cadastro.grauRisco} />
              <InfoField label="Área / Setor de risco" value={cadastro.areaRisco} />
              <InfoField label="Sinais de risco observados" value={cadastro.sinaisRisco} large />
              <InfoField label="Histórico de ocorrências" value={cadastro.historicoOcorrencias} large />
              <InfoField label="Observações da avaliação de risco" value={cadastro.observacoes} large />
            </div>
          </section>

          <section className="detalhes-bloco">
            <h2>Saúde, deficiência e mobilidade do responsável</h2>
            <div className="dados-grid detalhes-grid-quatro">
              <InfoField label="Mobilidade" value={cadastro.mobilidade} />
              <InfoField label="Deficiência" value={cadastro.deficiencia} />
              <InfoField label="Gestante" value={cadastro.gestante} />
              <InfoField label="Tempo de gestação" value={cadastro.tempoGestacao} />
              <InfoField label="Lactante" value={cadastro.lactante} />
              <InfoField label="Tempo de lactante" value={cadastro.tempoLactante} />
              <InfoField label="Necessita medicação" value={cadastro.necessitaMedicacao} />
              <InfoField label="Medicação" value={cadastro.medicacao} />
              <InfoField label="Doenças crônicas / Observações" value={cadastro.observacoesSaude} large />
            </div>
          </section>

          <section className="detalhes-bloco fotos-box">
            <h2>Fotos da residência e entorno</h2>
            <GaleriaFotos
              fotos={cadastro.fotos}
              indice={Math.min(indiceFotoResidencia, Math.max(cadastro.fotos.length - 1, 0))}
              onAnterior={() => setIndiceFotoResidencia((indice) => (indice - 1 + cadastro.fotos.length) % cadastro.fotos.length)}
              onProxima={() => setIndiceFotoResidencia((indice) => (indice + 1) % cadastro.fotos.length)}
              onAbrirFoto={setFotoAberta}
              className="foto-placeholder"
              vazio="Nenhuma foto cadastrada"
              alt="Foto do cadastro"
            />
            {cadastro.fotos.length ? <p>Tipo: {cadastro.fotos[Math.min(indiceFotoResidencia, cadastro.fotos.length - 1)].tipo}</p> : null}
          </section>

          <section className="animais-section">
            <h2>Animais</h2>

            {cadastro.animais.length === 0 ? (
              <p className="detalhes-estado-vazio">Nenhum animal cadastrado.</p>
            ) : null}

            {cadastro.animais.map((animal, index) => (
              <article className="animal-card" key={`${animal.especie}-${index}`} tabIndex={0}>
                <strong>{animal.especie}</strong>
                <span>Porte: {animal.porte}</span>
                <span>Quantidade: {animal.quantidade}</span>
                <span>Observações: {animal.observacoes}</span>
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
                  onAbrirFoto={setFotoAberta}
                  className="animal-placeholder"
                  vazio="Foto do animal"
                  alt={`Foto do animal: ${animal.especie}`}
                />
              </article>
            ))}
          </section>
        </section> : null}
      </main>

      <footer className="footer-actions">
        <button type="button" onClick={exportarCadastro} disabled={Boolean(processandoAcao)}>
          {processandoAcao === "exportar" ? "Exportando..." : "Exportar relatório individual"}
        </button>

        <button type="button" onClick={editarCadastro} disabled={Boolean(processandoAcao) || !cadastroId || cadastro?.statusMoradia === "Inativo"}>
          Editar
        </button>

        <button type="button" onClick={onHistorico} disabled={Boolean(processandoAcao) || !cadastroId}>
          {"Hist\u00f3rico"}
        </button>

        {cadastro?.statusMoradia === "Inativo" ? (
          <button type="button" onClick={desarquivarCadastro} disabled={Boolean(processandoAcao) || !cadastroId}>
            {processandoAcao === "desarquivar" ? "Desarquivando..." : "Desarquivar"}
          </button>
        ) : (
          <button type="button" onClick={arquivarCadastro} disabled={Boolean(processandoAcao) || !cadastroId}>
            {processandoAcao === "arquivar" ? "Arquivando..." : "Arquivar"}
          </button>
        )}
      </footer>

      {fotoAberta ? (
        <div className="foto-modal" role="dialog" aria-modal="true" aria-label="Foto em tela cheia">
          <button className="foto-modal-fechar" type="button" onClick={() => setFotoAberta(null)} aria-label="Fechar foto">
            x
          </button>
          <img src={fotoAberta} alt="Foto ampliada" />
        </div>
      ) : null}
    </div>
  );
}
