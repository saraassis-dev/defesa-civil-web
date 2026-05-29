import { createApp } from './app';

const port = Number(process.env.PORT || 3000);
const app = createApp();

const server = app.listen(port, () => {
  // O backend precisa subir em qualquer maquina do grupo.
  // A conexao com Supabase fica para o momento da requisicao.
  console.log(`GeoRisco WebAPI rodando em http://localhost:${port}`);
});

export default server;
