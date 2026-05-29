import { getSupabaseClient } from '../config/banco.config';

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
