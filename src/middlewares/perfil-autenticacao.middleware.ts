import { NextFunction, Request, Response } from 'express';
import { Actor, UserProfile } from '../types/dominio.types';

const profiles: UserProfile[] = ['agente_campo', 'analista', 'gestor'];

// Middleware de autenticacao simplificada do prototipo.
// Ele nao valida token; apenas transforma header/query em um "actor" usado pelas permissoes.
export function authProfileMiddleware(req: Request, res: Response, next: NextFunction) {
  const rawProfile = req.header('x-user-profile') || req.query.perfil || 'agente_campo';
  const profile = normalizeProfile(String(rawProfile));
  const rawProfessionalId = req.header('x-profissional-id') || req.query.idProfissional || req.query.id_profissional;
  const idProfissional = profile === 'agente_campo' ? undefined : rawProfessionalId ? Number(rawProfessionalId) : undefined;
  const operadorNome = req.header('x-operador-nome') || req.query.operadorNome || req.query.operador_nome;
  const operadorCpf = req.header('x-operador-cpf') || req.query.operadorCpf || req.query.operador_cpf;

  // Enquanto nao ha auth real, o perfil vem do header/query para testar RN10.
  (req as Request & { actor: Actor }).actor = {
    profile,
    idProfissional,
    operadorNome: operadorNome ? String(operadorNome) : null,
    operadorCpf: operadorCpf ? String(operadorCpf) : null
  };

  next();
}

// Aceita apelidos usados pelo front/testes e cai para agente_campo em caso desconhecido.
export function normalizeProfile(profile: string): UserProfile {
  const normalized = profile === 'agente' ? 'agente_campo' : profile;
  if (profiles.includes(normalized as UserProfile)) return normalized as UserProfile;
  return 'agente_campo';
}
