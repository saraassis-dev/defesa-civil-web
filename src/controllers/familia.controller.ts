import { Request, Response } from 'express';
import {
  toAnimalDto,
  toCreateFamilyDto,
  toFamilyFilters,
  toHealthDto,
  toPhotoDto,
  toSyncFamiliesDto,
  toSyncOperationsDto,
  toUpdateFamilyDto,
  validateAnimalDto,
  validateFamilyFilters,
  validateCreateFamilyDto,
  validateHealthDto,
  validatePhotoDto,
  validateSyncFamiliesDto,
  validateSyncOperationsDto,
  validateUpdateFamilyDto
} from '../dtos/familia.dto';
import { parseOptionalDate, requirePositiveId } from '../dtos/comum.dto';
import * as familyService from '../services/familia.service';
import { Actor, SyncFamilyResult } from '../types/dominio.types';
import { createHttpError, readJsonBody, sendJson } from '../utils/http.util';

// Cria uma familia completa, validando o agregado minimo antes de persistir.
export async function createFamily(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const errors = validateCreateFamilyDto(payload);
  if (errors.length) throw createHttpError(400, 'Dados invalidos para cadastro de familia', errors);

  // Controller so valida entrada e entrega para o service; regra de negocio fica fora daqui.
  const familia = await familyService.createFamilyAggregate(toCreateFamilyDto(payload), getActor(req));
  return sendJson(res, 201, { mensagem: 'Familia cadastrada com sucesso', familia });
}

// Recebe varios cadastros feitos offline e permite sucesso parcial no lote.
export async function syncFamilies(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const errors = validateSyncFamiliesDto(payload);
  if (errors.length) throw createHttpError(400, 'Dados invalidos para sincronizacao', errors);

  const resultados: SyncFamilyResult[] = [];
  for (const [index, cadastro] of payload.cadastros.entries()) {
    // Na sincronizacao offline uma falha nao deve derrubar o lote inteiro.
    const cadastroErrors = validateCreateFamilyDto(cadastro);
    if (cadastroErrors.length) {
      resultados.push({
        indice: index,
        offlineId: getRawOfflineId(cadastro),
        sucesso: false,
        status: 'erro',
        erros: cadastroErrors
      });
      continue;
    }
  }

  if (resultados.length) {
    const validEntries = payload.cadastros
      .map((cadastro: Record<string, any>, index: number) => ({ cadastro, index }))
      .filter(({ cadastro }: { cadastro: Record<string, any> }) => validateCreateFamilyDto(cadastro).length === 0);
    const synced = await familyService.syncOfflineFamilies({
      cadastros: validEntries.map(({ cadastro }: { cadastro: Record<string, any> }) => toCreateFamilyDto(cadastro))
    }, getActor(req));
    const syncedResults = synced.resultados.map((result) => ({
      ...result,
      indice: validEntries[result.indice]?.index ?? result.indice
    }));
    const mergedResults = [...syncedResults, ...resultados].sort((a, b) => a.indice - b.indice);

    return sendJson(res, 200, {
      mensagem: 'Sincronizacao finalizada com falhas parciais',
      resultado: {
        totalRecebidos: payload.cadastros.length,
        totalSucesso: synced.totalSucesso,
        totalFalhas: resultados.length + synced.totalFalhas,
        resultados: mergedResults
      }
    });
  }

  const resultado = await familyService.syncOfflineFamilies(toSyncFamiliesDto(payload), getActor(req));
  return sendJson(res, 200, { mensagem: 'Sincronizacao finalizada', resultado });
}

export async function syncOperations(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const errors = validateSyncOperationsDto(payload);
  if (errors.length) throw createHttpError(400, 'Dados invalidos para sincronizacao de operacoes', errors);

  const resultado = await familyService.syncOfflineOperations(toSyncOperationsDto(payload), getActor(req, payload));
  return sendJson(res, 200, { mensagem: 'Sincronizacao de operacoes finalizada', resultado });
}

// Calcula a prioridade de evacuacao sem salvar dados no banco.
export async function calculatePriority(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const grauRisco = payload.grauRisco ?? payload.grau_risco
    ?? payload.construcao?.grauRisco ?? payload.construcao?.grau_risco;
  const membros = payload.membros ?? payload.moradores;

  if (grauRisco !== undefined && !['R1', 'R3', 'R4'].includes(String(grauRisco).toUpperCase())) {
    throw createHttpError(400, 'grauRisco deve ser R1, R3 ou R4');
  }
  if (membros !== undefined && !Array.isArray(membros)) {
    throw createHttpError(400, 'membros ou moradores deve ser um array');
  }

  // Esse endpoint aceita um payload menor que o cadastro completo.
  // Por isso montamos apenas o pedaco usado no calculo.
  const dto = buildPriorityPayload(payload);
  return sendJson(res, 200, familyService.calculatePriorityFromPayloadService(dto as any));
}

// Lista familias paginadas, aplicando filtros simples de consulta.
export async function listFamilies(req: Request, res: Response): Promise<Response> {
  validateFiltersOrThrow(req.query as Record<string, any>);
  const result = await familyService.listFamilies(toFamilyFilters(req.query as Record<string, any>));
  return sendJson(res, 200, result);
}

// Busca uma familia pelo id da moradia e devolve o agregado completo.
export async function getFamilyById(req: Request, res: Response): Promise<Response> {
  const familia = await familyService.getFamilyDetails(requirePositiveId(req.params.id));
  return sendJson(res, 200, { familia });
}

// Busca operacional, com resultado ordenado por prioridade no service.
export async function searchFamilies(req: Request, res: Response): Promise<Response> {
  validateFiltersOrThrow(req.query as Record<string, any>);
  const result = await familyService.searchFamilies(toFamilyFilters(req.query as Record<string, any>), getActor(req));
  return sendJson(res, 200, result);
}

// Retorna os pontos que o mapa do front usa para desenhar familias georreferenciadas.
export async function getMapPoints(req: Request, res: Response): Promise<Response> {
  validateFiltersOrThrow(req.query as Record<string, any>);
  const result = await familyService.getGroupedMapPoints(toFamilyFilters(req.query as Record<string, any>));
  return sendJson(res, 200, result);
}

// Registra ou atualiza vulnerabilidades de saude de uma pessoa da familia.
export async function registerHealth(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const errors = validateHealthDto(payload);
  if (errors.length) throw createHttpError(400, 'Dados invalidos para registro de saude', errors);

  const result = await familyService.registerResidentHealth(requirePositiveId(req.params.id), toHealthDto(payload), getActor(req));
  return sendJson(res, 201, { mensagem: 'Vulnerabilidade registrada com sucesso', ...result });
}

// Adiciona uma foto associada ao endereco da moradia.
export async function addFamilyPhoto(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const errors = validatePhotoDto(payload);
  if (errors.length) throw createHttpError(400, 'Dados invalidos para foto', errors);

  const foto = await familyService.addPhoto(requirePositiveId(req.params.id), toPhotoDto(payload), getActor(req));
  return sendJson(res, 201, { mensagem: 'Foto cadastrada com sucesso', foto });
}

// Remove uma foto existente, respeitando permissao e status do cadastro.
export async function removeFamilyPhoto(req: Request, res: Response): Promise<Response> {
  const result = await familyService.removePhoto(requirePositiveId(req.params.id), requirePositiveId(req.params.fotoId, 'fotoId'), getActor(req));
  return sendJson(res, 200, { mensagem: 'Foto removida do cadastro', ...result });
}

// Consulta o historico de alteracoes auditadas de uma familia.
export async function getFamilyHistory(req: Request, res: Response): Promise<Response> {
  const result = await familyService.getFamilyHistory(requirePositiveId(req.params.id), getActor(req));
  return sendJson(res, 200, result);
}

// Transfere moradores para outra moradia ou para o chefe de outra moradia.
export async function transferResidents(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const idMoradiaDestino = payload.idMoradiaDestino ?? payload.id_moradia_destino;
  const idChefeDestino = payload.idChefeDestino ?? payload.id_chefe_destino;
  if (!idMoradiaDestino && !idChefeDestino) {
    throw createHttpError(400, 'Informe idMoradiaDestino ou idChefeDestino para transferir moradores');
  }

  const actor = getActor(req, payload);
  const result = await familyService.transferResidents(requirePositiveId(req.params.id), {
    idMoradiaDestino: idMoradiaDestino ? String(idMoradiaDestino) : undefined,
    idChefeDestino: idChefeDestino ? String(idChefeDestino) : undefined,
    idProfissional: actor.idProfissional,
    motivoAlteracao: payload.motivoAlteracao ?? payload.motivo_alteracao
  }, actor);

  return sendJson(res, 200, { mensagem: 'Moradores transferidos com sucesso', ...result });
}

// Atualiza apenas os dados do responsavel/chefe da familia.
export async function updateResponsible(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const metadataFields = new Set([
    'idProfissional',
    'id_profissional',
    'baseVersion',
    'base_version',
    'clientMutationId',
    'client_mutation_id',
    'motivoAlteracao',
    'motivo_alteracao'
  ]);
  if (!Object.keys(payload).some((field) => !metadataFields.has(field))) {
    throw createHttpError(400, 'Informe ao menos um dado do responsavel para atualizacao');
  }

  const updatePayload = {
    idProfissional: payload.idProfissional ?? payload.id_profissional,
    baseVersion: payload.baseVersion ?? payload.base_version,
    clientMutationId: payload.clientMutationId ?? payload.client_mutation_id,
    motivoAlteracao: payload.motivoAlteracao ?? payload.motivo_alteracao,
    responsavel: payload
  };
  const errors = validateUpdateFamilyDto(updatePayload);
  if (errors.length) throw createHttpError(400, 'Dados invalidos para atualizacao do responsavel', errors);

  const result = await familyService.updateResponsible(requirePositiveId(req.params.id), toUpdateFamilyDto(updatePayload), getActor(req, payload));
  return sendJson(res, 200, { mensagem: 'Responsavel atualizado com sucesso', ...result });
}

// Atualiza um membro especifico da familia a partir do body plano usado pelo front.
export async function updateMember(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const payloadAtualizacao = {
    membros: [{
      ...payload,
      id: req.params.membroId
    }]
  };
  const errors = validateUpdateFamilyDto(payloadAtualizacao);
  if (errors.length) throw createHttpError(400, 'Dados invalidos para atualizacao do membro', errors);

  const membro = toUpdateFamilyDto(payloadAtualizacao).membros?.[0] ?? {};
  const membroAtualizado = await familyService.atualizarMembro(
    requirePositiveId(req.params.id),
    requirePositiveId(req.params.membroId, 'membroId'),
    membro,
    getActor(req, payload)
  );

  return sendJson(res, 200, { mensagem: 'Membro atualizado com sucesso', membro: membroAtualizado });
}

// Atualiza dados da residencia: endereco, construcao e avaliacao de risco.
export async function updateResidence(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  assertHasUpdateBlock(payload, ['endereco', 'construcao', 'avaliacaoRisco', 'avaliacao_risco'], 'residencia');
  validateUpdateOrThrow(payload, 'Dados invalidos para atualizacao da residencia');
  const result = await familyService.updateResidence(requirePositiveId(req.params.id), toUpdateFamilyDto(payload), getActor(req, payload));
  return sendJson(res, 200, { mensagem: 'Residencia atualizada com sucesso', ...result });
}

// Registra sinais observados no imovel, com foto opcional.
export async function registerRiskSigns(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  assertHasUpdateBlock(payload, ['avaliacaoRisco', 'avaliacao_risco', 'construcao', 'foto'], 'sinais de risco');
  validateUpdateOrThrow(payload, 'Dados invalidos para registro de sinais de risco');
  const familia = await familyService.registerRiskSigns(requirePositiveId(req.params.id), {
    ...toUpdateFamilyDto(payload),
    foto: payload.foto
  }, getActor(req));
  return sendJson(res, 201, { mensagem: 'Sinais de risco registrados com sucesso', familia });
}

// Atualiza partes variadas do agregado de familia em uma unica chamada.
export async function updateFamily(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  assertHasUpdateBlock(
    payload,
    ['moradia', 'endereco', 'construcao', 'avaliacaoRisco', 'avaliacao_risco', 'responsavel', 'membros'],
    'cadastro'
  );
  validateUpdateOrThrow(payload, 'Dados invalidos para atualizacao do cadastro');
  const result = await familyService.updateFamilyAggregate(requirePositiveId(req.params.id), toUpdateFamilyDto(payload), getActor(req, payload));
  return sendJson(res, 200, { mensagem: 'Cadastro atualizado com sucesso', ...result });
}

// Registra animais domesticos ligados a uma moradia para apoiar planejamento de resgate.
export async function addAnimals(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const animaisPayload = Array.isArray(payload) ? payload : payload.animais;
  if (!Array.isArray(animaisPayload)) throw createHttpError(400, 'animais deve ser um array');
  const errors = animaisPayload.flatMap((animal, index) => validateAnimalDto(animal).map((error) => `animais[${index}]: ${error}`));
  if (errors.length) throw createHttpError(400, 'Dados invalidos para animais', errors);

  const animais = await familyService.addAnimals(requirePositiveId(req.params.id), animaisPayload.map(toAnimalDto), getActor(req));
  return sendJson(res, 201, { mensagem: 'Animais cadastrados com sucesso', animais });
}

// Lista cadastros que precisam de revisao por estarem antigos.
export async function listOutdatedFamilies(req: Request, res: Response): Promise<Response> {
  const referenceDate = parseOptionalDate(req.query.data_referencia) ?? new Date();
  const result = await familyService.listOutdatedFamilies(referenceDate);
  return sendJson(res, 200, result);
}

// Inativa a familia sem apagar os dados, mantendo historico de auditoria.
export async function inactivateFamily(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const actor = getActor(req);
  if (actor.profile !== 'agente_campo') {
    actor.idProfissional = actor.idProfissional ?? Number(payload.idProfissional ?? payload.id_profissional);
  }

  const result = await familyService.inactivateFamily(requirePositiveId(req.params.id), actor, payload.motivoAlteracao ?? payload.motivo_alteracao);
  return sendJson(res, 200, { mensagem: 'Cadastro inativado com sucesso', ...result });
}

// Reativa um cadastro arquivado, mantendo o registro de auditoria.
export async function reactivateFamily(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as Record<string, any>;
  const actor = getActor(req);
  if (actor.profile !== 'agente_campo') {
    actor.idProfissional = actor.idProfissional ?? Number(payload.idProfissional ?? payload.id_profissional);
  }

  const result = await familyService.reactivateFamily(requirePositiveId(req.params.id), actor, payload.motivoAlteracao ?? payload.motivo_alteracao);
  return sendJson(res, 200, { mensagem: 'Cadastro desarquivado com sucesso', ...result });
}

// Centraliza a validacao dos filtros usados por listagem, busca, mapa e relatorio.
function validateFiltersOrThrow(query: Record<string, any>) {
  const errors = validateFamilyFilters(query);
  if (errors.length) throw createHttpError(400, 'Filtros invalidos', errors);
}

// Converte erros de validacao dos DTOs em erro HTTP 400 padronizado.
function validateUpdateOrThrow(payload: unknown, message: string) {
  const errors = validateUpdateFamilyDto(payload);
  if (errors.length) throw createHttpError(400, message, errors);
}

function assertHasUpdateBlock(payload: Record<string, any>, fields: string[], resource: string) {
  if (!fields.some((field) => payload[field] !== undefined)) {
    throw createHttpError(400, `Informe ao menos um bloco de ${resource} para atualizacao`);
  }
}

// Monta o "ator" da acao, ou seja, quem esta fazendo a requisicao.
function getActor(req: Request, payload: Record<string, any> = {}): Actor {
  const actor = (req as Request & { actor?: Actor }).actor || { profile: 'agente_campo' as const };
  const operador = payload.operador && typeof payload.operador === 'object' ? payload.operador : {};
  const idProfissional = actor.profile === 'agente_campo'
    ? undefined
    : actor.idProfissional ?? (payload.idProfissional ? Number(payload.idProfissional) : payload.id_profissional ? Number(payload.id_profissional) : undefined);

  return {
    ...actor,
    // Em prototipo, o id do profissional pode vir no header, query ou body.
    idProfissional,
    operadorNome: actor.operadorNome ?? payload.operadorNome ?? payload.operador_nome ?? operador.nome ?? null,
    operadorCpf: actor.operadorCpf ?? payload.operadorCpf ?? payload.operador_cpf ?? operador.cpf ?? null
  };
}

function getRawOfflineId(payload: unknown): string | undefined {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return undefined;
  const body = payload as Record<string, any>;
  return body.offlineId ?? body.offline_id;
}

// Extrai apenas os campos necessarios para calculo de prioridade.
function buildPriorityPayload(payload: Record<string, any>) {
  const membros = payload.membros ?? payload.moradores ?? [];

  return {
    construcao: {
      grauRisco: payload.grauRisco ?? payload.grau_risco ?? payload.construcao?.grauRisco ?? payload.construcao?.grau_risco
    },
    responsavel: {
      dataNascimento: payload.responsavel?.dataNascimento ?? payload.responsavel?.data_nascimento,
      vulnerabilidade: payload.responsavel?.vulnerabilidade ?? payload.vulnerabilidade
    },
    membros: Array.isArray(membros) ? membros.map((membro) => ({
      dataNascimento: membro.dataNascimento ?? membro.data_nascimento,
      vulnerabilidade: membro.vulnerabilidade ?? membro
    })) : []
  };
}
