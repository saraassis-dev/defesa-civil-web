import { createApp } from './app';
import { getSupabaseClient } from './database/supabase.client';

getSupabaseClient();

const port = Number(process.env.PORT || 3000);
const app = createApp();

const server = app.listen(port, () => {
  console.log(`GeoRisco WebAPI rodando em http://localhost:${port}`);
});

export default server;
