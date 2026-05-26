import { FamilyAggregate } from '../types/dominio.types';
import { findFamilies } from './familia.repository';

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
