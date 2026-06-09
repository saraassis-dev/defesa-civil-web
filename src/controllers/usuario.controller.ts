import { Request, Response } from 'express';
import { getPermissions } from '../services/usuario.service';
import { sendJson } from '../utils/http.util';
import { createClient } from '@supabase/supabase-js'; // Biblioteca oficial do Supabase
import { ProfissionalModel } from '../database/models/georisco.model';

// Inicializa o cliente do Supabase diretamente aqui usando as variáveis do seu arquivo .env
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// 1. Mantém a função de permissões original do grupo
export function getUserPermissions(req: Request, res: Response): Response {
  const headerProfile = req.header('x-user-profile');
  const result = getPermissions((req.query.perfil as string | undefined) || headerProfile);
  return sendJson(res, 200, result);
}

// 2. Função de Identificação CONECTADA AO BANCO REAL DO SUPABASE
export async function identificarAgente(req: Request, res: Response): Promise<Response> {
  try {
    const { nome, cpf } = req.body;

    if (!nome || !cpf) {
      return sendJson(res, 400, { erro: "Nome e CPF são obrigatórios!" });
    }

    console.log(`[Backend] Buscando CPF ${cpf} diretamente no Supabase de produção...`);

    // Busca o profissional na tabela oficial mapeada no arquivo georisco.model.ts
    // Usamos a string minúscula 'profissional' pois o Supabase/Postgres costuma converter para lower case.
    const { data: profissional, error } = await supabase
      .from('PROFISSIONAL')
      .select('id, nome_completo')
      .eq('cpf', cpf.trim())
      .maybeSingle(); // Retorna o objeto ou null de forma limpa se não achar

    if (error) {
      console.error("[Backend] Erro na query do Supabase:", error);
      return sendJson(res, 500, { erro: "Erro ao consultar o banco de dados do Supabase." });
    }

    // Se o CPF não existir na tabela de profissionais da nuvem
    if (!profissional) {
      console.warn(`[Backend] CPF não cadastrado tentou logar: ${cpf}`);
      return sendJson(res, 404, {
        erro: `O profissional com o CPF ${cpf} não está cadastrado no sistema da Defesa Civil. Insira um CPF válido!`
      });
    }

    console.log(`[Backend] Agente autenticado com sucesso! ID Real: ${profissional.id} - ${profissional.nome_completo}`);

    // Devolve o ID REAL do banco de dados para o frontend salvar no LocalStorage
    return sendJson(res, 200, {
      id: profissional.id,
      msg: "Agente identificado com sucesso!"
    });

  } catch (error) {
    console.error("[Backend] Erro crítico no servidor:", error);
    return sendJson(res, 500, { erro: "Erro interno no servidor ao processar o login." });
  }
}