import { Request, Response } from 'express';
import { getDatabaseConfig } from '../database/supabase.client';
import { sendJson } from '../utils/http';

export function health(req: Request, res: Response): Response {
  return sendJson(res, 200, {
    status: 'ok',
    service: 'GeoRisco WebAPI',
    timestamp: new Date().toISOString(),
    database: getDatabaseConfig()
  });
}
