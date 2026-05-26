import { Request } from 'express';
import { Actor } from './dominio.types';

export interface RequestWithActor extends Request {
  actor: Actor;
}

export interface ApiResponse<T> {
  mensagem?: string;
  dados?: T;
  erro?: string;
  detalhes?: unknown;
}
