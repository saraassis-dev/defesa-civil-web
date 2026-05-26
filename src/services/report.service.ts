import { Actor, FamilyFilters, ReportRow } from '../types/domain.types';
import { toCsv } from '../utils/csv.util';
import { findReportRows } from '../repositories/report.repository';
import { assertCanExport } from './user.service';

export async function generateReportCsv(filters: FamilyFilters, actor: Actor): Promise<string> {
  assertCanExport(actor.profile);
  const rows = await findReportRows(filters);
  return toCsv<ReportRow>(rows, [
    { key: 'id', header: 'id' },
    { key: 'responsavel', header: 'responsavel' },
    { key: 'bairro', header: 'bairro' },
    { key: 'areaRisco', header: 'area_risco' },
    { key: 'grauRisco', header: 'grau_risco' },
    { key: 'prioridade', header: 'prioridade' },
    { key: 'totalMoradores', header: 'total_moradores' },
    { key: 'status', header: 'status' }
  ]);
}

export { assertCanExport };
