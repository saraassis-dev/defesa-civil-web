import { Request, Response } from 'express';
import { toReportFilters, validateReportFilters } from '../dtos/relatorio.dto';
import { generateReportCsv } from '../services/relatorio.service';
import { Actor } from '../types/dominio.types';
import { createHttpError } from '../utils/http.util';

// Gera o CSV de familias filtradas.
// Valida filtros antes do service para devolver erro 400 claro ao consumidor da API.
export async function exportReport(req: Request, res: Response): Promise<Response> {
  const errors = validateReportFilters(req.query as Record<string, any>);
  if (errors.length) throw createHttpError(400, 'Filtros invalidos', errors);

  const csv = await generateReportCsv(toReportFilters(req.query as Record<string, any>), getActor(req));

  // Headers de download usados pelo navegador para baixar o arquivo CSV automaticamente.
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="relatorio-familias-2026.csv"');
  return res.status(200).send(csv);
}

// Recupera o perfil normalizado criado pelo middleware de autenticacao simplificada.
function getActor(req: Request): Actor {
  return (req as Request & { actor?: Actor }).actor || { profile: 'agente_campo' };
}
