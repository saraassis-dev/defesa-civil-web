import { NextFunction, Request, Response } from 'express';

// Envolve controllers async para que erros rejeitados por Promise cheguem ao errorHandler.
// Sem isso, seria necessario colocar try/catch repetido em cada rota.
export function asyncHandler(handler: (req: Request, res: Response, next: NextFunction) => Promise<unknown>) {
  return (req: Request, res: Response, next: NextFunction) => {
    handler(req, res, next).catch(next);
  };
}
