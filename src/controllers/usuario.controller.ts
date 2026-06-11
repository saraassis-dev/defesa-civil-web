import { Request, Response } from 'express';
import { getSupabaseClient } from '../config/banco.config';
import { getPermissions } from '../services/usuario.service';
import { sendJson } from '../utils/http.util';

type UsuarioLogin = {
  id: string | number;
  nome?: string | null;
  nome_completo?: string | null;
  cpf?: string | null;
  cargo?: string | null;
  perfil?: string | null;
  origem: 'PROFISSIONAL' | 'USUARIOS';
};

export function getUserPermissions(req: Request, res: Response): Response {
  const headerProfile = req.header('x-user-profile');
  const result = getPermissions((req.query.perfil as string | undefined) || headerProfile);
  return sendJson(res, 200, result);
}

export async function identificarAgente(req: Request, res: Response): Promise<Response> {
  try {
    const cpf = String(req.body?.cpf ?? '').trim();

    if (!cpf) {
      return sendJson(res, 400, { erro: 'CPF é obrigatório.' });
    }

    const usuario = await buscarUsuarioPorCpf(cpf);

    if (!usuario) {
      return sendJson(res, 404, { erro: 'CPF não cadastrado' });
    }

    const nome = usuario.nome_completo ?? usuario.nome ?? null;
    const perfil = usuario.cargo ?? usuario.perfil ?? 'agente_campo';

    return sendJson(res, 200, {
      id: usuario.id,
      nome,
      cpf: usuario.cpf ?? cpf,
      perfil,
      origem: usuario.origem,
      mensagem: 'Agente identificado com sucesso.'
    });
  } catch (error) {
    console.error('[Backend] Erro ao identificar agente:', error);
    return sendJson(res, 500, { erro: 'Erro interno no servidor ao processar o login.' });
  }
}

async function buscarUsuarioPorCpf(cpf: string): Promise<UsuarioLogin | null> {
  const cpfNormalizado = normalizarCpf(cpf);
  const profissional = await buscarPorCpf('PROFISSIONAL', 'id, cpf, nome_completo, cargo', cpf, cpfNormalizado);
  if (profissional) return { ...profissional, origem: 'PROFISSIONAL' };

  const usuario = await buscarPorCpf('USUARIOS', 'id, cpf, nome, perfil', cpf, cpfNormalizado);
  if (usuario) return { ...usuario, origem: 'USUARIOS' };

  return null;
}

async function buscarPorCpf(tabela: 'PROFISSIONAL' | 'USUARIOS', select: string, cpf: string, cpfNormalizado: string): Promise<Omit<UsuarioLogin, 'origem'> | null> {
  const client: any = getSupabaseClient();
  const tentativas = Array.from(new Set([cpf, cpfNormalizado])).filter(Boolean);

  for (const valor of tentativas) {
    const { data, error } = await client
      .from(tabela)
      .select(select)
      .eq('cpf', valor)
      .maybeSingle();

    if (!error) return data;
    if (isMissingCpfColumn(error)) return null;
    throw new Error(`Erro ao consultar ${tabela}: ${error.message}`);
  }

  return null;
}

function normalizarCpf(cpf: string): string {
  return cpf.replace(/\D/g, '');
}

function isMissingCpfColumn(error: { code?: string; message?: string }): boolean {
  return error.code === '42703' || Boolean(error.message?.includes('cpf'));
}
