import { Request, Response } from 'express';
import { toReportFilters } from '../dtos/relatorio.dto';
import { generateReportCsv } from '../services/relatorio.service';
import { Actor } from '../types/dominio.types';

export async function exportReport(req: Request, res: Response): Promise<Response> {
  const csv = await generateReportCsv(toReportFilters(req.query as Record<string, any>), getActor(req));

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="familias.csv"');
  return res.status(200).send(csv);
}

function getActor(req: Request): Actor {
  return (req as Request & { actor?: Actor }).actor || { profile: 'agente_campo' };
}
