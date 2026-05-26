import { createClient, SupabaseClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { Database } from './database.types';

dotenv.config();

let supabaseClient: SupabaseClient<Database> | null = null;

export function getSupabaseClient(): SupabaseClient<Database> {
  if (supabaseClient) return supabaseClient;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error('Supabase obrigatorio: configure SUPABASE_URL e SUPABASE_ANON_KEY para iniciar a API.');
  }

  supabaseClient = createClient<Database>(url, key);
  return supabaseClient;
}

export function getDatabaseConfig() {
  return {
    provider: 'supabase',
    supabaseRequired: true,
    configured: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY)
  };
}
