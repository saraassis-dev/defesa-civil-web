import { createApp } from './app';
import { getSupabaseClient } from './config/banco.config';

getSupabaseClient();

const port = Number(process.env.PORT || 3000);
const app = createApp();

const server = app.listen(port, () => {
  console.log(`GeoRisco WebAPI rodando em http://localhost:${port}`);
});

export default server;
