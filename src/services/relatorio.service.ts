import { Actor, FamilyFilters, ReportRow } from '../types/dominio.types';
import { toCsv } from '../utils/csv.util';
import { findReportRows } from '../repositories/relatorio.repository';
import { assertCanExport } from './usuario.service';

// Gera o CSV de relatorio usando os filtros da API e a permissao do usuario logado.
export async function generateReportCsv(filters: FamilyFilters, actor: Actor): Promise<string> {
  // Exportacao e leitura gerencial; permissao fica no service para proteger qualquer controller.
  assertCanExport(actor.profile);
  const rows = await findReportRows(filters);
  return toCsv<ReportRow>(rows, [
    { key: 'id', header: 'ID' },
    { key: 'responsavel', header: 'Responsável' },
    { key: 'bairro', header: 'Bairro' },
    { key: 'areaRisco', header: 'Área de Risco' },
    { key: 'grauRisco', header: 'Grau de Risco' },
    { key: 'prioridade', header: 'Prioridade' },
    { key: 'totalMoradores', header: 'Total de Moradores' },
    { key: 'status', header: 'Status' }
  ]);
}

// Reexporta a regra de permissao para manter compatibilidade com testes/imports antigos.
export { assertCanExport };
