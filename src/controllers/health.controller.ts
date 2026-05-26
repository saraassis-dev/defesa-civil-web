import { Request, Response } from 'express';
import { getDatabaseConfig } from '../config/database';
import { sendJson } from '../utils/http';

export function health(req: Request, res: Response): Response {
  return sendJson(res, 200, {
    status: 'ok',
    service: 'GeoRisco WebAPI',
    database: getDatabaseConfig()
  });
}
