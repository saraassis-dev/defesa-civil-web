import { Request, Response } from 'express';
import { getSupabaseClient } from '../config/banco.config';
import { getPermissions } from '../services/usuario.service';
import { sendJson } from '../utils/http.util';

export function getUserPermissions(req: Request, res: Response): Response {
  const headerProfile = req.header('x-user-profile');
  const result = getPermissions((req.query.perfil as string | undefined) || headerProfile);
  return sendJson(res, 200, result);
}

export async function identificarAgente(req: Request, res: Response): Promise<Response> {
  try {
    const { nome, cpf } = req.body;

    if (!nome || !cpf) {
      return sendJson(res, 400, { erro: 'Nome e CPF sao obrigatorios!' });
    }

    // Ajuste atual: o cadastro de familia precisa de um profissional real, nao um id mockado.
    const profissional = await buscarOuCriarProfissional(nome.trim(), cpf.trim());

    return sendJson(res, 201, {
      id: profissional.id,
      msg: 'Agente identificado com sucesso!'
    });
  } catch (error) {
    console.error('[Backend] Erro na rota de login:', error);
    return sendJson(res, 500, { erro: 'Erro interno no servidor.' });
  }
}

async function buscarOuCriarProfissional(nome: string, cpf: string) {
  // Ajuste atual: reaproveita CPF existente para manter o id salvo no LocalStorage valido no banco.
  const client: any = getSupabaseClient();

  const { data: existente, error: erroBusca } = await client
    .from('PROFISSIONAL')
    .select('id, nome_completo, cpf, cargo')
    .eq('cpf', cpf)
    .maybeSingle();

  if (erroBusca) throw erroBusca;
  if (existente) return existente;

  const { data: criado, error: erroCriacao } = await client
    .from('PROFISSIONAL')
    .insert({
      nome_completo: nome,
      cpf,
      cargo: 'agente_campo'
    })
    .select('id, nome_completo, cpf, cargo')
    .single();

  if (erroCriacao) throw erroCriacao;
  return criado;
}
