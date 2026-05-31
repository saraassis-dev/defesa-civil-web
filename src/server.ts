import { createApp } from './app';

// Porta padrao do prototipo. Pode ser sobrescrita com a variavel de ambiente PORT.
const port = Number(process.env.PORT || 3000);

// createApp separa a configuracao do Express do ato de abrir a porta.
// Isso facilita testar a API sem precisar iniciar um servidor real em todos os testes.
const app = createApp();

const server = app.listen(port, () => {
  // O backend precisa subir em qualquer maquina do grupo.
  // A conexao com Supabase fica para o momento da requisicao.
  console.log(`GeoRisco WebAPI rodando em http://localhost:${port}`);
});

export default server;
