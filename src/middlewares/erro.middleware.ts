import { NextFunction, Request, Response } from 'express';
import { HttpError, sendJson } from '../utils/http.util';

// Resposta padrao quando nenhuma rota cadastrada atende a URL chamada.
export function notFoundHandler(req: Request, res: Response) {
  return sendJson(res, 404, {
    erro: 'Rota nao encontrada',
    metodo: req.method,
    rota: req.path
  });
}

// Ultima barreira de erro da API.
// Controllers/services lancam HttpError; erros inesperados caem como 500.
export function errorHandler(error: HttpError, req: Request, res: Response, next: NextFunction) {
  if (res.headersSent) return next(error);

  return sendJson(res, error.statusCode || 500, {
    erro: error.message || 'Erro interno do servidor',
    detalhes: error.details || undefined
  });
}
