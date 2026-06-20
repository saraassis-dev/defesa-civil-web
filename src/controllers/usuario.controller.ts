import { Request, Response } from 'express';
import { getPermissions } from '../services/usuario.service';
import { sendJson } from '../utils/http.util';

export function getUserPermissions(req: Request, res: Response): Response {
  const headerProfile = req.header('x-user-profile');
  const result = getPermissions((req.query.perfil as string | undefined) || headerProfile);
  return sendJson(res, 200, result);
}

export async function identificarAgente(req: Request, res: Response): Promise<Response> {
  const nome = String(req.body?.nome ?? req.body?.nomeCompleto ?? req.body?.nome_completo ?? '').trim();
  const cpf = String(req.body?.cpf ?? '').trim();

  return sendJson(res, 200, {
    nome,
    cpf,
    perfil: 'agente_campo',
    origem: 'entrada_livre',
    mensagem: 'Operador identificado para auditoria.'
  });
}
