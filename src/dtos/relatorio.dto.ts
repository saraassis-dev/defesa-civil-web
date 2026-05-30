import { FamilyFilters } from '../types/dominio.types';
import { toFamilyFilters } from './familia.dto';

// Relatorios usam exatamente os mesmos filtros das consultas de familia.
// Este arquivo existe para manter o contrato de relatorio separado do dominio de familia.
export function toReportFilters(query: Record<string, any>): FamilyFilters {
  // Relatorio reutiliza os mesmos filtros operacionais da listagem de familias.
  return toFamilyFilters(query);
}
