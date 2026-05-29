import { Request, Response } from 'express';
import { validateFamilyFilters } from '../dtos/familia.dto';
import { toReportFilters } from '../dtos/relatorio.dto';
import { generateReportCsv } from '../services/relatorio.service';
import { Actor } from '../types/dominio.types';
import { createHttpError } from '../utils/http.util';

export async function exportReport(req: Request, res: Response): Promise<Response> {
  const errors = validateFamilyFilters(req.query as Record<string, any>);
  if (errors.length) throw createHttpError(400, 'Filtros invalidos', errors);

  const csv = await generateReportCsv(toReportFilters(req.query as Record<string, any>), getActor(req));

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="familias.csv"');
  return res.status(200).send(csv);
}

function getActor(req: Request): Actor {
  return (req as Request & { actor?: Actor }).actor || { profile: 'agente_campo' };
}
