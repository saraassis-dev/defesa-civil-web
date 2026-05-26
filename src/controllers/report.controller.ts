import { Request, Response } from 'express';
import { exportFamiliesCsv } from '../services/report.service';

export function exportReport(req: Request, res: Response): Response {
  const csv = exportFamiliesCsv(req.query.perfil as string | undefined);

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="familias.csv"');
  return res.status(200).send(csv);
}
