import { Request, Response } from 'express';
import { getDatabaseConfig } from '../config/banco.config';
import { sendJson } from '../utils/http.util';

// Endpoint simples de saude: confirma que a API responde e mostra a configuracao de banco detectada.
export function health(req: Request, res: Response): Response {
  return sendJson(res, 200, {
    status: 'ok',
    service: 'GeoRisco WebAPI',
    timestamp: new Date().toISOString(),
    database: getDatabaseConfig()
  });
}
