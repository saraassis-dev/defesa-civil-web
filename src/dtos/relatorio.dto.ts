import { FamilyFilters } from '../types/dominio.types';

const REMOVED_REPORT_FILTERS = new Set([
  'nome',
  'area_risco',
  'areaRisco',
  'setor_risco',
  'setorRisco',
  'grau_risco',
  'grauRisco',
  'tipo_mobilidade',
  'tipoMobilidade',
  'tipo_deficiencia',
  'tipoDeficiencia',
  'gestante',
  'lactante',
  'incluir_inativos',
  'incluirInativos',
  'prioridade'
]);

// Relatorios usam um recorte dos filtros de familia definido para exportacao gerencial.
// Este arquivo existe para manter o contrato de relatorio separado do dominio de familia.
export function toReportFilters(query: Record<string, any>): FamilyFilters {
  // Filtros removidos do relatorio sao ignorados para nao afetar a exportacao.
  return {
    incluirInativos: true,
    bairro: query.bairro,
    vulnerabilidade: query.vulnerabilidade,
    crianca: query.crianca === undefined ? undefined : query.crianca === 'true',
    idoso: query.idoso === undefined ? undefined : query.idoso === 'true',
    chefeFamilia: query.chefe_familia ?? query.chefeFamilia,
    dataAlteracao: query.data_alteracao ?? query.dataAlteracao,
    status: query.status
  };
}

export function validateReportFilters(query: Record<string, any>): string[] {
  // RN10/RF019: pagina, limite e filtros removidos podem vir do front, mas nao interferem na exportacao.
  const activeQuery = removeIgnoredReportFilters(query);
  const errors: string[] = [];

  validateBooleanQuery(activeQuery.crianca, 'crianca', errors);
  validateBooleanQuery(activeQuery.idoso, 'idoso', errors);
  validateDateQuery(activeQuery.data_alteracao ?? activeQuery.dataAlteracao, 'data_alteracao', errors);
  validateStatusQuery(activeQuery.status, errors);

  return errors;
}

function removeIgnoredReportFilters<T extends Record<string, any>>(value: T): Record<string, any> {
  const { pagina, limite, ...filters } = value;
  REMOVED_REPORT_FILTERS.forEach((filter) => delete filters[filter]);
  return filters;
}

function validateBooleanQuery(value: unknown, field: string, errors: string[]) {
  if (value === undefined) return;
  if (value !== 'true' && value !== 'false') errors.push(`${field} deve ser true ou false`);
}

function validateDateQuery(value: unknown, field: string, errors: string[]) {
  if (value === undefined) return;
  const parsed = new Date(String(value));
  if (Number.isNaN(parsed.getTime())) errors.push(`${field} deve ser uma data valida`);
}

function validateStatusQuery(value: unknown, errors: string[]) {
  if (value === undefined) return;
  if (value !== 'ativo' && value !== 'inativo') errors.push('status deve ser ativo ou inativo');
}
