# Config

Centraliza configuracoes de ambiente e conexao. Hoje o arquivo principal e `banco.config.ts`, que cria o client Supabase somente quando alguma rota precisa acessar o banco.

Isso deixa o servidor subir localmente mesmo se um integrante ainda nao configurou as credenciais.
