import familyRepository from '../repositories/family.repository';
import {
  toCreateFamilyDto,
  toHealthDto,
  validateCreateFamilyDto,
  validateHealthDto,
  validateSyncFamiliesDto
} from '../dtos/family.dto';
import { createFamilyModel, recalculateFamilyPriority } from '../models/family.model';
import { createHttpError, HttpError } from '../utils/http';
import {
  Family,
  FamilyFilters,
  FamilyPayload,
  HealthPayload,
  HistoryEntry,
  Priority,
  SyncPayload,
  UpdatePayload
} from '../types/family.types';

export function createFamily(payload: FamilyPayload): { family: Family; reused: boolean } {
  const errors = validateCreateFamilyDto(payload);
  if (errors.length > 0) throw createHttpError(400, 'Dados invalidos para cadastro de familia', errors);

  if (payload.offlineId) {
    const existing = familyRepository.findByOfflineId(payload.offlineId);
    if (existing) return { family: existing, reused: true };
  }

  const dto = toCreateFamilyDto(payload);
  const family = createFamilyModel(dto);
  return { family: familyRepository.create(family), reused: false };
}

export function syncFamilies(payload: SyncPayload) {
  const structureErrors = validateSyncFamiliesDto(payload);
  if (structureErrors.length > 0 && (!payload || !Array.isArray(payload.cadastros))) {
    throw createHttpError(400, 'Dados invalidos para sincronizacao', structureErrors);
  }

  if (!payload.cadastros?.length) {
    throw createHttpError(400, 'Dados invalidos para sincronizacao', ['cadastros deve conter pelo menos um item']);
  }

  const resultados = payload.cadastros.map((cadastro, index) => {
    try {
      const errors = validateCreateFamilyDto(cadastro);
      if (errors.length > 0) return { indice: index, sucesso: false, erros: errors };

      const result = createFamily({ ...cadastro, sincronizadoEm: new Date().toISOString() });
      return {
        indice: index,
        sucesso: true,
        id: result.family.id,
        offlineId: result.family.offlineId,
        prioridadeEvacuacao: result.family.prioridadeEvacuacao,
        reutilizado: result.reused
      };
    } catch (error) {
      const err = error as HttpError;
      return { indice: index, sucesso: false, erros: err.details || [err.message] };
    }
  });

  const totalSucesso = resultados.filter((item) => item.sucesso).length;
  return {
    totalRecebidos: payload.cadastros.length,
    totalSucesso,
    totalFalhas: resultados.length - totalSucesso,
    resultados
  };
}

export function listFamilies({
  pagina = 1,
  limite = 20,
  incluirInativos = false
}: {
  pagina?: string | number;
  limite?: string | number;
  incluirInativos?: boolean;
} = {}) {
  const page = Math.max(Number(pagina) || 1, 1);
  const pageSize = Math.min(Math.max(Number(limite) || 20, 1), 100);
  const families = familyRepository.findAll({ incluirInativos });
  const start = (page - 1) * pageSize;

  return {
    pagina: page,
    limite: pageSize,
    total: families.length,
    registros: families.slice(start, start + pageSize)
  };
}

export function searchFamilies(filters: FamilyFilters) {
  const registros = familyRepository.findAll(filters);
  return { total: registros.length, registros };
}

export function getMapPoints(filters: FamilyFilters) {
  const families = familyRepository.findAll(filters);
  const semCoordenadas: Array<{ id: string; responsavel: string | null }> = [];

  const pontos = families.flatMap((family) => {
    const coordenadas = family.endereco?.coordenadas;
    if (!coordenadas || coordenadas.latitude === undefined || coordenadas.longitude === undefined) {
      semCoordenadas.push({ id: family.id, responsavel: family.responsavel?.nomeCompleto || null });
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

  return { totalPontos: pontos.length, pontos, alertas: { semCoordenadas } };
}

export function registerHealth(familyId: string, payload: HealthPayload) {
  const errors = validateHealthDto(payload);
  if (errors.length > 0) throw createHttpError(400, 'Dados invalidos para registro de saude', errors);

  const family = familyRepository.findById(familyId);
  if (!family) throw createHttpError(404, 'Familia nao encontrada');

  const dto = toHealthDto(payload);
  const resident = family.moradores.find((morador) => morador.id === dto.moradorId);
  if (!resident) throw createHttpError(404, 'Morador nao encontrado na familia informada');

  resident.vulnerabilidade = { ...resident.vulnerabilidade, ...dto };
  recalculateFamilyPriority(family);
  familyRepository.update(family.id, family);

  return { family, vulnerabilidade: resident.vulnerabilidade };
}

export function updateFamily(familyId: string, payload: UpdatePayload) {
  const family = familyRepository.findById(familyId);
  if (!family) throw createHttpError(404, 'Familia nao encontrada');
  if (family.moradia?.status === 'inativo') throw createHttpError(403, 'Cadastro inativo nao pode ser editado');

  const before = structuredClone(family);
  const updated = mergeAllowedFields(family, payload);
  recalculateFamilyPriority(updated);

  const history = buildHistoryEntries(before, updated, {
    idProfissional: payload.idProfissional || payload.id_profissional || 'nao-informado',
    motivoAlteracao: payload.motivoAlteracao || payload.motivo_alteracao || 'Atualizacao de cadastro'
  });

  familyRepository.update(familyId, updated);
  history.forEach((entry) => familyRepository.addHistory(entry));
  return { family: updated, history };
}

export function inactivateFamily(familyId: string, payload: UpdatePayload = {}) {
  const family = familyRepository.findById(familyId);
  if (!family) throw createHttpError(404, 'Familia nao encontrada');

  const beforeStatus = family.moradia.status;
  family.moradia.status = 'inativo';

  const entry: HistoryEntry = {
    id: `hist-${Date.now()}-status`,
    idFamilia: family.id,
    idProfissional: payload.idProfissional || payload.id_profissional || 'nao-informado',
    entidadeAlterada: 'moradia',
    campoAlterado: 'moradia.status',
    valorAnterior: beforeStatus,
    valorNovo: 'inativo',
    motivoAlteracao: payload.motivoAlteracao || payload.motivo_alteracao || 'Inativacao de cadastro',
    dataAlteracao: new Date().toISOString()
  };

  familyRepository.update(familyId, family);
  familyRepository.addHistory(entry);
  return { family, history: [entry] };
}

function getPriorityProfiles(family: Family) {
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

function mergeAllowedFields(family: Family, payload: UpdatePayload): Family {
  const updated = structuredClone(family);
  if (payload.responsavel) updated.responsavel = { ...updated.responsavel, ...payload.responsavel };
  if (payload.moradia) updated.moradia = { ...updated.moradia, ...payload.moradia, status: updated.moradia.status };
  if (payload.endereco) updated.endereco = { ...updated.endereco, ...payload.endereco };

  if (Array.isArray(payload.moradores)) {
    updated.moradores = updated.moradores.map((morador) => {
      const incoming = payload.moradores?.find((item) => item.id === morador.id);
      if (!incoming) return morador;
      return {
        ...morador,
        ...incoming,
        id: morador.id,
        vulnerabilidade: { ...morador.vulnerabilidade, ...incoming.vulnerabilidade }
      };
    });
  }

  updated.atualizadoEm = new Date().toISOString();
  return updated;
}

function buildHistoryEntries(before: Family, after: Family, metadata: { idProfissional: string; motivoAlteracao: string }): HistoryEntry[] {
  const entries: HistoryEntry[] = [];
  const beforeFlat = flattenObject(before);
  const afterFlat = flattenObject(after);

  Object.keys(afterFlat).forEach((field) => {
    if (field === 'atualizadoEm') return;
    if (JSON.stringify(beforeFlat[field]) === JSON.stringify(afterFlat[field])) return;

    entries.push({
      id: `hist-${Date.now()}-${entries.length + 1}`,
      idFamilia: after.id,
      idProfissional: metadata.idProfissional,
      entidadeAlterada: field.split('.')[0],
      campoAlterado: field,
      valorAnterior: beforeFlat[field] ?? null,
      valorNovo: afterFlat[field] ?? null,
      motivoAlteracao: metadata.motivoAlteracao,
      dataAlteracao: new Date().toISOString()
    });
  });

  return entries;
}

function flattenObject(value: unknown, prefix = '', result: Record<string, unknown> = {}): Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    result[prefix] = value;
    return result;
  }

  Object.keys(value as Record<string, unknown>).forEach((key) => {
    const nextPrefix = prefix ? `${prefix}.${key}` : key;
    flattenObject((value as Record<string, unknown>)[key], nextPrefix, result);
  });

  return result;
}
