import { FamilyFilters, MobilityType, Priority, RiskLevel } from '../types/dominio.types';

// Relatorios usam exatamente os mesmos filtros das consultas de familia.
// Este arquivo existe para manter o contrato de relatorio separado do dominio de familia.
export function toReportFilters(query: Record<string, any>): FamilyFilters {
  // Relatorio reutiliza os filtros operacionais, mas nunca carrega paginacao.
  return {
    bairro: query.bairro,
    grauRisco: query.grau_risco ?? query.grauRisco,
    prioridade: query.prioridade,
    tipoMobilidade: query.tipo_mobilidade ?? query.tipoMobilidade
  };
}

export function validateReportFilters(query: Record<string, any>): string[] {
  // RN10/RF019: exportacao aceita apenas filtros operacionais; paginacao e ignorada.
  const errors: string[] = [];
  const grauRisco = query.grau_risco ?? query.grauRisco;
  const prioridade = query.prioridade;
  const tipoMobilidade = query.tipo_mobilidade ?? query.tipoMobilidade;

  if (grauRisco && !(['R1', 'R2', 'R3', 'R4'] as RiskLevel[]).includes(grauRisco)) {
    errors.push('grau_risco deve ser R1, R2, R3 ou R4');
  }

  if (prioridade && !(['baixa', 'media', 'alta', 'maxima'] as Priority[]).includes(prioridade)) {
    errors.push('prioridade deve ser baixa, media, alta ou maxima');
  }

  if (tipoMobilidade && !(['normal', 'reduzida', 'acamado'] as MobilityType[]).includes(tipoMobilidade)) {
    errors.push('tipo_mobilidade deve ser normal, reduzida ou acamado');
  }

  return errors;
}
