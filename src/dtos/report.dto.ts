import { FamilyFilters } from '../types/domain.types';
import { toFamilyFilters } from './family.dto';

export function toReportFilters(query: Record<string, any>): FamilyFilters {
  return toFamilyFilters(query);
}
