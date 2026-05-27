import { Request, Response } from 'express';
import { exportFamiliesCsv } from '../services/report.service';

export async function exportReport(req: Request, res: Response): Promise<Response> {
  const csv = await exportFamiliesCsv(req.query.perfil as string | undefined);

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="familias.csv"');
  return res.status(200).send(csv);
}
