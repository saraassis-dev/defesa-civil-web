import { Family, FamilyFilters, HistoryEntry } from '../types/family.types';

class FamilyRepository {
  private families: Family[] = [];
  private history: HistoryEntry[] = [];

  create(family: Family): Family {
    this.families.push(family);
    return family;
  }

  findByOfflineId(offlineId?: string): Family | null {
    if (!offlineId) return null;
    return this.families.find((family) => family.offlineId === offlineId) || null;
  }

  findById(id: string): Family | null {
    return this.families.find((family) => family.id === id) || null;
  }

  findAll(filters: FamilyFilters = {}): Family[] {
    return this.families.filter((family) => {
      if (!filters.incluirInativos && family.moradia?.status === 'inativo') return false;

      if (filters.nome) {
        const name = filters.nome.toLowerCase();
        const responsibleMatches = family.responsavel?.nomeCompleto?.toLowerCase().includes(name);
        const residentMatches = family.moradores.some((morador) => morador.nomeCompleto?.toLowerCase().includes(name));
        if (!responsibleMatches && !residentMatches) return false;
      }

      if (filters.bairro && family.moradia.bairro !== filters.bairro) return false;
      if (filters.setorRisco && family.moradia.setorRisco !== filters.setorRisco) return false;
      if (filters.prioridade && family.prioridadeEvacuacao !== filters.prioridade) return false;

      const vulnerabilityFilter = filters.perfilVulnerabilidade || filters.vulnerabilidade;
      if (vulnerabilityFilter) {
        return family.moradores.some((morador) => {
          const vulnerability = morador.vulnerabilidade || {};
          return (
            vulnerability.tipoMobilidade === vulnerabilityFilter ||
            vulnerability.tipoDeficiencia === vulnerabilityFilter
          );
        });
      }

      return true;
    });
  }

  update(id: string, updatedFamily: Family): Family | null {
    const index = this.families.findIndex((family) => family.id === id);
    if (index === -1) return null;
    this.families[index] = updatedFamily;
    return this.families[index];
  }

  addHistory(entry: HistoryEntry): HistoryEntry {
    this.history.push(entry);
    return entry;
  }

  findHistoryByFamilyId(familyId: string): HistoryEntry[] {
    return this.history.filter((entry) => entry.idFamilia === familyId);
  }

  clear(): void {
    this.families = [];
    this.history = [];
  }
}

export default new FamilyRepository();
