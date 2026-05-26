import { Request, Response } from 'express';
import * as familyService from '../services/family.service';
import { readJsonBody, sendJson } from '../utils/http';
import { FamilyFilters, FamilyPayload, HealthPayload, SyncPayload, UpdatePayload } from '../types/family.types';

export async function createFamily(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as FamilyPayload;
  const result = familyService.createFamily(payload);

  return sendJson(res, result.reused ? 200 : 201, {
    mensagem: result.reused ? 'Cadastro offline ja sincronizado anteriormente' : 'Familia cadastrada com sucesso',
    familia: result.family
  });
}

export async function syncFamilies(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as SyncPayload;
  const result = familyService.syncFamilies(payload);
  return sendJson(res, 200, { mensagem: 'Sincronizacao finalizada', resultado: result });
}

export function listFamilies(req: Request, res: Response): Response {
  const result = familyService.listFamilies({
    pagina: req.query.pagina as string | undefined,
    limite: req.query.limite as string | undefined,
    incluirInativos: req.query.incluir_inativos === 'true'
  });

  return sendJson(res, 200, result);
}

export function searchFamilies(req: Request, res: Response): Response {
  const result = familyService.searchFamilies({
    nome: req.query.nome as string | undefined,
    setorRisco: (req.query.setor_risco || req.query.setorRisco) as string | undefined,
    vulnerabilidade: req.query.vulnerabilidade as string | undefined,
    prioridade: req.query.prioridade as FamilyFilters['prioridade']
  });

  return sendJson(res, 200, result);
}

export function getMapPoints(req: Request, res: Response): Response {
  const result = familyService.getMapPoints({
    bairro: req.query.bairro as string | undefined,
    setorRisco: req.query.setorRisco as string | undefined,
    perfilVulnerabilidade: req.query.perfilVulnerabilidade as string | undefined
  });

  return sendJson(res, 200, result);
}

export async function registerHealth(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as HealthPayload;
  const result = familyService.registerHealth(req.params.id, payload);

  return sendJson(res, 201, {
    mensagem: 'Vulnerabilidade registrada com sucesso',
    familia: result.family,
    vulnerabilidade: result.vulnerabilidade
  });
}

export async function updateFamily(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as UpdatePayload;
  const result = familyService.updateFamily(req.params.id, payload);

  return sendJson(res, 200, {
    mensagem: 'Cadastro atualizado com sucesso',
    familia: result.family,
    historicoAlteracao: result.history
  });
}

export async function inactivateFamily(req: Request, res: Response): Promise<Response> {
  const payload = await readJsonBody(req) as UpdatePayload;
  const result = familyService.inactivateFamily(req.params.id, payload);

  return sendJson(res, 200, {
    mensagem: 'Cadastro inativado com sucesso',
    familia: result.family,
    historicoAlteracao: result.history
  });
}
