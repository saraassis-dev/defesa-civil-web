function getDatabaseConfig() {
  return {
    provider: 'memory',
    supabaseConfigured: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY)
  };
}

module.exports = { getDatabaseConfig };
