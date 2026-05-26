import { FamilyFilters, ReportRow } from '../types/domain.types';
import { searchFamilyAggregates } from './family.repository';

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
