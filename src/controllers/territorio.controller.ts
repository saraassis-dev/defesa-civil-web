import { Request, Response } from 'express';
import { getTerritorySummary as getSummary } from '../services/territorio.service';
import { sendJson } from '../utils/http.util';

// Controller fino: pega o id da rota e delega a montagem do resumo ao service.
export async function getTerritorySummary(req: Request, res: Response): Promise<Response> {
  const resumo = await getSummary(req.params.id);
  return sendJson(res, 200, { resumo });
}
