class FamilyRepository {
  constructor() {
    this.families = [];
  }

  create(family) {
    this.families.push(family);
    return family;
  }

  findByOfflineId(offlineId) {
    if (!offlineId) return null;
    return this.families.find((family) => family.offlineId === offlineId) || null;
  }

  findAll(filters = {}) {
    return this.families.filter((family) => {
      if (filters.bairro && family.moradia.bairro !== filters.bairro) return false;
      if (filters.setorRisco && family.moradia.setorRisco !== filters.setorRisco) return false;
      if (filters.perfilVulnerabilidade) {
        return family.moradores.some((morador) => {
          const vulnerabilidade = morador.vulnerabilidade || {};
          return (
            vulnerabilidade.tipoMobilidade === filters.perfilVulnerabilidade ||
            vulnerabilidade.tipoDeficiencia === filters.perfilVulnerabilidade
          );
        });
      }

      return true;
    });
  }

  clear() {
    this.families = [];
  }
}

module.exports = new FamilyRepository();
