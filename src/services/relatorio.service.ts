import { Actor, FamilyFilters, ReportRow } from '../types/dominio.types';
import { toCsv } from '../utils/csv.util';
import { findReportRows } from '../repositories/relatorio.repository';
import { assertCanExport } from './usuario.service';

export async function generateReportCsv(filters: FamilyFilters, actor: Actor): Promise<string> {
  // Exportacao e leitura gerencial; permissao fica no service para proteger qualquer controller.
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
