import { createClient, SupabaseClient } from '@supabase/supabase-js';
 
let supabaseClient: SupabaseClient | null = null;

function ensureSupabaseEnvironment(): { url: string; key: string } {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  // Regra de arquitetura: sem credenciais do Supabase, a aplicacao nao inicia.
  // Nao existe persistencia em memoria nem modo degradado para producao.
  if (!url || !key) {
    throw new Error(
      'Supabase obrigatorio: configure SUPABASE_URL e SUPABASE_ANON_KEY para iniciar a API.'
    );
  }

  return { url, key };
}
 
export function getSupabaseClient(): SupabaseClient {
  if (supabaseClient) return supabaseClient;

  const { url, key } = ensureSupabaseEnvironment();

  console.log('Banco de dados Supabase configurado');
 
  supabaseClient = createClient(url, key);
  return supabaseClient;
}
 
export function getDatabaseConfig() {
  ensureSupabaseEnvironment();

  return {
    provider: 'supabase',
    supabaseRequired: true
  };
}
 
