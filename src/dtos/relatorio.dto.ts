import { FamilyFilters } from '../types/dominio.types';
import { toFamilyFilters } from './familia.dto';

export function toReportFilters(query: Record<string, any>): FamilyFilters {
  // Relatorio reutiliza os mesmos filtros operacionais da listagem de familias.
  return toFamilyFilters(query);
}
