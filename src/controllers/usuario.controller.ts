import { Request, Response } from 'express';
import { getPermissions } from '../services/usuario.service';
import { sendJson } from '../utils/http.util';

export function getUserPermissions(req: Request, res: Response): Response {
  const headerProfile = req.header('x-user-profile');
  const result = getPermissions((req.query.perfil as string | undefined) || headerProfile);
  return sendJson(res, 200, result);
}
