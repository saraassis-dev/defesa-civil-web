import { Request, Response } from 'express';

// Erro HTTP padronizado para o middleware final transformar em JSON.
export class HttpError extends Error {
  statusCode: number;
  details?: unknown;

  constructor(statusCode: number, message: string, details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function sendJson(res: Response, statusCode: number, payload: unknown): Response {
  // Mantem os controllers pequenos e consistentes.
  return res.status(statusCode).json(payload);
}

export async function readJsonBody(req: Request): Promise<unknown> {
  return req.body ?? {};
}

export function createHttpError(statusCode: number, message: string, details?: unknown): HttpError {
  return new HttpError(statusCode, message, details);
}
