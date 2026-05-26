import { Request, Response } from 'express';
import { getPermissions } from '../services/user.service';
import { sendJson } from '../utils/http';

export function getUserPermissions(req: Request, res: Response): Response {
  const headerProfile = req.header('x-user-profile');
  const result = getPermissions((req.query.perfil as string | undefined) || headerProfile);
  return sendJson(res, 200, result);
}
