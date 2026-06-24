import { Actor, FamilyAggregate, FamilyFilters, ReportRow } from '../types/dominio.types';
import { csvValue, toCsv } from '../utils/csv.util';
import { findReportRows } from '../repositories/relatorio.repository';
import { findFamilyAggregateById } from '../repositories/familia.repository';
import { assertCanExport } from './usuario.service';

// Gera o CSV de relatorio usando os filtros da API e a permissao do usuario logado.
export async function generateReportCsv(filters: FamilyFilters, actor: Actor): Promise<string> {
  // Exportacao e leitura gerencial; permissao fica no service para proteger qualquer controller.
  assertCanExport(actor.profile);

  if (filters.idMoradia) {
    const family = await findFamilyAggregateById(filters.idMoradia);
    if (!family) return toSectionCsv([{ secao: 'Erro', campo: 'Cadastro', valor: 'Familia nao encontrada' }]);
    return generateIndividualReportCsv(family);
  }

  const rows = await findReportRows(filters);
  return toCsv<ReportRow>(rows, [
    { key: 'id', header: 'ID' },
    { key: 'responsavel', header: 'Responsável' },
    { key: 'bairro', header: 'Bairro' },
    { key: 'areaRisco', header: 'Área de Risco' },
    { key: 'grauRisco', header: 'Grau de Risco' },
    { key: 'prioridade', header: 'Prioridade' },
    { key: 'totalMoradores', header: 'Total de Moradores' },
    { key: 'status', header: 'Status' }
  ]);
}

type SectionRow = {
  secao: string;
  campo: string;
  valor: string | number;
};

function generateIndividualReportCsv(family: FamilyAggregate): string {
  // O relatório individual prioriza leitura operacional e minimiza dados sensíveis.
  const responsavel = family.responsavel;
  const pessoas = [responsavel, ...family.membros];
  const rows: unknown[][] = [];

  adicionarSecao(rows, 'Localizacao');
  adicionarTabela(rows, ['Informacao', 'Descricao'], [
    ['Endereco completo', formatarEnderecoCompleto(family)],
    ['Bairro', valorOuNaoInformado(family.endereco.bairro)],
    ['Ponto de referencia', valorOuNaoInformado(family.endereco.referencia)],
    ['Localizacao manual', formatarBooleano(family.endereco.localizacaoManual)],
    ['Grau de risco', formatarGrauRisco(family.construcao.grauRisco)],
    ['Area de risco', valorOuNaoInformado(family.avaliacaoRisco.areaRisco)]
  ]);

  adicionarSecao(rows, 'Responsavel Familiar');
  adicionarTabela(rows, ['Informacao', 'Descricao'], removerLinhasNaoInformadas([
    ['Nome completo', valorOuNaoInformado(responsavel.nomeCompleto)],
    ['Nome social', valorOuNaoInformado(responsavel.nomeSocial)],
    ['Idade', formatarIdade(responsavel.dataNascimento)],
    ['Telefone', valorOuNaoInformado(responsavel.telefone)],
    ['Telefone de emergencia', valorOuNaoInformado(responsavel.telefoneEmergencia)],
    ['Profissao', valorOuNaoInformado(responsavel.profissao)],
    ['Tempo de residencia', valorOuNaoInformado(responsavel.tempoResidencia || family.construcao.tempoResidencia)]
  ]));

  adicionarSecao(rows, 'Prioridades de Evacuacao');
  adicionarTabela(rows, ['Pessoa', 'Idade', 'Parentesco', 'Prioridade', 'Motivo operacional'], pessoas.map((pessoa, index) => [
    valorOuNaoInformado(pessoa.nomeCompleto),
    formatarIdade(pessoa.dataNascimento),
    index === 0 ? 'Responsavel familiar' : formatarParentesco('parentesco' in pessoa ? pessoa.parentesco : undefined, 'parentescoOutro' in pessoa ? pessoa.parentescoOutro : undefined),
    calcularPrioridadePessoa(pessoa),
    resumirVulnerabilidades(pessoa)
  ]));

  adicionarSecao(rows, 'Moradores');
  if (family.membros.length) {
    adicionarTabela(rows, ['Nome', 'Idade', 'Parentesco', 'Situacao operacional', 'Prioridade', 'Vulnerabilidades operacionais'], family.membros.map((membro) => [
      valorOuNaoInformado(membro.nomeCompleto),
      formatarIdade(membro.dataNascimento),
      formatarParentesco(membro.parentesco, membro.parentescoOutro),
      formatarEnum(membro.situacaoOperacional || 'presente'),
      calcularPrioridadePessoa(membro),
      resumirVulnerabilidades(membro)
    ]));
  } else {
    rows.push(['Nenhum morador adicional cadastrado.']);
  }

  return toReadableCsv(rows);
}

function toSectionCsv(rows: SectionRow[]): string {
  const header = ['Secao', 'Campo', 'Valor'].map(csvValue).join(';');
  const body = rows.map((row) => [row.secao, row.campo, row.valor].map(csvValue).join(';'));
  return [header, ...body].join('\n');
}

function toReadableCsv(rows: unknown[][]): string {
  return rows.map((row) => row.map(csvValue).join(';')).join('\n');
}

function adicionarSecao(rows: unknown[][], titulo: string): void {
  // A linha em branco ajuda Excel e Google Sheets a separar visualmente cada bloco.
  if (rows.length) rows.push([]);
  rows.push([titulo]);
}

function adicionarTabela(rows: unknown[][], headers: string[], data: unknown[][]): void {
  rows.push(headers);
  data.forEach((row) => rows.push(row.map(valorOuNaoInformado)));
}

function valorOuNaoInformado(value: unknown): string {
  // Normaliza ausências comuns para não expor "null" ou "undefined" no CSV.
  if (value === null || value === undefined) return 'Nao informado';
  const text = String(value).trim();
  if (!text || text === 'null' || text === 'undefined') return 'Nao informado';
  return text;
}

function removerLinhasNaoInformadas(rows: unknown[][]): unknown[][] {
  const filtered = rows.filter((row) => valorOuNaoInformado(row[1]) !== 'Nao informado');
  return filtered.length ? filtered : [['Resumo', 'Nao informado']];
}

function formatarBooleano(value: unknown): string {
  if (value === null || value === undefined || value === '') return 'Nao informado';
  return value === true || value === 'true' ? 'Sim' : 'Nao';
}

function formatarEnderecoCompleto(family: FamilyAggregate): string {
  const endereco = family.endereco;
  return [
    endereco.rua,
    endereco.numero ? `n. ${endereco.numero}` : '',
    endereco.complemento,
    endereco.bairro,
    endereco.cidade,
    endereco.estado,
    endereco.cep ? `CEP ${endereco.cep}` : ''
  ].map(valorOuNaoInformado).filter((value) => value !== 'Nao informado').join(' - ') || 'Nao informado';
}

function formatarGrauRisco(value: unknown): string {
  const grau = String(value ?? '').trim().toUpperCase();
  const labels: Record<string, string> = {
    R1: 'R1 - Sem risco',
    R3: 'R3 - Alto',
    R4: 'R4 - Muito alto'
  };
  return labels[grau] ?? valorOuNaoInformado(value);
}

function idadeNumero(dataNascimento: unknown): number {
  if (!dataNascimento) return Number.NaN;
  const nascimento = new Date(String(dataNascimento));
  if (Number.isNaN(nascimento.getTime())) return Number.NaN;
  const hoje = new Date();
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  if (hoje.getMonth() < nascimento.getMonth() || (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate())) idade -= 1;
  return Math.max(idade, 0);
}

function formatarIdade(dataNascimento: unknown): string {
  const idade = idadeNumero(dataNascimento);
  return Number.isFinite(idade) ? `${idade} anos` : 'Nao informada';
}

function temDeficiencia(valor: unknown): boolean {
  const texto = String(valor ?? '').trim().toLowerCase();
  return Boolean(texto && texto !== 'nenhuma' && texto !== 'nao_informado');
}

function temMobilidadeReduzida(valor: unknown): boolean {
  const texto = String(valor ?? '').trim().toLowerCase();
  return texto === 'reduzida' || texto === 'mobilidade_reduzida' || texto === 'acamado';
}

function resumirVulnerabilidades(pessoa: { vulnerabilidade?: Record<string, any> }): string {
  // Mostra apenas vulnerabilidades aplicáveis, sem lista longa de campos "Sim/Não".
  const vulnerabilidade = pessoa.vulnerabilidade ?? {};
  const itens = [
    temMobilidadeReduzida(vulnerabilidade.tipoMobilidade) ? formatarEnum(vulnerabilidade.tipoMobilidade) : '',
    temDeficiencia(vulnerabilidade.tipoDeficiencia) ? `PCD: ${formatarEnum(vulnerabilidade.tipoDeficiencia)}` : '',
    vulnerabilidade.gestante ? 'Gestante' : '',
    vulnerabilidade.lactante ? 'Lactante' : '',
    vulnerabilidade.necessitaMedicacao ? 'Necessita medicacao continua' : ''
  ].filter(Boolean);
  return itens.length ? itens.join(', ') : 'Nenhuma vulnerabilidade operacional identificada.';
}

function calcularPrioridadePessoa(pessoa: { dataNascimento?: string; vulnerabilidade?: Record<string, any> }): string {
  // A prioridade combina idade e vulnerabilidades para orientar evacuação rápida.
  const vulnerabilidade = pessoa.vulnerabilidade ?? {};
  const idade = idadeNumero(pessoa.dataNascimento);
  if (vulnerabilidade.tipoMobilidade === 'acamado') return 'Alta';
  if (temMobilidadeReduzida(vulnerabilidade.tipoMobilidade)) return 'Alta';
  if (Number.isFinite(idade) && idade >= 60) return 'Alta';
  if (vulnerabilidade.gestante || vulnerabilidade.necessitaMedicacao || temDeficiencia(vulnerabilidade.tipoDeficiencia)) return 'Media';
  if (Number.isFinite(idade) && idade <= 12) return 'Media';
  if (vulnerabilidade.lactante) return 'Media';
  return 'Baixa';
}

function formatarParentesco(parentesco: unknown, outro?: unknown): string {
  if (parentesco === 'outro_parente' && outro) return `Outro parente: ${outro}`;
  return formatarEnum(parentesco);
}

function formatarEnum(value: unknown): string {
  const labels: Record<string, string> = {
    conjuge: 'Conjuge',
    filho: 'Filho',
    filha: 'Filha',
    pai: 'Pai',
    mae: 'Mae',
    irmao: 'Irmao',
    irma: 'Irma',
    outro_parente: 'Outro parente',
    nao_parente: 'Nao parente',
    reduzida: 'Mobilidade reduzida',
    mobilidade_reduzida: 'Mobilidade reduzida',
    acamado: 'Acamado',
    normal: 'Sem restricao',
    presente: 'Presente',
    evacuado: 'Evacuado',
    hospitalizado: 'Hospitalizado',
    desaparecido: 'Desaparecido',
    falecido: 'Falecido',
    transferido: 'Transferido'
  };
  const key = String(value ?? '').trim().toLowerCase();
  return labels[key] ?? key.replace(/_/g, ' ').replace(/(^|\s)\S/g, (letra) => letra.toUpperCase());
}

// Reexporta a regra de permissao para manter compatibilidade com testes/imports antigos.
export { assertCanExport };
