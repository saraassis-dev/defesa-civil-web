import { FamilyFilters } from '../types/dominio.types';
import { toFamilyFilters } from './familia.dto';

export function toReportFilters(query: Record<string, any>): FamilyFilters {
  return toFamilyFilters(query);
}
