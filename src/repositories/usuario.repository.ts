import { getSupabaseClient } from '../config/banco.config';

// Busca o profissional cadastrado no Supabase pelo id usado nas rotas/auditoria.
export async function findProfessionalById(id: string | number) {
  const client: any = getSupabaseClient();
  const { data, error } = await client
    .from('PROFISSIONAL')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw new Error(`Erro ao buscar profissional no Supabase: ${error.message}`);
  return data;
}
