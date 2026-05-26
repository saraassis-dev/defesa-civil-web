import { Request, Response } from 'express';
import { getPermissions } from '../services/user.service';
import { sendJson } from '../utils/http';

export function getUserPermissions(req: Request, res: Response): Response {
  const result = getPermissions(req.query.perfil as string | undefined);
  return sendJson(res, 200, result);
}
