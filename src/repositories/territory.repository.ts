import { FamilyAggregate } from '../types/domain.types';
import { findFamilies } from './family.repository';

export async function findTerritorySummary(territoryId: string): Promise<FamilyAggregate[]> {
  const families = await findFamilies({ incluirInativos: false });
  const normalized = territoryId.trim().toLowerCase();

  return families.filter((family) => {
    return (
      family.avaliacaoRisco.areaRisco.trim().toLowerCase() === normalized ||
      family.endereco.bairro.trim().toLowerCase() === normalized
    );
  });
}
