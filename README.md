# GeoRisco Santo Andre

Aplicacao web georreferenciada desenvolvida pelo grupo Garotas do ENIAC para apoiar a Defesa Civil de Santo Andre no cadastro, consulta e monitoramento de familias residentes em areas de risco.

## Identificação do projeto

| Campo | Informacao |
| --- | --- |
| Instituicao | Instituto de Tecnologia e Lideranca (Inteli) |
| Curso | Módulo 2 |
| Grupo | Garotas do ENIAC |
| Projeto | GeoRisco Santo Andre |
| Parceiro | Defesa Civil de Santo André |
| Ano | 2026 |

## Integrantes

| Integrante | LinkedIn |
| --- | --- |
| Ana Celia Augusta Santos do Amaral | [Perfil](https://www.linkedin.com/in/ana-c%C3%A9lia-amaral/) |
| Beatriz da Silva Queiroz | [Perfil](https://www.linkedin.com/in/beatrizqueiroz2909/) |
| Isabella Cristhini Ferreira de Assis | [Perfil](https://www.linkedin.com/in/isabellaaassis/) |
| Lais Victoria Lopes de Araujo | [Perfil](https://www.linkedin.com/in/la%C3%ADs-victoria-9744a4238/) |
| Ligia Mendes Correa | [Perfil](https://www.linkedin.com/in/ligia-mendes-correa/) |
| Mell Carneiro Aguiar | [Perfil](https://www.linkedin.com/in/mell-aguiar/) |
| Sara Nunes de Assis | [Perfil](https://www.linkedin.com/in/saranunesdeassis/) |
| Yasmin Mineiro de Pinho | [Perfil](https://www.linkedin.com/in/yasmin-pinho-1112413a9/) |


## Professores

| Função | Nome |
|---------|---------|
| Orientadora | [Camila Naves Arantes](https://www.linkedin.com/in/camilanarantes/) |
| Docente | [Bruna Mayer Costa](https://www.linkedin.com/in/bruna-mayer/) |
| Docente | [Claudio Fernando André](https://www.linkedin.com/in/profclaudioandre/) |
| Docente | [Crishna Irion](https://www.linkedin.com/in/crishna-irion-phd-7b5aa311/) |
| Docente | [Fabio Cassio de Souza](https://www.linkedin.com/in/fabiocassiosouza/) |
| Docente | [Henrique Mohallem Paiva](https://www.linkedin.com/in/henrique-mohallem-paiva-6854b460/) |

## Descrição

&nbsp; &nbsp; &nbsp; &nbsp;O GeoRisco Santo André é uma aplicação web georreferenciada desenvolvida para apoiar a Defesa Civil de Santo André no cadastro e no monitoramento de famílias residentes em áreas de risco.

&nbsp; &nbsp; &nbsp; &nbsp;O projeto busca substituir registros físicos e informações fragmentadas por uma base de dados estruturada. A solução permite relacionar a localização das moradias às condições socioestruturais e aos perfis de vulnerabilidade de seus moradores, como crianças, pessoas idosas, gestantes e pessoas com deficiência ou mobilidade reduzida.

&nbsp; &nbsp; &nbsp; &nbsp;A aplicação contempla o cadastro de famílias e imóveis, a captura de coordenadas geográficas, a classificação de prioridades de evacuação e a consulta de registros por filtros operacionais. Dessa forma, contribui para reduzir retrabalho, apoiar decisões em situações de emergência e fortalecer o planejamento do Plano de Contingência municipal.

### Objetivo do projeto

Centralizar dados socioestruturais de populações situadas em áreas de risco e disponibilizar informações que auxiliem a Defesa Civil na identificação e na priorização de grupos vulneráveis durante ações preventivas, evacuações e atendimentos emergenciais.

## Funcionalidades principais

- Cadastro georreferenciado de familias, moradores e moradias;
- identificacao de agentes por CPF cadastrado;
- registro de vulnerabilidades, condicoes de saude, animais e fotografias;
- classificacao de prioridade para evacuacao;
- consulta, busca e filtragem de cadastros;
- edicao, transferencia, auditoria e inativacao de registros;
- coleta offline e sincronizacao posterior;
- exportacao de relatorios em CSV;
- controle de operacoes por perfil de acesso.

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Frontend | React 19, TypeScript, Vite e Axios |
| Backend | Node.js, Express e TypeScript |
| Banco de dados | Supabase/PostgreSQL |
| Testes | Jest, ts-jest e Supertest |
| Documentacao da API | OpenAPI e pagina tecnica em `/docs` |

## Arquitetura

O backend segue uma arquitetura em camadas. Cada camada possui uma responsabilidade delimitada:

```text
Requisicao HTTP
      |
      v
Route -> Middleware -> Controller -> Service -> Repository -> Supabase
                     \                 |
                      \-> DTO          \-> regras de negocio
```

1. **Routes:** associam metodo e caminho HTTP ao controller correspondente.
2. **Middlewares:** interpretam o perfil da requisicao e centralizam o tratamento de erros.
3. **Controllers:** recebem a requisicao, convertem os dados de entrada e produzem a resposta HTTP.
4. **DTOs e validators:** validam e normalizam payloads antes da execucao das regras de negocio.
5. **Services:** implementam regras de negocio, permissoes, sincronizacao e orquestracao dos fluxos.
6. **Repositories:** isolam consultas e comandos enviados ao Supabase.
7. **Database:** mantem os tipos, modelos e o script SQL de criacao/evolucao do schema.

No frontend, as paginas utilizam os services para chamar a WebAPI. O Axios acrescenta os headers do perfil identificado, enquanto o modulo offline mantem cadastros pendentes no armazenamento local ate que a sincronizacao seja possivel.

## Estrutura do projeto

```text
g05/
|-- assets/                         # Logos e recursos visuais compartilhados
|-- documentos/                     # WAD, relatorios e imagens da documentacao
|-- frontend/                       # Aplicacao React
|   |-- src/
|   |   |-- assets/                 # Imagens e icones usados pela interface
|   |   |-- components/             # Componentes reutilizaveis
|   |   |-- helpers/                # Conversoes e funcoes auxiliares
|   |   |-- layouts/                # Estruturas visuais de agente e gestor
|   |   |-- pages/                  # Telas e fluxos da aplicacao
|   |   |-- routes/                 # Definicoes de caminhos do frontend
|   |   |-- services/               # Cliente HTTP e sincronizacao offline
|   |   |-- styles/                 # Folhas de estilo
|   |   |-- types/                  # Tipos usados pela interface
|   |   |-- validators/             # Validacoes antes do envio
|   |   |-- aplicativo.tsx          # Coordenacao dos fluxos principais
|   |   `-- principal.tsx           # Ponto de entrada do React
|   |-- package.json                # Dependencias e scripts do frontend
|   `-- vite.config.ts              # Configuracao do Vite
|-- src/                            # WebAPI Express
|   |-- config/                     # Configuracao do Supabase
|   |-- controllers/                # Adaptacao entre HTTP e Services
|   |-- database/
|   |   |-- migration/              # DDL do banco de dados
|   |   `-- models/                 # Modelos da persistencia
|   |-- docs/                       # Especificacao OpenAPI
|   |-- dtos/                       # Conversao e validacao de entrada
|   |-- middlewares/                # Perfil e tratamento de erros
|   |-- repositories/               # Acesso ao Supabase
|   |-- routes/                     # Rotas da WebAPI
|   |-- services/                   # Regras de negocio
|   |-- types/                      # Contratos de dominio e HTTP
|   |-- utils/                      # Funcoes utilitarias
|   |-- validators/                 # Validadores especializados
|   |-- views/                      # Paginas tecnicas servidas pela API
|   |-- app.ts                      # Montagem da aplicacao Express
|   `-- server.ts                   # Inicializacao do servidor HTTP
|-- tests/
|   |-- controllers/                # Testes HTTP com Supertest
|   |-- services/                   # Testes unitarios de Service
|   |-- fixtures.ts                 # Dados reutilizados nos testes
|   `-- jest.setup.ts               # Preparacao do ambiente Jest
|-- .env.example                    # Modelo das variaveis de ambiente
|-- jest.config.ts                  # Configuracao e metas de cobertura
|-- package.json                    # Dependencias e scripts do backend
|-- tsconfig.json                   # Configuracao TypeScript do backend
`-- README.md                       # Guia principal do projeto
```

### Responsabilidades dos diretorios principais

| Diretorio | Responsabilidade |
| --- | --- |
| `frontend/src/pages` | Fluxos de agente de campo e gestor |
| `frontend/src/services` | Comunicacao com o backend e fila offline |
| `src/controllers` | Entrada e saida HTTP |
| `src/services` | Regras de negocio e autorizacao |
| `src/repositories` | Persistencia e consultas ao Supabase |
| `src/middlewares` | Preparacao da requisicao e tratamento de falhas |
| `src/routes` | Registro dos endpoints |
| `src/database` | Schema, tipos e modelos do banco |
| `tests/controllers` | Integracao dos endpoints sem servidor externo |
| `tests/services` | Testes unitarios das regras de negocio |

## Configuração do ambiente

### Pre-requisitos

Antes de iniciar, instale ou obtenha:

- [Git](https://git-scm.com/) para clonar e versionar o projeto;
- [Node.js](https://nodejs.org/) 20 ou superior, preferencialmente a versao LTS;
- npm, instalado juntamente com o Node.js;
- acesso a um projeto Supabase;
- acesso ao SQL Editor do Supabase ou a um cliente PostgreSQL, caso as migrations precisem ser aplicadas.

Confirme as instalacoes:

```bash
git --version
node --version
npm --version
```

### Instalação das dependencias

Clone o repositorio e acesse a pasta:

```bash
git clone https://git.inteli.edu.br/graduacao/2026-1b/t25/g05.git
cd g05
```

Instale as dependencias do backend e do frontend:

```bash
npm ci
cd frontend
npm ci
cd ..
```

Use `npm install` no lugar de `npm ci` somente quando for necessario atualizar o arquivo de lock.

### Criação do arquivo `.env`

Na raiz do projeto, copie o modelo:

PowerShell:

```powershell
Copy-Item .env.example .env
```

Bash:

```bash
cp .env.example .env
```

Preencha o arquivo `.env` sem versionar credenciais reais:

```env
PORT=3000
NODE_ENV=development

SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_ANON_KEY=sua-chave-anon

SESSION_SECRET=uma-chave-aleatoria-longa

SUPABASE_POOLER_URL=
DATABASE_URL=
SUPABASE_POOLER_HOST=
SUPABASE_POOLER_PORT=6543
SUPABASE_POOLER_USER=
SUPABASE_POOLER_PASSWORD=
SUPABASE_POOLER_DATABASE=postgres
SUPABASE_POOLER_MODE=transaction

RUN_SUPABASE_TESTS=false
```

### Variaveis de ambiente

| Variavel | Obrigatoria | Descricao |
| --- | --- | --- |
| `PORT` | Nao | Porta HTTP do backend. O valor padrao e `3000`. |
| `NODE_ENV` | Nao | Ambiente de execucao, como `development`, `test` ou `production`. |
| `SUPABASE_URL` | Sim | URL publica do projeto Supabase. |
| `SUPABASE_ANON_KEY` | Sim | Chave anonima usada pelo cliente HTTP do Supabase. Nao use a `service_role` no frontend ou no repositorio. |
| `SESSION_SECRET` | Preparacao | Chave reservada para a evolucao da autenticacao com sessao. A implementacao atual ainda nao cria cookie de sessao. |
| `SUPABASE_POOLER_URL` | Nao | String de conexao completa do pooler PostgreSQL. |
| `DATABASE_URL` | Nao | Alternativa a `SUPABASE_POOLER_URL`. |
| `SUPABASE_POOLER_HOST` | Nao | Host do pooler quando a conexao for informada por campos separados. |
| `SUPABASE_POOLER_PORT` | Nao | Porta do pooler. O padrao do modo transaction e `6543`. |
| `SUPABASE_POOLER_USER` | Nao | Usuario PostgreSQL do pooler. |
| `SUPABASE_POOLER_PASSWORD` | Nao | Senha PostgreSQL do pooler. |
| `SUPABASE_POOLER_DATABASE` | Nao | Banco acessado pelo pooler, normalmente `postgres`. |
| `SUPABASE_POOLER_MODE` | Nao | Modo do pooler: `transaction` ou `session`. |
| `RUN_SUPABASE_TESTS` | Nao | Use `true` para habilitar testes opcionais que acessam o Supabase real. |

As configuracoes do pooler sao necessarias apenas para acesso PostgreSQL direto. A WebAPI usa `SUPABASE_URL` e `SUPABASE_ANON_KEY`.

### Geração da `SESSION_SECRET`

Gere uma chave com pelo menos 32 bytes aleatorios.

Com Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Com OpenSSL:

```bash
openssl rand -hex 32
```

Copie o resultado para `SESSION_SECRET` e nunca envie o valor real ao Git.

> **Estado atual da autenticacao:** a aplicacao identifica o profissional pelo CPF cadastrado no Supabase e envia `x-user-profile` e `x-profissional-id` nas requisicoes. `SESSION_SECRET` esta documentada para a evolucao prevista com sessao no servidor; ela ainda nao e consumida pelo codigo atual.

## Banco de dados e migrations

O schema atual esta definido em:

```text
src/database/migration/migracao.sql
```

O arquivo cria ou atualiza as tabelas `USUARIOS`, `PROFISSIONAL`, `MORADIA`, `ENDERECO`, `INFORMACOES_CONSTRUCAO`, `AVALIACAO_RISCO`, `PESSOA`, `CHEFE_FAMILIA`, `VULNERABILIDADE`, `ANIMAL`, `FOTO` e `VINCULO_MORADIA_PESSOA`. Ele tambem cria indices, constraints e o trigger de atualizacao dos metadados da moradia.

### Opção 1: Supabase SQL Editor

1. Acesse o projeto no Supabase.
2. Abra **SQL Editor**.
3. Crie uma nova consulta.
4. Copie o conteudo de `src/database/migration/migracao.sql`.
5. Execute a consulta.
6. Confirme no **Table Editor** se as tabelas foram criadas.

### Opção 2: cliente `psql`

Defina uma conexao PostgreSQL valida em `DATABASE_URL` e execute:

PowerShell:

```powershell
psql $env:DATABASE_URL -f src/database/migration/migracao.sql
```

Bash:

```bash
psql "$DATABASE_URL" -f src/database/migration/migracao.sql
```

> O projeto ainda nao possui um migration runner no `package.json`. A aplicacao do DDL e manual. Antes de executar em um banco com dados reais, revise o script e mantenha um backup.

## Inicialização da aplicação

O backend e o frontend devem ser executados em terminais separados.

### Backend em desenvolvimento

No primeiro terminal, na raiz do repositorio:

```bash
npm run dev
```

A API utiliza `PORT` ou, quando a variavel nao estiver definida, a porta `3000`.

Valide o backend:

```text
http://localhost:3000/health
```

Uma instalacao configurada deve retornar HTTP `200`, `status: "ok"` e `database.configured: true`.

Documentacao tecnica:

```text
http://localhost:3000/docs
http://localhost:3000/docs/swagger.json
```

### Frontend em desenvolvimento

No segundo terminal:

```bash
cd frontend
npm run dev
```

O Vite informa o endereco no terminal, normalmente:

```text
http://localhost:5173
```

O cliente Axios esta configurado para acessar o backend em `http://localhost:3000`. Portanto, mantenha a API nessa porta durante a validacao integrada.

### Build e execucao de producao

Compile e inicie o backend:

```bash
npm run build
npm start
```

Compile o frontend:

```bash
cd frontend
npm run build
npm run preview
```

O preview do frontend utiliza normalmente `http://localhost:4173`.

### Sequencia completa para ambiente limpo

```bash
git clone https://git.inteli.edu.br/graduacao/2026-1b/t25/g05.git
cd g05
npm ci
cd frontend
npm ci
cd ..
```

Em seguida:

1. Crie e preencha `.env`.
2. Aplique `src/database/migration/migracao.sql`.
3. Execute `npm run dev` na raiz.
4. Execute `npm run dev` dentro de `frontend`.
5. Verifique `/health`.
6. Abra o frontend e valide os fluxos descritos na secao de autenticacao.

## Documentação

- [Web Application Document](./documentos/wad.md)
- API local: `http://localhost:3000/docs`
- OpenAPI JSON: `http://localhost:3000/docs/swagger.json`
- Health check: `http://localhost:3000/health`

## Link de Demonstração: 

[Demonstração das funcionalidades do sistema GeoRisco](https://youtu.be/b9oOdudoHgY?si=-84h6XHLsHB3mPpl)

## Historico de lancamentos

- **1.0 - 30/04/2026**
- **2.0 - 15/05/2026**
- **3.0 - 29/05/2026**
- **4.0 - 12/06/2026**
- **5.0 - 26/06/2026**

## Licença

GeoRisco Santo André © 2026 by <a href="https://www.inteli.edu.br/">Inteli</a>, <a href="https://www.linkedin.com/in/ana-c%C3%A9lia-amaral/">Ana Celia Augusta Santos do Amaral</a>, <a href="https://www.linkedin.com/in/beatrizqueiroz2909/">Beatriz da Silva Queiroz</a>, <a href="https://www.linkedin.com/in/isabellaaassis/">Isabella Cristhini Ferreira de Assis</a>, <a href="https://www.linkedin.com/in/la%C3%ADs-victoria-9744a4238/">Lais Victoria Lopes de Araujo</a>, <a href="https://www.linkedin.com/in/ligia-mendes-correa/">Ligia Mendes Correa</a>, <a href="https://www.linkedin.com/in/mell-aguiar/">Mell Carneiro Aguiar</a>, <a href="https://www.linkedin.com/in/saranunesdeassis/">Sara Nunes de Assis</a>, <a href="https://www.linkedin.com/in/yasmin-pinho-1112413a9/">Yasmin Mineiro de Pinho</a> is licensed under <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0 International</a><img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;"><img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;">