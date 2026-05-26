import { getSupabaseClient } from '../database/supabase.client';

export async function findProfessionalById(id: string | number) {
  const client: any = getSupabaseClient();
  const { data, error } = await client
    .from('profissional')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw new Error(`Erro ao buscar profissional no Supabase: ${error.message}`);
  return data;
}
