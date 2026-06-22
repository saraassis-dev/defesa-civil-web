# GeoRisco Santo Andre

Aplicacao web georreferenciada desenvolvida pelo grupo Garotas do ENIAC para apoiar a Defesa Civil de Santo Andre no cadastro, consulta e monitoramento de familias residentes em areas de risco.

## Identificacao do projeto

| Campo | Informacao |
| --- | --- |
| Instituicao | Instituto de Tecnologia e Lideranca (Inteli) |
| Curso | Modulo 2 |
| Grupo | Garotas do ENIAC |
| Projeto | GeoRisco Santo Andre |
| Parceiro | Defesa Civil de Santo Andre |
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

## Objetivo

O GeoRisco centraliza dados socioestruturais de familias localizadas em areas de risco. A aplicacao relaciona moradias, coordenadas geograficas, composicao familiar, condicoes de saude e vulnerabilidades para apoiar a priorizacao de atendimentos, evacuacoes e a elaboracao do Plano de Contingencia municipal.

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

## Configuracao inicial

### Pre-requisitos

- Node.js;
- npm;
- projeto configurado no Supabase.

### Instalacao basica

Na raiz:

```bash
npm install
```

No frontend:

```bash
cd frontend
npm install
cd ..
```

Copie `.env.example` para `.env` e informe as credenciais do Supabase.

### Execucao basica

Backend:

```bash
npm run dev
```

Frontend, em outro terminal:

```bash
cd frontend
npm run dev
```

## Documentacao

- [Web Application Document](./documentos/wad.md)
- API local: `http://localhost:3000/docs`
- OpenAPI JSON: `http://localhost:3000/docs/swagger.json`
- Health check: `http://localhost:3000/health`

## Historico de lancamentos

- **1.0 - 30/04/2026**
- **2.0 - 15/05/2026**
- **3.0 - 29/05/2026**
- **4.0 - 12/06/2026**
- **5.0 - 26/06/2026**

## Licenca

GeoRisco Santo Andre (c) 2026, por Inteli e integrantes do grupo Garotas do ENIAC, licenciado sob a [Creative Commons Atribuicao 4.0 Internacional](https://creativecommons.org/licenses/by/4.0/deed.pt-br).
