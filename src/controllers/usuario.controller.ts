import { Request, Response } from 'express';
import { getPermissions } from '../services/usuario.service';
import { sendJson } from '../utils/http.util';

// 1. Mantém a função de permissões que já existia
export function getUserPermissions(req: Request, res: Response): Response {
  const headerProfile = req.header('x-user-profile');
  const result = getPermissions((req.query.perfil as string | undefined) || headerProfile);
  return sendJson(res, 200, result);
}

// 2. Nova função simulada (Mock) para o seu teste passar sem precisar do banco ligado
export async function identificarAgente(req: Request, res: Response): Promise<Response> {
  try {
    const { nome, cpf } = req.body;

    if (!nome || !cpf) {
      return sendJson(res, 400, { erro: "Nome e CPF são obrigatórios!" });
    }

    // Como o backend não tem Supabase configurado ainda, geramos um ID numérico aleatório
    // para simular o comportamento do banco criando um usuário novo.
    const idSimulado = Math.floor(Math.random() * 9000) + 1000; 

    console.log(`[Backend Mock] Agente identificado: ${nome} - CPF: ${cpf}. Gerando ID: ${idSimulado}`);

    // Devolve o ID exatamente no formato que o frontend espera receber
    return sendJson(res, 201, { 
      id: idSimulado, 
      msg: "Agente identificado com sucesso (Modo Simulado)!" 
    });

  } catch (error) {
    console.error("[Backend] Erro na rota de login:", error);
    return sendJson(res, 500, { erro: "Erro interno no servidor." });
  }
}