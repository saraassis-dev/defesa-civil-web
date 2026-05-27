import { createApp } from './app';
import { getSupabaseClient } from './config/database';
import { loadEnv } from './config/env';

loadEnv();

// Fail-fast: a API so sobe quando o Supabase esta configurado.
// Isso evita qualquer execucao fora do banco oficial do projeto.
getSupabaseClient();

const port = Number(process.env.PORT || 3000);
const app = createApp();

const server = app.listen(port, () => {
  console.log(`GeoRisco WebAPI rodando em http://localhost:${port}`);
});

export default server;
