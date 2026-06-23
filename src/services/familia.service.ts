import {
  Actor,
  AnimalDto,
  AnimalSize,
  AnimalSpecies,
  CreateFamilyDto,
  FamilyFilters,
  HealthDto,
  HistoryEntry,
  MemberDto,
  OfflineOperationDto,
  PhotoDto,
  SyncFamiliesResult,
  SyncFamilyResult,
  SyncOperationResult,
  SyncOperationsDto,
  SyncOperationsResult,
  TransferResidentsDto,
  UpdateFamilyDto,
  VulnerabilityDto
} from '../types/dominio.types';
import { buildHistoryEntries } from '../utils/auditoria.util';
import { calculatePriorityFromPayload, calculatePriorityScoreFromPayload } from '../utils/prioridade.util';
import { createHttpError, HttpError } from '../utils/http.util';
import * as familyRepository from '../repositories/familia.repository';
import { assertCanEdit, assertCanInactivate } from './usuario.service';
import { toAnimalDto, toHealthDto, toPhotoDto, toUpdateFamilyDto } from '../dtos/familia.dto';

const VALID_ANIMAL_SPECIES: AnimalSpecies[] = ['cao', 'gato', 'ave', 'roedor', 'reptil', 'outro'];
const VALID_ANIMAL_SIZES: AnimalSize[] = ['pequeno', 'medio', 'grande', 'nao_aplicavel'];
const SUPPORTED_OFFLINE_OPERATIONS = [
  'atualizar_residencia',
  'atualizar_responsavel',
  'atualizar_familia',
  'registrar_saude',
  'adicionar_animais',
  'adicionar_foto',
  'registrar_sinais_risco'
];
const CRITICAL_OFFLINE_OPERATIONS = ['transferir_moradores', 'inativar_familia'];

// Orquestra regras de negocio do agregado de familia.
// Controllers validam formato; repositories cuidam da persistencia.
export async function createFamilyAggregate(dto: CreateFamilyDto, actor?: Actor) {
  // RN01/RN14 ficam aqui porque sao regra do fluxo, nao detalhe do banco.
  assertAddressStartsRegistration(dto);
  assertManualLocationIsJustified(dto);
 await assertMembersHaveNoActiveResidence(dto);
  return familyRepository.createFamilyAggregate({
    ...dto,
    operadorNome: dto.operadorNome ?? actor?.operadorNome ?? null,
    operadorCpf: dto.operadorCpf ?? actor?.operadorCpf ?? null,
    idProfissional: dto.idProfissional ?? actor?.idProfissional
  });
}

export async function syncOfflineFamilies(dto: { cadastros: CreateFamilyDto[] }, actor?: Actor): Promise<SyncFamiliesResult> {
  // Recebe cadastros feitos offline e tenta salvar um por um, sem derrubar o lote inteiro.
  // Cada item do lote tem resultado proprio para preservar sincronizacao parcial.
  const resultados: SyncFamilyResult[] = [];

  for (const [indice, cadastro] of dto.cadastros.entries()) {
    try {
      // Idempotencia simples: se o offlineId ja existe, devolve o cadastro salvo.
      const existing = cadastro.offlineId ? await familyRepository.findByOfflineId(cadastro.offlineId) : null;
      if (existing) {
        resultados.push({
          indice,
          offlineId: cadastro.offlineId,
          sucesso: true,
          status: 'reutilizado',
          reutilizado: true,
          idMoradia: existing.idMoradia,
          prioridadeEvacuacao: existing.prioridadeEvacuacao,
          erros: []
        });
        continue;
      }

      const created = await createFamilyAggregate(cadastro, actor);
      resultados.push({
        indice,
        offlineId: cadastro.offlineId,
        sucesso: true,
        status: 'sincronizado',
        reutilizado: false,
        idMoradia: created.idMoradia,
        prioridadeEvacuacao: created.prioridadeEvacuacao,
        erros: []
      });
    } catch (error) {
      resultados.push({
        indice,
        offlineId: cadastro.offlineId,
        sucesso: false,
        status: 'erro',
        erros: [error instanceof Error ? error.message : String(error)]
      });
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

export async function syncOfflineOperations(dto: SyncOperationsDto, actor: Actor): Promise<SyncOperationsResult> {
  const resultados: SyncOperationResult[] = [];

  for (const [indice, operacao] of dto.operacoes.entries()) {
    resultados.push(await syncSingleOfflineOperation(indice, operacao, actor));
  }

  const totalSucesso = resultados.filter((item) => item.sucesso).length;
  const totalConflitos = resultados.filter((item) => item.status === 'conflito').length;
  return {
    totalRecebidos: dto.operacoes.length,
    totalSucesso,
    totalFalhas: resultados.length - totalSucesso,
    totalConflitos,
    resultados
  };
}

async function syncSingleOfflineOperation(indice: number, operacao: OfflineOperationDto, actor: Actor): Promise<SyncOperationResult> {
  const base = {
    indice,
    clientMutationId: operacao.clientMutationId,
    tipo: operacao.tipo,
    idMoradia: operacao.idMoradia
  };

  if (!operacao.tipo) {
    return { ...base, sucesso: false, status: 'erro', erros: ['tipo da operacao e obrigatorio'] };
  }

  if (CRITICAL_OFFLINE_OPERATIONS.includes(operacao.tipo)) {
    return {
      ...base,
      sucesso: false,
      status: 'revisao_manual',
      erros: ['Operacao critica deve ser revisada antes de sincronizar']
    };
  }

  if (isUnsupportedOperation(operacao.tipo)) {
    return {
      ...base,
      sucesso: false,
      status: 'nao_suportado',
      erros: [`Tipo de operacao nao suportado: ${operacao.tipo}`]
    };
  }

  try {
    if (!operacao.idMoradia) throw createHttpError(400, 'idMoradia e obrigatorio para sincronizar operacao offline');
    if (operacao.baseVersion !== undefined && (!Number.isInteger(operacao.baseVersion) || operacao.baseVersion <= 0)) {
      throw createHttpError(400, 'baseVersion deve ser um numero inteiro positivo');
    }

    await assertNoVersionConflict(operacao.idMoradia, {
      baseVersion: operacao.baseVersion,
      clientMutationId: operacao.clientMutationId
    });

    const familia = await executeSupportedOfflineOperation(operacao, actor);
    return {
      ...base,
      sucesso: true,
      status: 'sincronizado',
      versaoServidor: familia.versao,
      erros: []
    };
  } catch (error) {
    if (isVersionConflictError(error)) {
      const details = (error as HttpError).details as { versaoServidor?: number } | undefined;
      return {
        ...base,
        sucesso: false,
        status: 'conflito',
        versaoServidor: details?.versaoServidor,
        erros: [error instanceof Error ? error.message : String(error)]
      };
    }

    return {
      ...base,
      sucesso: false,
      status: 'erro',
      erros: [error instanceof Error ? error.message : String(error)]
    };
  }
}

async function executeSupportedOfflineOperation(operacao: OfflineOperationDto, actor: Actor) {
  const payload = operacao.payload || {};
  const metadataPayload = {
    ...payload,
    baseVersion: operacao.baseVersion,
    clientMutationId: operacao.clientMutationId
  };

  switch (operacao.tipo) {
    case 'atualizar_residencia':
      return (await updateResidence(operacao.idMoradia as string, toUpdateFamilyDto(metadataPayload), actor)).familia;
    case 'atualizar_responsavel':
      return (await updateResponsible(operacao.idMoradia as string, toUpdateFamilyDto({
        ...metadataPayload,
        responsavel: payload.responsavel ?? payload
      }), actor)).familia;
    case 'atualizar_familia':
      return (await updateFamilyAggregate(operacao.idMoradia as string, toUpdateFamilyDto(metadataPayload), actor)).familia;
    case 'registrar_saude':
      return (await registerResidentHealth(operacao.idMoradia as string, toHealthDto(payload), actor, metadataPayload)).familia;
    case 'adicionar_animais': {
      const animaisPayload = Array.isArray(payload) ? payload : payload.animais;
      if (!Array.isArray(animaisPayload)) throw createHttpError(400, 'animais deve ser um array');
      await addAnimals(operacao.idMoradia as string, animaisPayload.map(toAnimalDto), actor, metadataPayload);
      return getFamilyDetails(operacao.idMoradia as string);
    }
    case 'adicionar_foto':
      await addPhoto(operacao.idMoradia as string, toPhotoDto(payload), actor, metadataPayload);
      return getFamilyDetails(operacao.idMoradia as string);
    case 'registrar_sinais_risco':
      return registerRiskSigns(operacao.idMoradia as string, {
        ...toUpdateFamilyDto(metadataPayload),
        foto: payload.foto
      }, actor);
    default:
      throw createHttpError(400, `Tipo de operacao nao suportado: ${operacao.tipo}`);
  }
}

export function calculatePriorityFromPayloadService(payload: Partial<CreateFamilyDto>) {
  // Calcula a prioridade antes de salvar, util para o aplicativo mostrar uma pre-classificacao.
  return {
    prioridadeEvacuacao: calculatePriorityFromPayload(payload),
    pontuacaoPrioridade: calculatePriorityScoreFromPayload(payload)
  };
}

export async function listFamilies(filters: FamilyFilters = {}) {
  // Paginacao fica no service para o repository continuar focado em leitura do agregado.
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
  // Centraliza o 404 para todas as rotas que precisam carregar uma familia completa.
  const family = await familyRepository.findFamilyAggregateById(id);
  if (!family) throw createHttpError(404, 'Familia nao encontrada');
  return family;
}

export async function searchFamilies(filters: FamilyFilters, actor?: Actor) {
  // Busca operacional prioriza maior pontuacao para apoiar decisao em campo.
  const registros = await familyRepository.searchFamilyAggregates(filters);
  return {
    total: registros.length,
    registros: registros.sort((a, b) => {
      const byScore = (b.pontuacaoPrioridade ?? 0) - (a.pontuacaoPrioridade ?? 0);
      if (byScore !== 0) return byScore;
      return priorityWeight(b.prioridadeEvacuacao) - priorityWeight(a.prioridadeEvacuacao);
    })
  };
}

export async function getGroupedMapPoints(filters: FamilyFilters = {}) {
  const families = await familyRepository.findMapPoints(filters);
  const semCoordenadas: Array<{ idMoradia: string; responsavel: string }> = [];

  const pontos = families.flatMap((family) => {
    const coordenadas = family.endereco.coordenadas;
    if (!coordenadas) {
      // O mapa nao perde o registro: ele vira alerta operacional para revisao de GPS.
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

export async function registerResidentHealth(familyId: string, dto: HealthDto, actor?: Actor, metadata: UpdateFamilyDto = {}) {
  // Atualiza dados de vulnerabilidade de uma pessoa que ja pertence a familia informada.
  assertHealthPeriods(dto);
  const person = await familyRepository.findPersonInFamily(familyId, dto.pessoaId);
  if (!person) throw createHttpError(404, 'Pessoa nao encontrada na familia informada');

  const vulnerabilidade = await familyRepository.upsertVulnerability(dto.pessoaId, dto);
  const family = await touchAndReloadFamily(familyId, metadata);

  return {
    vulnerabilidade,
    prioridadeEvacuacao: family.prioridadeEvacuacao,
    familia: family
  };
}

export async function addPhoto(familyId: string, dto: PhotoDto, actor?: Actor, metadata: UpdateFamilyDto | false = {}) {
  // Fotos sao vinculadas ao endereco, por isso o endereco da moradia e carregado primeiro.
  const endereco = await familyRepository.findEnderecoByMoradiaId(familyId);
  if (!endereco) throw createHttpError(404, 'Endereco da familia nao encontrado');
  const foto = await familyRepository.insertPhoto(endereco.id, dto);
  if (metadata !== false) await touchAndReloadFamily(familyId, metadata);
  return foto;
}

export async function removePhoto(familyId: string, photoId: string, actor: Actor) {
  // Remocao altera cadastro e respeita as mesmas regras de edicao da familia.
  assertCanEdit(actor.profile);
  await assertFamilyCanBeEdited(familyId);

  try {
    await familyRepository.deletePhotoByFamilyId(familyId, photoId);
  } catch (error) {
    if (error instanceof Error && error.message.includes('Foto nao encontrada')) {
      throw createHttpError(404, error.message);
    }
    throw error;
  }

  await touchAndReloadFamily(familyId);
  return { idFoto: photoId, removida: true };
}

export async function getFamilyHistory(familyId: string, actor: Actor) {
  // Historico e informacao sensivel de auditoria, liberada apenas para quem pode editar.
  assertCanEdit(actor.profile);
  await assertFamilyExists(familyId);
  const historicoAlteracao = await familyRepository.findHistoryByFamilyId(familyId);
  return { total: historicoAlteracao.length, historicoAlteracao };
}

export async function transferResidents(familyId: string, dto: TransferResidentsDto, actor: Actor) {
  // Transferencia altera vinculo, por isso sempre exige usuario autorizado e historico.
  assertCanEdit(actor.profile);
  await assertFamilyCanBeEdited(familyId);

  const idProfissional = dto.idProfissional ?? actor.idProfissional;
  const auditoria = getAuditActor(actor, dto);

  try {
    const resultado = await familyRepository.transferResidentsByChief(familyId, {
      ...dto,
      idProfissional,
      operadorNome: auditoria.operadorNome,
      operadorCpf: auditoria.operadorCpf,
      motivoAlteracao: dto.motivoAlteracao || 'Transferencia de moradores entre moradias'
    });

    const history = await familyRepository.insertHistory({
      idMoradia: familyId,
      idProfissional: idProfissional ? String(idProfissional) : null,
      operadorNome: auditoria.operadorNome,
      operadorCpf: auditoria.operadorCpf,
      entidadeAlterada: 'VINCULO_MORADIA_PESSOA',
      campoAlterado: 'id_moradia',
      valorAnterior: familyId,
      valorNovo: resultado.destino,
      motivoAlteracao: dto.motivoAlteracao || 'Transferencia de moradores entre moradias',
      dataAlteracao: new Date().toISOString(),
      statusVinculo: 'historico'
    });

    return { transferencia: resultado, historicoAlteracao: [history] };
  } catch (error) {
    if (error instanceof Error && (error.message.includes('nao encontrada') || error.message.includes('Informe') || error.message.includes('destino deve'))) {
      throw createHttpError(error.message.includes('nao encontrada') ? 404 : 400, error.message);
    }
    throw error;
  }
}

export async function updateResponsible(familyId: string, dto: UpdateFamilyDto, actor: Actor) {
  // Atualiza pessoa, dados especificos de chefe e vulnerabilidade em um unico fluxo.
  assertCanEdit(actor.profile);
  await assertNoVersionConflict(familyId, dto);
  await assertFamilyCanBeEdited(familyId);

  const before = await getFamilyDetails(familyId);
  const chefe = await familyRepository.findChiefByMoradiaId(familyId);
  if (!chefe) throw createHttpError(404, 'Responsavel da familia nao encontrado');
  const responsavel = dto.responsavel || {};

  if (chefe.id_pessoa) await familyRepository.updatePessoa(String(chefe.id_pessoa), responsavel);
  await familyRepository.updateChefe(String(chefe.id), responsavel);
  if (chefe.id_pessoa && responsavel.vulnerabilidade) await familyRepository.upsertVulnerability(chefe.id_pessoa, responsavel.vulnerabilidade);
  await touchFamilyMetadata(familyId, dto, actor);

  const after = await getFamilyDetails(familyId);
  const history = await saveHistory(before, after, actor, dto.motivoAlteracao || 'Atualizacao do responsavel');
  return { familia: after, historicoAlteracao: history };
}

export async function atualizarMembro(familiaId: string, membroId: string, dto: Partial<MemberDto & { vulnerabilidade: Partial<VulnerabilityDto> }>, ator: Actor) {
  // Atualiza um membro comum garantindo que ele pertence a moradia informada.
  assertCanEdit(ator.profile);
  await assertFamilyCanBeEdited(familiaId);

  const pessoa = await familyRepository.findPersonInFamily(familiaId, membroId);
  if (!pessoa) throw createHttpError(404, 'Membro nao encontrado na familia informada');

  await familyRepository.updatePessoa(membroId, dto);
  if (dto.vulnerabilidade) await familyRepository.upsertVulnerability(membroId, dto.vulnerabilidade);

  const familia = await touchAndReloadFamily(familiaId);
  const membroAtualizado = familia.membros.find((membro) => membro.id === membroId);
  if (!membroAtualizado) throw createHttpError(404, 'Membro atualizado nao encontrado na familia');

  return membroAtualizado;
}

export async function updateResidence(familyId: string, dto: UpdateFamilyDto, actor: Actor) {
  // Atualiza blocos fisicos da moradia e registra diferencas para auditoria.
  assertCanEdit(actor.profile);
  await assertNoVersionConflict(familyId, dto);
  await assertFamilyCanBeEdited(familyId);

  const before = await getFamilyDetails(familyId);
  if (dto.endereco) await familyRepository.updateEndereco(familyId, dto.endereco);
  if (dto.construcao) await familyRepository.updateConstrucao(familyId, dto.construcao);
  if (dto.avaliacaoRisco) await familyRepository.updateAvaliacaoRisco(familyId, dto.avaliacaoRisco);
  await touchFamilyMetadata(familyId, dto, actor);

  const after = await getFamilyDetails(familyId);
  const history = await saveHistory(before, after, actor, dto.motivoAlteracao || 'Atualizacao da residencia');
  return { familia: after, historicoAlteracao: history };
}

export async function registerRiskSigns(moradiaId: string, dto: UpdateFamilyDto & { foto?: PhotoDto }, actor?: Actor) {
  // Sinais de risco atualizam a avaliacao; foto opcional fica apenas como anexo visual.
  await assertNoVersionConflict(moradiaId, dto);
  await familyRepository.upsertRiskAssessment(moradiaId, dto.avaliacaoRisco || {});
  if (dto.foto) await addPhoto(moradiaId, { ...dto.foto, tipo: 'sinal_risco' }, actor, false);
  return touchAndReloadFamily(moradiaId, dto);
}

export async function updateFamilyAggregate(familyId: string, dto: UpdateFamilyDto, actor: Actor) {
  // Atualizacao geral usada quando a tela envia mais de um bloco do cadastro no mesmo request.
  assertCanEdit(actor.profile);
  await assertNoVersionConflict(familyId, dto);
  await assertFamilyCanBeEdited(familyId);

  const before = await getFamilyDetails(familyId);
  const auditoria = getAuditActor(actor, dto);
  const dtoComAuditoria = {
    ...dto,
    operadorNome: auditoria.operadorNome,
    operadorCpf: auditoria.operadorCpf
  };
  const updated = await familyRepository.updateFamilyAggregate(familyId, dtoComAuditoria);
  const history = await saveHistory(before, updated, actor, dto.motivoAlteracao || 'Atualizacao de cadastro');

  return { familia: await touchAndReloadFamily(familyId, dtoComAuditoria, !dto.moradia), historicoAlteracao: history };
}

export async function addAnimals(familyId: string, animais: AnimalDto[], actor?: Actor, metadata: UpdateFamilyDto | false = {}) {
  // Mesmo com validacao no controller, o service protege chamadas internas e testes diretos.
  if (!animais.length) throw createHttpError(400, 'animais deve conter ao menos um item');
  animais.forEach((animal, index) => {
    if (!animal.especie) throw createHttpError(400, `animais[${index}].especie e obrigatoria (RN16)`);
    if (!VALID_ANIMAL_SPECIES.includes(animal.especie)) {
      throw createHttpError(400, `animais[${index}].especie deve ser uma das seguintes: ${VALID_ANIMAL_SPECIES.join(', ')}`);
    }
    if (animal.porte && !VALID_ANIMAL_SIZES.includes(animal.porte)) {
      throw createHttpError(400, `animais[${index}].porte deve ser um dos seguintes: ${VALID_ANIMAL_SIZES.join(', ')}`);
    }
    if (animal.quantidade !== undefined && (!Number.isInteger(animal.quantidade) || animal.quantidade < 1)) {
      throw createHttpError(400, `animais[${index}].quantidade deve ser um inteiro positivo`);
    }
  });

  const family = await getFamilyDetails(familyId);
  if (family.moradia.status === 'inativo') throw createHttpError(403, 'Cadastro inativo nao pode receber animais');

  const inserted = await familyRepository.insertAnimals(familyId, animais);
  if (metadata !== false) await touchAndReloadFamily(familyId, metadata);
  return inserted;
}

export async function listOutdatedFamilies(referenceDate = new Date()) {
  // Considera desatualizado o cadastro sem alteracao registrada nos ultimos 12 meses.
  const cutoffDate = new Date(referenceDate);
  cutoffDate.setMonth(cutoffDate.getMonth() - 12);

  const registros = await familyRepository.findOutdatedFamilies(cutoffDate);
  return { total: registros.length, referencia: cutoffDate.toISOString(), registros };
}

export async function inactivateFamily(familyId: string, actor: Actor, motivo = 'Inativacao de cadastro') {
  // Inativar nao remove dados; apenas troca status e grava trilha de auditoria.
  assertCanInactivate(actor.profile);
  const family = await getFamilyDetails(familyId);
  if (family.moradia.status === 'inativo') throw createHttpError(409, 'Familia ja esta inativa');
  const auditoria = getAuditActor(actor);

  await familyRepository.updateMoradiaStatus(familyId, 'inativo');
  const history = await familyRepository.insertHistory({
    idMoradia: familyId,
    idProfissional: actor.idProfissional ? String(actor.idProfissional) : null,
    operadorNome: auditoria.operadorNome,
    operadorCpf: auditoria.operadorCpf,
    entidadeAlterada: 'moradia',
    campoAlterado: 'status',
    valorAnterior: 'ativo',
    valorNovo: 'inativo',
    motivoAlteracao: motivo,
    dataAlteracao: new Date().toISOString()
  });

  return { familia: await getFamilyDetails(familyId), historicoAlteracao: [history] };
}

export async function reactivateFamily(familyId: string, actor: Actor, motivo = 'Desarquivamento de cadastro') {
  // Desarquivar devolve o cadastro ao fluxo principal e registra a auditoria da reativacao.
  assertCanInactivate(actor.profile);
  const family = await getFamilyDetails(familyId);
  if (family.moradia.status === 'ativo') throw createHttpError(409, 'Familia ja esta ativa');
  const auditoria = getAuditActor(actor);

  await familyRepository.updateMoradiaStatus(familyId, 'ativo');
  const history = await familyRepository.insertHistory({
    idMoradia: familyId,
    idProfissional: actor.idProfissional ? String(actor.idProfissional) : null,
    operadorNome: auditoria.operadorNome,
    operadorCpf: auditoria.operadorCpf,
    entidadeAlterada: 'moradia',
    campoAlterado: 'status',
    valorAnterior: 'inativo',
    valorNovo: 'ativo',
    motivoAlteracao: motivo,
    dataAlteracao: new Date().toISOString()
  });

  return { familia: await getFamilyDetails(familyId), historicoAlteracao: [history] };
}

async function assertFamilyCanBeEdited(familyId: string) {
  // Bloqueia edicoes em cadastro inexistente ou ja inativado.
  const status = await familyRepository.findFamilyStatus(familyId);
  if (!status) throw createHttpError(404, 'Familia nao encontrada');
  if (status === 'inativo') throw createHttpError(403, 'Cadastro inativo nao pode ser editado');
}

async function assertNoVersionConflict(familyId: string, dto: UpdateFamilyDto) {
  if (dto.baseVersion === undefined) return;

  const metadata = await familyRepository.findFamilySyncMetadata(familyId);
  if (!metadata) throw createHttpError(404, 'Familia nao encontrada');

  if (dto.baseVersion < metadata.versao) {
    throw createHttpError(409, 'Conflito de versao: cadastro foi alterado no servidor', {
      codigo: 'CONFLITO_VERSAO',
      versaoCliente: dto.baseVersion,
      versaoServidor: metadata.versao,
      dataAtualizacaoServidor: metadata.dataAtualizacao
    });
  }
}

function isVersionConflictError(error: unknown): boolean {
  return error instanceof HttpError
    && error.statusCode === 409
    && typeof error.details === 'object'
    && error.details !== null
    && (error.details as { codigo?: string }).codigo === 'CONFLITO_VERSAO';
}

function isUnsupportedOperation(tipo: unknown): boolean {
  return typeof tipo === 'string'
    && !SUPPORTED_OFFLINE_OPERATIONS.includes(tipo)
    && !CRITICAL_OFFLINE_OPERATIONS.includes(tipo);
}

async function touchAndReloadFamily(familyId: string, dto: UpdateFamilyDto = {}, shouldTouch = true) {
  if (shouldTouch) {
    await familyRepository.touchMoradiaSyncMetadata(familyId, dto.clientMutationId, {
      operadorNome: dto.operadorNome,
      operadorCpf: dto.operadorCpf
    });
  }
  return getFamilyDetails(familyId);
}

async function touchFamilyMetadata(familyId: string, dto: UpdateFamilyDto, actor?: Actor) {
  const auditoria = getAuditActor(actor, dto);
  await familyRepository.touchMoradiaSyncMetadata(familyId, dto.clientMutationId, auditoria);
}

async function assertFamilyExists(familyId: string) {
  // Usado por consultas protegidas que precisam distinguir 404 de lista vazia.
  const status = await familyRepository.findFamilyStatus(familyId);
  if (!status) throw createHttpError(404, 'Familia nao encontrada');
}

function assertAddressStartsRegistration(dto: CreateFamilyDto) {
  // RN01: a abertura de cadastro precisa nascer com moradia e endereco.
  if (!dto.moradia || !dto.endereco) throw createHttpError(400, 'Cadastro so pode iniciar com moradia e endereco (RN01)');
}

function assertManualLocationIsJustified(dto: CreateFamilyDto) {
  // RN14: se o GPS foi corrigido manualmente, o motivo precisa ficar registrado.
  if (dto.endereco.localizacaoManual && !dto.endereco.justificativaLocalizacaoManual) {
    throw createHttpError(400, 'Localizacao manual exige justificativa ou falha de GPS (RN14)');
  }
}

async function assertMembersHaveNoActiveResidence(dto: CreateFamilyDto) {
  const identifiedPeople = [dto.responsavel, ...dto.membros].filter((person) => person.id);

  for (const person of identifiedPeople) {
    const activeFamilyId = await familyRepository.findActiveFamilyIdByPersonId(String(person.id));
    if (activeFamilyId) {
      throw createHttpError(422, `Pessoa ${person.id} ja esta vinculada a residencia ativa ${activeFamilyId} (RN04)`);
    }
  }
}

function assertHealthPeriods(dto: HealthDto) {
  if (dto.gestante && !dto.periodoGestacional) {
    throw createHttpError(400, 'periodoGestacional e obrigatorio quando gestante=true (RN11)');
  }
  if (dto.lactante && !dto.periodoAmamentacao) {
    throw createHttpError(400, 'periodoAmamentacao e obrigatorio quando lactante=true (RN11)');
  }
}

async function saveHistory(before: unknown, after: unknown, actor: Actor, motivoAlteracao: string): Promise<HistoryEntry[]> {
  const idMoradia = (after as { idMoradia?: string }).idMoradia;
  if (!idMoradia) return [];
  const auditoria = getAuditActor(actor);

  // Auditoria e gerada por diferenca entre o agregado antes/depois.
  const entries = buildHistoryEntries(before, after, {
    idMoradia,
    idProfissional: actor.idProfissional ? String(actor.idProfissional) : null,
    operadorNome: auditoria.operadorNome,
    operadorCpf: auditoria.operadorCpf,
    motivoAlteracao
  });

  return familyRepository.insertHistoryMany(entries);
}

function getAuditActor(actor?: Actor, dto?: UpdateFamilyDto | TransferResidentsDto): Pick<Actor, 'operadorNome' | 'operadorCpf'> {
  return {
    operadorNome: dto && 'operadorNome' in dto && dto.operadorNome !== undefined ? dto.operadorNome : actor?.operadorNome ?? null,
    operadorCpf: dto && 'operadorCpf' in dto && dto.operadorCpf !== undefined ? dto.operadorCpf : actor?.operadorCpf ?? null
  };
}

function priorityWeight(priority: string): number {
  return { baixa: 1, media: 2, alta: 3, maxima: 4 }[priority] ?? 0;
}
