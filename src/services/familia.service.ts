import {
  Actor,
  AnimalDto,
  CreateFamilyDto,
  FamilyFilters,
  HealthDto,
  HistoryEntry,
  PhotoDto,
  UpdateFamilyDto
} from '../types/dominio.types';
import { buildHistoryEntries } from '../utils/auditoria.util';
import { calculatePriorityFromPayload } from '../utils/prioridade.util';
import { createHttpError } from '../utils/http.util';
import * as familyRepository from '../repositories/familia.repository';
import { assertCanEdit, assertCanInactivate } from './usuario.service';

export async function createFamilyAggregate(dto: CreateFamilyDto, actor?: Actor) {
  assertAddressStartsRegistration(dto);
  assertManualLocationIsJustified(dto);
  return familyRepository.createFamilyAggregate(dto);
}

export async function syncOfflineFamilies(dto: { cadastros: CreateFamilyDto[] }, actor?: Actor) {
  const resultados = [];

  for (const [indice, cadastro] of dto.cadastros.entries()) {
    try {
      const existing = cadastro.offlineId ? await familyRepository.findByOfflineId(cadastro.offlineId) : null;
      if (existing) {
        resultados.push({ indice, sucesso: true, reutilizado: true, idMoradia: existing.idMoradia });
        continue;
      }

      const created = await createFamilyAggregate(cadastro, actor);
      resultados.push({ indice, sucesso: true, reutilizado: false, idMoradia: created.idMoradia, prioridadeEvacuacao: created.prioridadeEvacuacao });
    } catch (error) {
      resultados.push({ indice, sucesso: false, erros: [error instanceof Error ? error.message : String(error)] });
    }
  }

  const totalSucesso = resultados.filter((item) => item.sucesso).length;
  return {
    totalRecebidos: dto.cadastros.length,
    totalSucesso,
    totalFalhas: resultados.length - totalSucesso,
    resultados
  };
}

export function calculatePriorityFromPayloadService(payload: Partial<CreateFamilyDto>) {
  return {
    prioridadeEvacuacao: calculatePriorityFromPayload(payload)
  };
}

export async function listFamilies(filters: FamilyFilters = {}) {
  const pagina = Math.max(Number(filters.pagina) || 1, 1);
  const limite = Math.min(Math.max(Number(filters.limite) || 20, 1), 100);
  const registros = await familyRepository.findFamilies(filters);
  const start = (pagina - 1) * limite;

  return {
    pagina,
    limite,
    total: registros.length,
    registros: registros.slice(start, start + limite)
  };
}

export async function getFamilyDetails(id: string) {
  const family = await familyRepository.findFamilyAggregateById(id);
  if (!family) throw createHttpError(404, 'Familia nao encontrada');
  return family;
}

export async function searchFamilies(filters: FamilyFilters, actor?: Actor) {
  const registros = await familyRepository.searchFamilyAggregates(filters);
  return {
    total: registros.length,
    registros: registros.sort((a, b) => priorityWeight(b.prioridadeEvacuacao) - priorityWeight(a.prioridadeEvacuacao))
  };
}

export async function getGroupedMapPoints(filters: FamilyFilters = {}) {
  const families = await familyRepository.findMapPoints(filters);
  const semCoordenadas: Array<{ idMoradia: string; responsavel: string }> = [];

  const pontos = families.flatMap((family) => {
    const coordenadas = family.endereco.coordenadas;
    if (!coordenadas) {
      semCoordenadas.push({ idMoradia: family.idMoradia, responsavel: family.responsavel.nomeCompleto });
      return [];
    }

    return [{
      idMoradia: family.idMoradia,
      responsavel: family.responsavel.nomeCompleto,
      bairro: family.endereco.bairro,
      areaRisco: family.avaliacaoRisco.areaRisco,
      grauRisco: family.construcao.grauRisco,
      prioridadeEvacuacao: family.prioridadeEvacuacao,
      totalMoradores: family.totalMoradores,
      coordenadas,
      perfisPrioritarios: family.moradores
        .filter((person) => person.vulnerabilidade.tipoMobilidade === 'reduzida' || person.vulnerabilidade.tipoMobilidade === 'acamado')
        .map((person) => ({
          idPessoa: person.id,
          nomeCompleto: person.nomeCompleto,
          tipoMobilidade: person.vulnerabilidade.tipoMobilidade
        }))
    }];
  });

  return { totalPontos: pontos.length, pontos, alertas: { semCoordenadas } };
}

export async function registerResidentHealth(familyId: string, dto: HealthDto, actor?: Actor) {
  const person = await familyRepository.findPersonInFamily(familyId, dto.pessoaId);
  if (!person) throw createHttpError(404, 'Pessoa nao encontrada na familia informada');

  const vulnerabilidade = await familyRepository.upsertVulnerability(dto.pessoaId, dto);
  const family = await getFamilyDetails(familyId);

  return {
    vulnerabilidade,
    prioridadeEvacuacao: family.prioridadeEvacuacao,
    familia: family
  };
}

export async function addPhoto(familyId: string, dto: PhotoDto, actor?: Actor) {
  const endereco = await familyRepository.findEnderecoByMoradiaId(familyId);
  if (!endereco) throw createHttpError(404, 'Endereco da familia nao encontrado');
  return familyRepository.insertPhoto(endereco.id, dto);
}

export async function updateResponsible(familyId: string, dto: UpdateFamilyDto['responsavel'], actor: Actor) {
  assertCanEdit(actor.profile);
  await assertFamilyCanBeEdited(familyId);

  const before = await getFamilyDetails(familyId);
  const chefe = await familyRepository.findChiefByMoradiaId(familyId);
  if (!chefe) throw createHttpError(404, 'Responsavel da familia nao encontrado');

  if (chefe.id_pessoa) await familyRepository.updatePessoa(String(chefe.id_pessoa), dto || {});
  await familyRepository.updateChefe(String(chefe.id), dto || {});
  if (chefe.id_pessoa && dto?.vulnerabilidade) await familyRepository.upsertVulnerability(chefe.id_pessoa, dto.vulnerabilidade);

  const after = await getFamilyDetails(familyId);
  const history = await saveHistory(before, after, actor, 'Atualizacao do responsavel');
  return { familia: after, historicoAlteracao: history };
}

export async function updateResidence(familyId: string, dto: UpdateFamilyDto, actor: Actor) {
  assertCanEdit(actor.profile);
  await assertFamilyCanBeEdited(familyId);

  const before = await getFamilyDetails(familyId);
  if (dto.endereco) await familyRepository.updateEndereco(familyId, dto.endereco);
  if (dto.construcao) await familyRepository.updateConstrucao(familyId, dto.construcao);
  if (dto.avaliacaoRisco) await familyRepository.updateAvaliacaoRisco(familyId, dto.avaliacaoRisco);

  const after = await getFamilyDetails(familyId);
  const history = await saveHistory(before, after, actor, dto.motivoAlteracao || 'Atualizacao da residencia');
  return { familia: after, historicoAlteracao: history };
}

export async function registerRiskSigns(moradiaId: string, dto: UpdateFamilyDto & { foto?: PhotoDto }, actor?: Actor) {
  await familyRepository.upsertRiskAssessment(moradiaId, dto.avaliacaoRisco || {});
  if (dto.foto) await addPhoto(moradiaId, { ...dto.foto, tipo: 'sinal_risco' }, actor);
  return getFamilyDetails(moradiaId);
}

export async function updateFamilyAggregate(familyId: string, dto: UpdateFamilyDto, actor: Actor) {
  assertCanEdit(actor.profile);
  await assertFamilyCanBeEdited(familyId);

  const before = await getFamilyDetails(familyId);
  const updated = await familyRepository.updateFamilyAggregate(familyId, dto);
  const history = await saveHistory(before, updated, actor, dto.motivoAlteracao || 'Atualizacao de cadastro');

  return { familia: updated, historicoAlteracao: history };
}

export async function addAnimals(familyId: string, animais: AnimalDto[], actor?: Actor) {
  if (!animais.length) throw createHttpError(400, 'animais deve conter ao menos um item');
  animais.forEach((animal, index) => {
    if (!animal.especie) throw createHttpError(400, `animais[${index}].especie e obrigatoria (RN16)`);
  });

  const family = await getFamilyDetails(familyId);
  if (family.moradia.status === 'inativo') throw createHttpError(403, 'Cadastro inativo nao pode receber animais');

  return familyRepository.insertAnimals(familyId, animais);
}

export async function listOutdatedFamilies(referenceDate = new Date()) {
  const cutoffDate = new Date(referenceDate);
  cutoffDate.setMonth(cutoffDate.getMonth() - 12);

  const registros = await familyRepository.findOutdatedFamilies(cutoffDate);
  return { total: registros.length, referencia: cutoffDate.toISOString(), registros };
}

export async function inactivateFamily(familyId: string, actor: Actor, motivo = 'Inativacao de cadastro') {
  assertCanInactivate(actor.profile);
  const family = await getFamilyDetails(familyId);
  if (family.moradia.status === 'inativo') throw createHttpError(409, 'Familia ja esta inativa');
  if (!actor.idProfissional) throw createHttpError(400, 'idProfissional e obrigatorio para registrar historico');

  await familyRepository.updateMoradiaStatus(familyId, 'inativo');
  const history = await familyRepository.insertHistory({
    idMoradia: familyId,
    idProfissional: String(actor.idProfissional),
    entidadeAlterada: 'moradia',
    campoAlterado: 'status',
    valorAnterior: 'ativo',
    valorNovo: 'inativo',
    motivoAlteracao: motivo,
    dataAlteracao: new Date().toISOString()
  });

  return { familia: await getFamilyDetails(familyId), historicoAlteracao: [history] };
}

async function assertFamilyCanBeEdited(familyId: string) {
  const status = await familyRepository.findFamilyStatus(familyId);
  if (!status) throw createHttpError(404, 'Familia nao encontrada');
  if (status === 'inativo') throw createHttpError(403, 'Cadastro inativo nao pode ser editado');
}

function assertAddressStartsRegistration(dto: CreateFamilyDto) {
  if (!dto.moradia || !dto.endereco) throw createHttpError(400, 'Cadastro so pode iniciar com moradia e endereco (RN01)');
}

function assertManualLocationIsJustified(dto: CreateFamilyDto) {
  if (dto.endereco.localizacaoManual && !dto.endereco.justificativaLocalizacaoManual) {
    throw createHttpError(400, 'Localizacao manual exige justificativa ou falha de GPS (RN14)');
  }
}

async function saveHistory(before: unknown, after: unknown, actor: Actor, motivoAlteracao: string): Promise<HistoryEntry[]> {
  const idMoradia = (after as { idMoradia?: string }).idMoradia;
  if (!idMoradia) return [];
  if (!actor.idProfissional) throw createHttpError(400, 'idProfissional e obrigatorio para registrar historico');

  const entries = buildHistoryEntries(before, after, {
    idMoradia,
    idProfissional: String(actor.idProfissional),
    motivoAlteracao
  });

  return familyRepository.insertHistoryMany(entries);
}

function priorityWeight(priority: string): number {
  return { baixa: 1, media: 2, alta: 3, maxima: 4 }[priority] ?? 0;
}
