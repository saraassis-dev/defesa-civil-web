import { FamilyFilters, ReportRow } from '../types/dominio.types';
import { searchFamilyAggregates } from './familia.repository';

// Converte familias completas em linhas achatadas, prontas para virar CSV.
export async function findReportRows(filters: FamilyFilters = {}): Promise<ReportRow[]> {
  const families = await searchFamilyAggregates(filters);

  return families.map((family) => ({
    id: family.id,
    responsavel: family.responsavel.nomeCompleto,
    bairro: family.endereco.bairro,
    areaRisco: family.avaliacaoRisco.areaRisco,
    grauRisco: family.construcao.grauRisco,
    prioridade: family.prioridadeEvacuacao,
    totalMoradores: family.totalMoradores,
    status: family.moradia.status
  }));
}
