import { createClient, SupabaseClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { Database } from '../database/database.types';

dotenv.config();

type BancoConfig = {
  provider: 'supabase';
  url?: string;
  anonKey?: string;
  poolerUrl?: string;
  poolerHost?: string;
  poolerPort?: number;
  poolerUser?: string;
  poolerPassword?: string;
  poolerDatabase?: string;
  poolerMode: 'transaction' | 'session' | 'unknown';
  supabaseRequired: true;
  configured: boolean;
  poolerConfigured: boolean;
};

let supabaseClient: SupabaseClient<Database> | null = null;

export function getSupabaseClient(): SupabaseClient<Database> {
  if (supabaseClient) return supabaseClient;

  const config = getDatabaseConfig();
  if (!config.url || !config.anonKey) {
    throw new Error('Supabase obrigatorio: configure SUPABASE_URL e SUPABASE_ANON_KEY para iniciar a API.');
  }

  supabaseClient = createClient<Database>(config.url, config.anonKey);
  return supabaseClient;
}

export function getDatabaseConfig(): BancoConfig {
  const poolerUrl = process.env.SUPABASE_POOLER_URL || process.env.DATABASE_URL;

  return {
    provider: 'supabase',
    url: process.env.SUPABASE_URL,
    anonKey: process.env.SUPABASE_ANON_KEY,
    poolerUrl,
    poolerHost: process.env.SUPABASE_POOLER_HOST,
    poolerPort: process.env.SUPABASE_POOLER_PORT ? Number(process.env.SUPABASE_POOLER_PORT) : undefined,
    poolerUser: process.env.SUPABASE_POOLER_USER,
    poolerPassword: process.env.SUPABASE_POOLER_PASSWORD,
    poolerDatabase: process.env.SUPABASE_POOLER_DATABASE,
    poolerMode: normalizePoolerMode(process.env.SUPABASE_POOLER_MODE),
    supabaseRequired: true,
    configured: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY),
    poolerConfigured: Boolean(
      poolerUrl ||
      (
        process.env.SUPABASE_POOLER_HOST &&
        process.env.SUPABASE_POOLER_PORT &&
        process.env.SUPABASE_POOLER_USER &&
        process.env.SUPABASE_POOLER_PASSWORD &&
        process.env.SUPABASE_POOLER_DATABASE
      )
    )
  };
}

function normalizePoolerMode(value?: string): BancoConfig['poolerMode'] {
  if (value === 'transaction' || value === 'session') return value;
  return 'unknown';
}
