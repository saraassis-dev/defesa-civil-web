class FamilyRepository {
  constructor() {
    this.families = [];
    this.history = [];
  }

  create(family) {
    this.families.push(family);
    return family;
  }

  findByOfflineId(offlineId) {
    if (!offlineId) return null;
    return this.families.find((family) => family.offlineId === offlineId) || null;
  }

  findById(id) {
    return this.families.find((family) => family.id === id) || null;
  }

  findAll(filters = {}) {
    return this.families.filter((family) => {
      if (!filters.incluirInativos && family.moradia?.status === 'inativo') return false;
      if (filters.nome) {
        const name = filters.nome.toLowerCase();
        const responsibleMatches = family.responsavel?.nomeCompleto?.toLowerCase().includes(name);
        const residentMatches = family.moradores.some((morador) => {
          return morador.nomeCompleto?.toLowerCase().includes(name);
        });
        if (!responsibleMatches && !residentMatches) return false;
      }
      if (filters.bairro && family.moradia.bairro !== filters.bairro) return false;
      if (filters.setorRisco && family.moradia.setorRisco !== filters.setorRisco) return false;
      if (filters.prioridade && family.prioridadeEvacuacao !== filters.prioridade) return false;
      const vulnerabilityFilter = filters.perfilVulnerabilidade || filters.vulnerabilidade;
      if (vulnerabilityFilter) {
        return family.moradores.some((morador) => {
          const vulnerabilidade = morador.vulnerabilidade || {};
          return (
            vulnerabilidade.tipoMobilidade === vulnerabilityFilter ||
            vulnerabilidade.tipoDeficiencia === vulnerabilityFilter
          );
        });
      }

      return true;
    });
  }

  update(id, updatedFamily) {
    const index = this.families.findIndex((family) => family.id === id);
    if (index === -1) return null;
    this.families[index] = updatedFamily;
    return this.families[index];
  }

  addHistory(entry) {
    this.history.push(entry);
    return entry;
  }

  findHistoryByFamilyId(familyId) {
    return this.history.filter((entry) => entry.idFamilia === familyId);
  }

  clear() {
    this.families = [];
    this.history = [];
  }
}

module.exports = new FamilyRepository();
