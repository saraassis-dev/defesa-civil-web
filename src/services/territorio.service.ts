import { TerritorySummary } from '../types/dominio.types';
import { calculateAgeGroups } from '../utils/idade.util';
import { findTerritorySummary } from '../repositories/territorio.repository';

// Monta indicadores consolidados de um territorio a partir das familias filtradas.
export async function getTerritorySummary(territoryId: string): Promise<TerritorySummary> {
  // O resumo deriva de familias existentes enquanto nao ha tabela territorial propria.
  const families = await findTerritorySummary(territoryId);
  const people = families.flatMap((family) => family.moradores);
  const vulnerabilities = people.map((person) => person.vulnerabilidade);

  return {
    territorio: territoryId,
    totalFamilias: families.length,
    totalPessoas: people.length,
    prioridade: {
      baixa: families.filter((family) => family.prioridadeEvacuacao === 'baixa').length,
      media: families.filter((family) => family.prioridadeEvacuacao === 'media').length,
      alta: families.filter((family) => family.prioridadeEvacuacao === 'alta').length,
      maxima: families.filter((family) => family.prioridadeEvacuacao === 'maxima').length
    },
    faixasEtarias: calculateAgeGroups(people.map((person) => person.dataNascimento)),
    perfisPrioritarios: {
      mobilidadeReduzida: vulnerabilities.filter((item) => item.tipoMobilidade === 'reduzida').length,
      acamados: vulnerabilities.filter((item) => item.tipoMobilidade === 'acamado').length,
      gestantes: vulnerabilities.filter((item) => item.gestante).length,
      lactantes: vulnerabilities.filter((item) => item.lactante).length
    }
  };
}

// Reexporta a funcao para testes e consumidores que ja importavam pelo service.
export { calculateAgeGroups };
