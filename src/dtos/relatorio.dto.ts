import { FamilyFilters } from '../types/dominio.types';
import { toFamilyFilters, validateFamilyFilters } from './familia.dto';

// Relatorios usam exatamente os mesmos filtros das consultas de familia.
// Este arquivo existe para manter o contrato de relatorio separado do dominio de familia.
export function toReportFilters(query: Record<string, any>): FamilyFilters {
  // Relatorio reutiliza todos os filtros operacionais de familias, mas nunca carrega paginacao.
  return stripPagination(toFamilyFilters(query));
}

export function validateReportFilters(query: Record<string, any>): string[] {
  // RN10/RF019: pagina e limite podem vir do front, mas nao interferem na exportacao.
  return validateFamilyFilters(stripPagination(query));
}

function stripPagination<T extends Record<string, any>>(value: T): Omit<T, 'pagina' | 'limite'> {
  const { pagina, limite, ...filters } = value;
  return filters;
}
