import { Request } from 'express';
import { Actor } from './dominio.types';

// Request enriquecida pelo middleware de perfil.
export interface RequestWithActor extends Request {
  actor: Actor;
}

// Envelope padrao para respostas JSON da API.
export interface ApiResponse<T> {
  mensagem?: string;
  dados?: T;
  erro?: string;
  detalhes?: unknown;
}
