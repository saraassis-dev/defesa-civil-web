import { Request, Response } from 'express';
import { getTerritorySummary as getSummary } from '../services/territory.service';
import { sendJson } from '../utils/http';

export async function getTerritorySummary(req: Request, res: Response): Promise<Response> {
  const resumo = await getSummary(req.params.id);
  return sendJson(res, 200, { resumo });
}
