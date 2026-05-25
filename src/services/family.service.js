const familyRepository = require('../repositories/family.repository');
const {
  toCreateFamilyDto,
  validateCreateFamilyDto,
  validateSyncFamiliesDto
} = require('../dtos/family.dto');
const { createFamilyModel } = require('../models/family.model');
const { createHttpError } = require('../utils/http');

function createFamily(payload) {
  const errors = validateCreateFamilyDto(payload);
  if (errors.length > 0) {
    throw createHttpError(400, 'Dados invalidos para cadastro de familia', errors);
  }

  if (payload.offlineId) {
    const existing = familyRepository.findByOfflineId(payload.offlineId);
    if (existing) {
      return {
        family: existing,
        reused: true
      };
    }
  }

  const dto = toCreateFamilyDto(payload);
  const family = createFamilyModel(dto);

  return {
    family: familyRepository.create(family),
    reused: false
  };
}

function syncFamilies(payload) {
  const errors = validateSyncFamiliesDto(payload);
  if (errors.length > 0) {
    throw createHttpError(400, 'Dados invalidos para sincronizacao', errors);
  }

  const synchronized = payload.cadastros.map((cadastro) => {
    const result = createFamily({
      ...cadastro,
      sincronizadoEm: new Date().toISOString()
    });

    return {
      id: result.family.id,
      offlineId: result.family.offlineId,
      prioridadeEvacuacao: result.family.prioridadeEvacuacao,
      reutilizado: result.reused
    };
  });

  return {
    totalRecebidos: payload.cadastros.length,
    totalSincronizados: synchronized.length,
    cadastros: synchronized
  };
}

function getMapPoints(filters) {
  const families = familyRepository.findAll(filters);
  const semCoordenadas = [];

  const pontos = families.flatMap((family) => {
    const coordenadas = family.endereco?.coordenadas;

    if (!coordenadas || coordenadas.latitude === undefined || coordenadas.longitude === undefined) {
      semCoordenadas.push({
        id: family.id,
        responsavel: family.responsavel?.nomeCompleto || null
      });
      return [];
    }

    return [{
      idFamilia: family.id,
      responsavel: family.responsavel?.nomeCompleto || null,
      bairro: family.moradia.bairro,
      setorRisco: family.moradia.setorRisco,
      coordenadas,
      totalMoradores: family.moradores.length,
      prioridadeEvacuacao: family.prioridadeEvacuacao,
      perfisPrioritarios: getPriorityProfiles(family)
    }];
  });

  return {
    totalPontos: pontos.length,
    pontos,
    alertas: {
      semCoordenadas
    }
  };
}

function getPriorityProfiles(family) {
  return family.moradores
    .filter((morador) => {
      const mobility = morador.vulnerabilidade?.tipoMobilidade;
      return mobility === 'reduzida' || mobility === 'acamado';
    })
    .map((morador) => ({
      nomeCompleto: morador.nomeCompleto,
      tipoMobilidade: morador.vulnerabilidade.tipoMobilidade
    }));
}

module.exports = {
  createFamily,
  getMapPoints,
  syncFamilies
};
