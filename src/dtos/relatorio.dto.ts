import {
  ConstructionType,
  FamilyFilters,
  FamilyStatus,
  Priority,
  RiskLevel
} from '../types/dominio.types';

const VALID_RISK_LEVELS: RiskLevel[] = ['R1', 'R2', 'R3', 'R4'];
const VALID_CONSTRUCTION_TYPES: ConstructionType[] = ['alvenaria', 'madeira', 'misto', 'metalica', 'outro'];
const VALID_STATUS: FamilyStatus[] = ['ativo', 'inativo'];
const VALID_PRIORITIES: Priority[] = ['baixa', 'media', 'alta', 'maxima'];

// Relatorios agora usam o mesmo recorte visual da busca do gestor.
export function toReportFilters(query: Record<string, any>): FamilyFilters {
  return {
    idMoradia: query.idMoradia ?? query.id_moradia,
    incluirInativos: query.incluir_inativos === 'true' || query.incluirInativos === 'true' || query.status === 'inativo',
    nome: query.nome,
    bairro: query.bairro,
    areaRisco: query.area_risco ?? query.areaRisco,
    setorRisco: query.setor_risco ?? query.setorRisco,
    grauRisco: query.grau_risco ?? query.grauRisco,
    tipoConstrucao: query.tipo_construcao ?? query.tipoConstrucao,
    vulnerabilidade: query.vulnerabilidade,
    tipoMobilidade: query.tipo_mobilidade ?? query.tipoMobilidade,
    tipoDeficiencia: query.tipo_deficiencia ?? query.tipoDeficiencia,
    gestante: toOptionalBoolean(query.gestante),
    lactante: toOptionalBoolean(query.lactante),
    crianca: toOptionalBoolean(query.crianca),
    idoso: toOptionalBoolean(query.idoso),
    chefeFamilia: query.chefe_familia ?? query.chefeFamilia,
    dataAlteracao: query.data_alteracao ?? query.dataAlteracao,
    dataInicio: query.data_inicio ?? query.dataInicio,
    dataFim: query.data_fim ?? query.dataFim,
    status: query.status,
    prioridade: query.prioridade
  };
}

export function validateReportFilters(query: Record<string, any>): string[] {
  const errors: string[] = [];

  validateBooleanQuery(query.incluir_inativos ?? query.incluirInativos, 'incluir_inativos', errors);
  validateBooleanQuery(query.gestante, 'gestante', errors);
  validateBooleanQuery(query.lactante, 'lactante', errors);
  validateBooleanQuery(query.crianca, 'crianca', errors);
  validateBooleanQuery(query.idoso, 'idoso', errors);
  validateDateQuery(query.data_alteracao ?? query.dataAlteracao, 'dataAlteracao', errors);
  validateDateQuery(query.data_inicio ?? query.dataInicio, 'dataInicio', errors);
  validateDateQuery(query.data_fim ?? query.dataFim, 'dataFim', errors);

  const grauRisco = query.grau_risco ?? query.grauRisco;
  if (grauRisco && !VALID_RISK_LEVELS.includes(grauRisco)) errors.push('grau_risco deve ser R1, R2, R3 ou R4');

  const tipoConstrucao = query.tipo_construcao ?? query.tipoConstrucao;
  if (tipoConstrucao && !VALID_CONSTRUCTION_TYPES.includes(tipoConstrucao)) errors.push('tipo_construcao invalido');

  if (query.status && !VALID_STATUS.includes(query.status)) errors.push('status deve ser ativo ou inativo');
  if (query.prioridade && !VALID_PRIORITIES.includes(query.prioridade)) errors.push('prioridade deve ser baixa, media, alta ou maxima');

  return errors;
}

function toOptionalBoolean(value: unknown): boolean | undefined {
  if (value === undefined) return undefined;
  return value === true || value === 'true';
}

function validateBooleanQuery(value: unknown, field: string, errors: string[]) {
  if (value === undefined) return;
  if (value !== 'true' && value !== 'false' && value !== true && value !== false) errors.push(`${field} deve ser true ou false`);
}

function validateDateQuery(value: unknown, field: string, errors: string[]) {
  if (value === undefined) return;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(new Date(`${value}T00:00:00.000Z`).getTime())) {
    errors.push(`${field} deve estar no formato YYYY-MM-DD`);
  }
}
