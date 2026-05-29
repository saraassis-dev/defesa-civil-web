# GeoRisco Santo Andre - Mapeamento completo de endpoints do backend

Base tecnica: implementacao em `src/`, DER/migration em `src/database/migration/migracao.sql` e requisitos do Art. 8 documentados em `documentos/wad.md`.

## 1. O que e um endpoint

Um endpoint e um endereco da API que o frontend, Thunder Client ou outro sistema chama para executar uma acao.

Ele e formado por:

- metodo HTTP: `GET`, `POST`, `PUT`, `DELETE`;
- caminho: por exemplo `/familias`;
- headers: informacoes extras, como perfil do usuario;
- query params: filtros na URL, muito usados em `GET`;
- body: JSON enviado principalmente em `POST` e `PUT`;
- response: resposta da API.

Exemplo:

```txt
POST http://localhost:3000/familias
```

Neste exemplo, o endpoint cria uma familia. O caminho e `/familias` e o metodo e `POST`.

Importante: quando a documentacao usa `:id`, isso significa "troque por um valor real". Nao envie `:id` literalmente.

Correto:

```txt
GET http://localhost:3000/familias/1
```

Errado:

```txt
GET http://localhost:3000/familias/:id
```

## 2. Quantos endpoints existem

O backend possui 25 endpoints implementados:

- 22 endpoints principais ligados aos requisitos funcionais RF001-RF021 do Art. 8.
- 3 endpoints de apoio tecnico: `/`, `/teste-supabase` e `/health`.

Alguns requisitos aparecem juntos no mesmo endpoint porque a API trabalha com agregado. Por exemplo, `POST /familias` cadastra moradia, endereco, construcao, responsavel, moradores, vulnerabilidades, fotos e animais em uma unica requisicao.

## 3. Base para testar no Thunder Client

URL base local:

```txt
http://localhost:3000
```

Headers recomendados para endpoints JSON:

```txt
Content-Type: application/json
x-user-profile: agente_campo
x-profissional-id: 1
```

Perfis aceitos:

```txt
agente_campo
analista
gestor
```

Tambem aceita `agente`, que vira `agente_campo`.

Permissoes principais:

| Perfil | Pode fazer |
|---|---|
| `agente_campo` | cadastrar, sincronizar, consultar, editar, inativar, transferir, registrar saude, fotos e animais |
| `analista` | consultar e exportar relatorios |
| `gestor` | acesso completo |

## 4. Arquitetura real do backend

```txt
src/
  app.ts
  server.ts
  config/banco.config.ts
  controllers/
    familia.controller.ts
    relatorio.controller.ts
    saude.controller.ts
    territorio.controller.ts
    usuario.controller.ts
    visualizacao.controller.ts
  database/
    database.types.ts
    migration/migracao.sql
    models/georisco.model.ts
  dtos/
    familia.dto.ts
    relatorio.dto.ts
    comum.dto.ts
  middlewares/
    erro.middleware.ts
    manipulador-assincrono.middleware.ts
    perfil-autenticacao.middleware.ts
  repositories/
    familia.repository.ts
    relatorio.repository.ts
    territorio.repository.ts
    usuario.repository.ts
  routes/
    familia.routes.ts
    index.ts
    relatorio.routes.ts
    saude.routes.ts
    territorio.routes.ts
    usuario.routes.ts
    visualizacao.routes.ts
  services/
    familia.service.ts
    relatorio.service.ts
    territorio.service.ts
    usuario.service.ts
  utils/
    auditoria.util.ts
    csv.util.ts
    http.util.ts
    idade.util.ts
    prioridade.util.ts
  views/
    painel-supabase.view.ts
```

Observacao: os arquivos duplicados em ingles `family.routes.ts` e `family.controller.ts` foram removidos. A implementacao oficial fica em portugues: `familia.routes.ts`, `familia.controller.ts` e `familia.service.ts`.

## 5. Decisao de dominio

O recurso principal da API e `/familias`, mas nao existe tabela `FAMILIA` no banco. A familia e um agregado montado a partir de:

- `MORADIA`
- `ENDERECO`
- `INFORMACOES_CONSTRUCAO`
- `AVALIACAO_RISCO`
- `PESSOA`
- `CHEFE_FAMILIA`
- `VULNERABILIDADE`
- `ANIMAL`
- `FOTO`
- `VINCULO_MORADIA_PESSOA`

O DER novo removeu `MEMBRO`. O parentesco e a situacao operacional ficam em `PESSOA`. O historico operacional passou a usar `VINCULO_MORADIA_PESSOA`, que tambem registra transferencias de moradores entre moradias.

## 6. Mapa geral dos endpoints

| # | Metodo | Endpoint | Funcao principal | RF/RN |
|---|---|---|---|---|
| 1 | `GET` | `/` | Tela HTML de apoio do Supabase | apoio |
| 2 | `GET` | `/teste-supabase` | Tela HTML de teste manual | apoio |
| 3 | `GET` | `/health` | Status da API e configuracao do banco | infra |
| 4 | `POST` | `/familias` | Cadastrar familia completa | RF001, RF003, RF004, RF005, RF007, RF014, RF015, RF016 / RN01, RN04, RN05, RN06, RN07, RN12, RN14 |
| 5 | `POST` | `/familias/sincronizar` | Sincronizar cadastros offline | RF002 / RN02, RN03 |
| 6 | `POST` | `/familias/prioridade` | Calcular prioridade sem salvar | RF005 / RN06, RN07 |
| 7 | `GET` | `/familias/mapa` | Listar pontos georreferenciados | RF006 / RN15 |
| 8 | `GET` | `/familias` | Listar familias com paginacao e filtros | RF010 |
| 9 | `GET` | `/familias/busca` | Buscar familias com filtros operacionais | RF011, RF012 / RN10, RN13 |
| 10 | `GET` | `/familias/desatualizadas` | Encontrar cadastros antigos | RF020 / RN17 |
| 11 | `GET` | `/familias/:id/historico` | Consultar historico da familia | RF017 / RN09, RN10 |
| 12 | `GET` | `/familias/:id` | Detalhar familia completa | RF010, RF017, RF021 / RN08, RN09 |
| 13 | `POST` | `/familias/:id/saude` | Registrar vulnerabilidade de morador | RF004, RF009 / RN06, RN07, RN11 |
| 14 | `POST` | `/familias/:id/fotos` | Adicionar foto | RF013 |
| 15 | `DELETE` | `/familias/:id/fotos/:fotoId` | Remover foto | RF013 / RN10 |
| 16 | `POST` | `/familias/:id/animais` | Adicionar animais | RF018 / RN16 |
| 17 | `PUT` | `/familias/:id/responsavel` | Atualizar chefe/responsavel | RF014 / RN05, RN08, RN09, RN10 |
| 18 | `PUT` | `/familias/:id/residencia` | Atualizar endereco, construcao e risco | RF015, RF016 / RN07, RN08, RN09, RN10 |
| 19 | `POST` | `/familias/:id/transferir-moradores` | Transferir moradores | RF017 / RN09, RN10 |
| 20 | `PUT` | `/familias/:id/inativar` | Inativar cadastro | RF021 / RN08, RN09, RN10 |
| 21 | `PUT` | `/familias/:id` | Atualizar cadastro agregado | RF017 / RN08, RN09, RN10 |
| 22 | `POST` | `/imoveis/:id/sinais-risco` | Registrar sinais de risco no imovel | RF016 / RN07 |
| 23 | `GET` | `/relatorios/exportar` | Exportar CSV | RF019 / RN10 |
| 24 | `GET` | `/territorios/:id/resumo` | Gerar resumo territorial | RF012 / RN13 |
| 25 | `GET` | `/usuarios/permissoes` | Consultar permissoes por perfil | RF008 / RN10 |

## 7. Endpoints de apoio

### 7.1 `GET /`

Funcao: abre a tela HTML de teste manual do Supabase.

Thunder:

```txt
GET http://localhost:3000/
```

Body: sem body.

Resposta esperada: HTML.

Status comuns:

- `200`: tela carregada.

### 7.2 `GET /teste-supabase`

Funcao: mesma tela de apoio, mas em rota explicita.

Thunder:

```txt
GET http://localhost:3000/teste-supabase
```

Body: sem body.

Resposta esperada: HTML.

### 7.3 `GET /health`

Funcao: verifica se a API subiu e mostra informacoes de configuracao do banco.

Thunder:

```txt
GET http://localhost:3000/health
```

Body: sem body.

Resposta exemplo:

```json
{
  "status": "ok",
  "service": "GeoRisco WebAPI",
  "timestamp": "2026-05-28T12:00:00.000Z",
  "database": {
    "provider": "supabase",
    "supabaseRequired": true,
    "configured": true,
    "poolerConfigured": true,
    "poolerMode": "transaction"
  }
}
```

## 8. Endpoints de familias

### 8.1 `POST /familias`

Funcao: cadastra uma familia completa. Este e o principal endpoint do backend. Ele cria moradia, endereco, construcao, avaliacao de risco, chefe de familia, moradores, vulnerabilidades, fotos e animais.

Thunder:

```txt
POST http://localhost:3000/familias
```

Headers:

```txt
Content-Type: application/json
x-user-profile: agente_campo
x-profissional-id: 1
```

Body completo:

```json
{
  "idProfissional": 1,
  "offlineId": "cadastro-local-001",
  "moradia": {
    "destinoEvacuacao": "Abrigo Municipal",
    "meioRecebimentoAlerta": "WhatsApp"
  },
  "endereco": {
    "rua": "Rua A",
    "numero": "100",
    "bairro": "Vila Luzita",
    "complemento": "Casa 2",
    "cidade": "Santo Andre",
    "cep": "09100-000",
    "referencia": "Proximo ao mercado",
    "estado": "SP",
    "coordenadas": {
      "latitude": -23.7,
      "longitude": -46.5
    },
    "localizacaoManual": false,
    "justificativaLocalizacaoManual": null
  },
  "construcao": {
    "numeroPavimentos": "1",
    "tipoConstrucao": "alvenaria",
    "usoImovel": "residencial",
    "condicaoOcupacao": "proprio",
    "tempoResidencia": "5 anos",
    "grauRisco": "R3"
  },
  "avaliacaoRisco": {
    "areaRisco": "Setor 1",
    "observacoes": "Encosta monitorada",
    "historicoOcorrencias": "Alagamento anterior"
  },
  "responsavel": {
    "nomeCompleto": "Maria Silva",
    "nomeSocial": null,
    "dataNascimento": "1980-05-10",
    "sexo": "feminino",
    "cpf": "123.456.789-00",
    "rg": "12.345.678-9",
    "telefone": "11999999999",
    "email": "maria@email.com",
    "nis": "12345678901",
    "corRaca": "parda",
    "estadoCivil": "solteira",
    "nomePai": "Jose Silva",
    "nomeMae": "Ana Silva",
    "profissao": "Diarista",
    "tempoResidencia": "5 anos",
    "telefoneEmergencia": "11988887777",
    "renda": 1800,
    "escolaridade": "ensino medio",
    "vulnerabilidade": {
      "tipoMobilidade": "normal",
      "tipoDeficiencia": "nenhuma",
      "observacao": null,
      "necessitaMedicacao": false,
      "medicacao": null,
      "gestante": false,
      "periodoGestacional": null,
      "lactante": false,
      "periodoAmamentacao": null
    }
  },
  "moradores": [
    {
      "nomeCompleto": "Joao Silva",
      "dataNascimento": "2015-08-20",
      "sexo": "masculino",
      "parentesco": "filho",
      "situacaoOperacional": "presente",
      "renda": null,
      "escolaridade": "fundamental",
      "vulnerabilidade": {
        "tipoMobilidade": "acamado",
        "tipoDeficiencia": "motora",
        "necessitaMedicacao": true,
        "medicacao": "Uso continuo",
        "gestante": false,
        "lactante": false
      }
    }
  ],
  "fotos": [
    {
      "tipo": "fachada",
      "url": "https://exemplo.com/fachada.jpg"
    }
  ],
  "animais": [
    {
      "especie": "cao",
      "porte": "medio",
      "quantidade": 1,
      "observacoes": "Fica no quintal"
    }
  ]
}
```

Resposta esperada:

```json
{
  "mensagem": "Familia cadastrada com sucesso",
  "familia": {
    "id": "1",
    "idMoradia": "1",
    "prioridadeEvacuacao": "maxima",
    "pontuacaoPrioridade": 150
  }
}
```

Status comuns:

- `201`: cadastro criado.
- `400`: body invalido.
- `500`: erro no Supabase ou profissional inexistente.

### 8.2 `POST /familias/sincronizar`

Funcao: recebe cadastros criados offline e sincroniza com o banco. O campo `offlineId` evita duplicidade quando o mesmo cadastro e reenviado.

Thunder:

```txt
POST http://localhost:3000/familias/sincronizar
```

Headers:

```txt
Content-Type: application/json
x-user-profile: agente_campo
x-profissional-id: 1
```

Body:

```json
{
  "cadastros": [
    {
      "idProfissional": 1,
      "offlineId": "offline-001",
      "moradia": {
        "destinoEvacuacao": "Abrigo Municipal",
        "meioRecebimentoAlerta": "WhatsApp"
      },
      "endereco": {
        "rua": "Rua Offline",
        "numero": "50",
        "bairro": "Centro"
      },
      "construcao": {
        "numeroPavimentos": "1",
        "tipoConstrucao": "alvenaria",
        "usoImovel": "residencial",
        "condicaoOcupacao": "proprio",
        "grauRisco": "R2"
      },
      "avaliacaoRisco": {
        "areaRisco": "Setor Offline"
      },
      "responsavel": {
        "nomeCompleto": "Cadastro Offline",
        "dataNascimento": "1985-01-01",
        "sexo": "feminino",
        "vulnerabilidade": {
          "tipoMobilidade": "normal"
        }
      },
      "moradores": []
    }
  ]
}
```

Resposta esperada:

```json
{
  "mensagem": "Sincronizacao finalizada",
  "resultado": {
    "totalRecebidos": 1,
    "totalSucesso": 1,
    "totalFalhas": 0,
    "resultados": [
      {
        "indice": 0,
        "sucesso": true,
        "reutilizado": false,
        "idMoradia": "1"
      }
    ]
  }
}
```

Status comuns:

- `200`: sincronizacao concluida, inclusive com falhas parciais.
- `400`: `cadastros` ausente, nao-array ou vazio.

### 8.3 `POST /familias/prioridade`

Funcao: calcula prioridade sem salvar no banco. E o endpoint mais facil para testar a regra RF005.

Thunder:

```txt
POST http://localhost:3000/familias/prioridade
```

Body simples:

```json
{
  "grauRisco": "R4",
  "moradores": [
    {
      "tipoMobilidade": "acamado",
      "tipoDeficiencia": "motora",
      "necessitaMedicacao": true
    }
  ]
}
```

Body alternativo:

```json
{
  "construcao": {
    "grauRisco": "R3"
  },
  "responsavel": {
    "vulnerabilidade": {
      "tipoMobilidade": "reduzida"
    }
  },
  "membros": [
    {
      "vulnerabilidade": {
        "tipoMobilidade": "normal",
        "gestante": true,
        "periodoGestacional": "20 semanas"
      }
    }
  ]
}
```

Resposta esperada:

```json
{
  "prioridadeEvacuacao": "maxima",
  "pontuacaoPrioridade": 205
}
```

### 8.4 `GET /familias`

Funcao: lista familias com paginacao e filtros.

Thunder:

```txt
GET http://localhost:3000/familias
```

Body: sem body.

Query params para colocar na aba `Params` do Thunder:

| Param | Exemplo | Funcao |
|---|---|---|
| `pagina` | `1` | numero da pagina |
| `limite` | `20` | quantidade por pagina, maximo 100 |
| `incluir_inativos` | `true` | inclui familias inativas |
| `nome` | `Maria` | busca por nome de morador/responsavel |
| `bairro` | `Vila Luzita` | filtra por bairro exato |
| `area_risco` | `Setor 1` | filtra por area de risco |
| `setor_risco` | `Setor 1` | alias de area de risco |
| `grau_risco` | `R3` | filtra por grau de risco |
| `vulnerabilidade` | `acamado` | busca por mobilidade ou deficiencia |
| `tipo_mobilidade` | `acamado` | filtra mobilidade |
| `tipo_deficiencia` | `motora` | filtra deficiencia |
| `gestante` | `true` | filtra gestantes |
| `lactante` | `false` | filtra lactantes |
| `prioridade` | `maxima` | filtra prioridade |

Exemplo direto:

```txt
GET http://localhost:3000/familias?pagina=1&limite=20&bairro=Vila%20Luzita&grau_risco=R3
```

Resposta esperada:

```json
{
  "pagina": 1,
  "limite": 20,
  "total": 1,
  "registros": []
}
```

### 8.5 `GET /familias/busca`

Funcao: busca operacional com filtros e ordenacao por maior prioridade/pontuacao.

Thunder:

```txt
GET http://localhost:3000/familias/busca?bairro=Vila%20Luzita&prioridade=maxima
```

Body: sem body.

Usa os mesmos query params de `GET /familias`.

Resposta esperada:

```json
{
  "total": 1,
  "registros": []
}
```

### 8.6 `GET /familias/mapa`

Funcao: retorna pontos com coordenadas para mapa e alerta familias sem coordenada.

Thunder:

```txt
GET http://localhost:3000/familias/mapa?bairro=Vila%20Luzita
```

Body: sem body.

Resposta esperada:

```json
{
  "totalPontos": 1,
  "pontos": [
    {
      "idMoradia": "1",
      "responsavel": "Maria Silva",
      "bairro": "Vila Luzita",
      "areaRisco": "Setor 1",
      "grauRisco": "R3",
      "prioridadeEvacuacao": "maxima",
      "totalMoradores": 2,
      "coordenadas": {
        "latitude": -23.7,
        "longitude": -46.5
      },
      "perfisPrioritarios": []
    }
  ],
  "alertas": {
    "semCoordenadas": []
  }
}
```

### 8.7 `GET /familias/desatualizadas`

Funcao: lista familias sem atualizacao dentro da janela de 12 meses.

Thunder:

```txt
GET http://localhost:3000/familias/desatualizadas?data_referencia=2026-05-28
```

Body: sem body.

Resposta esperada:

```json
{
  "total": 0,
  "referencia": "2025-05-28T00:00:00.000Z",
  "registros": []
}
```

### 8.8 `GET /familias/:id`

Funcao: busca o agregado completo de uma familia/moradia.

Thunder:

```txt
GET http://localhost:3000/familias/1
```

Body: sem body.

Resposta esperada:

```json
{
  "familia": {
    "id": "1",
    "idMoradia": "1",
    "responsavel": {},
    "moradores": [],
    "prioridadeEvacuacao": "alta"
  }
}
```

Status comuns:

- `200`: encontrou.
- `404`: familia nao encontrada.
- `500`: id nao numerico enviado ao Supabase, por exemplo `:id` literal.

### 8.9 `GET /familias/:id/historico`

Funcao: consulta historico/auditoria da familia.

Thunder:

```txt
GET http://localhost:3000/familias/1/historico
```

Headers:

```txt
x-user-profile: gestor
```

Body: sem body.

Resposta esperada:

```json
{
  "total": 1,
  "historicoAlteracao": [
    {
      "idMoradia": "1",
      "campoAlterado": "moradia.status",
      "valorAnterior": "ativo",
      "valorNovo": "inativo",
      "motivoAlteracao": "Inativacao de cadastro"
    }
  ]
}
```

Status comuns:

- `200`: historico retornado.
- `403`: perfil sem permissao.
- `404`: familia nao encontrada.

### 8.10 `POST /familias/:id/saude`

Funcao: registra vulnerabilidade/saude de um morador e recalcula a prioridade do agregado.

Thunder:

```txt
POST http://localhost:3000/familias/1/saude
```

Body:

```json
{
  "pessoaId": "2",
  "tipoMobilidade": "acamado",
  "tipoDeficiencia": "motora",
  "observacao": "Precisa de apoio para deslocamento",
  "necessitaMedicacao": true,
  "medicacao": "Insulina",
  "gestante": false,
  "periodoGestacional": null,
  "lactante": false,
  "periodoAmamentacao": null
}
```

Body para gestante:

```json
{
  "pessoaId": "2",
  "tipoMobilidade": "normal",
  "gestante": true,
  "periodoGestacional": "20 semanas",
  "lactante": false
}
```

Resposta esperada:

```json
{
  "mensagem": "Vulnerabilidade registrada com sucesso",
  "vulnerabilidade": {
    "tipoMobilidade": "acamado"
  },
  "prioridadeEvacuacao": "maxima",
  "familia": {}
}
```

### 8.11 `POST /familias/:id/fotos`

Funcao: adiciona foto ao endereco da familia.

Thunder:

```txt
POST http://localhost:3000/familias/1/fotos
```

Body:

```json
{
  "tipo": "fachada",
  "url": "https://exemplo.com/fachada.jpg"
}
```

Tipos aceitos:

```txt
fachada
entorno
interior
sinal_risco
outro
```

Resposta esperada:

```json
{
  "mensagem": "Foto cadastrada com sucesso",
  "foto": {
    "id": "10",
    "tipo": "fachada",
    "url": "https://exemplo.com/fachada.jpg"
  }
}
```

### 8.12 `DELETE /familias/:id/fotos/:fotoId`

Funcao: remove uma foto vinculada a familia.

Thunder:

```txt
DELETE http://localhost:3000/familias/1/fotos/10
```

Headers:

```txt
x-user-profile: gestor
```

Body: sem body.

Resposta esperada:

```json
{
  "mensagem": "Foto removida do cadastro",
  "idFoto": "10",
  "removida": true
}
```

### 8.13 `POST /familias/:id/animais`

Funcao: adiciona animais a moradia.

Thunder:

```txt
POST http://localhost:3000/familias/1/animais
```

Body como objeto:

```json
{
  "animais": [
    {
      "especie": "cao",
      "porte": "medio",
      "quantidade": 2,
      "observacoes": "Ficam no quintal"
    }
  ]
}
```

Body como array:

```json
[
  {
    "especie": "gato",
    "porte": "pequeno",
    "quantidade": 1,
    "observacoes": "Animal domestico"
  }
]
```

Resposta esperada:

```json
{
  "mensagem": "Animais cadastrados com sucesso",
  "animais": []
}
```

### 8.14 `PUT /familias/:id/responsavel`

Funcao: atualiza o chefe de familia/responsavel.

Thunder:

```txt
PUT http://localhost:3000/familias/1/responsavel
```

Headers:

```txt
Content-Type: application/json
x-user-profile: gestor
x-profissional-id: 1
```

Body:

```json
{
  "idProfissional": 1,
  "nomeCompleto": "Carlos Roberto Santos",
  "nomeSocial": "Carlos Santos",
  "dataNascimento": "1975-03-15",
  "sexo": "masculino",
  "cpf": "123.456.789-10",
  "rg": "12.345.678-9",
  "telefone": "11988887777",
  "email": "carlos.santos@email.com",
  "nis": "12345678901",
  "corRaca": "parda",
  "estadoCivil": "casado",
  "nomePai": "Jose Roberto Santos",
  "nomeMae": "Ana Maria Santos",
  "profissao": "Pedreiro",
  "tempoResidencia": "12 anos",
  "telefoneEmergencia": "11977776666",
  "vulnerabilidade": {
    "tipoMobilidade": "normal",
    "tipoDeficiencia": "nenhuma",
    "observacao": "Chefe de familia sem vulnerabilidades declaradas",
    "necessitaMedicacao": false,
    "medicacao": null,
    "gestante": false,
    "periodoGestacional": null,
    "lactante": false,
    "periodoAmamentacao": null
  }
}
```

Resposta esperada:

```json
{
  "mensagem": "Responsavel atualizado com sucesso",
  "familia": {},
  "historicoAlteracao": []
}
```

### 8.15 `PUT /familias/:id/residencia`

Funcao: atualiza endereco, construcao e avaliacao de risco.

Thunder:

```txt
PUT http://localhost:3000/familias/1/residencia
```

Headers:

```txt
Content-Type: application/json
x-user-profile: gestor
x-profissional-id: 1
```

Body:

```json
{
  "idProfissional": 1,
  "motivoAlteracao": "Correcao de vistoria",
  "endereco": {
    "rua": "Rua Nova",
    "numero": "200",
    "bairro": "Centro",
    "referencia": "Perto da escola",
    "coordenadas": {
      "latitude": -23.71,
      "longitude": -46.52
    }
  },
  "construcao": {
    "numeroPavimentos": "2",
    "tipoConstrucao": "misto",
    "usoImovel": "residencial",
    "condicaoOcupacao": "alugado",
    "tempoResidencia": "2 anos",
    "grauRisco": "R4"
  },
  "avaliacaoRisco": {
    "areaRisco": "Setor 2",
    "observacoes": "Trinca aparente apos vistoria",
    "historicoOcorrencias": "Alagamento em 2025"
  }
}
```

Resposta esperada:

```json
{
  "mensagem": "Residencia atualizada com sucesso",
  "familia": {},
  "historicoAlteracao": []
}
```

### 8.16 `PUT /familias/:id`

Funcao: atualiza o cadastro agregado. Pode alterar moradia, endereco, construcao, avaliacao, responsavel e membros em uma chamada.

Thunder:

```txt
PUT http://localhost:3000/familias/1
```

Headers:

```txt
Content-Type: application/json
x-user-profile: gestor
x-profissional-id: 1
```

Body:

```json
{
  "idProfissional": 1,
  "motivoAlteracao": "Atualizacao cadastral completa",
  "moradia": {
    "destinoEvacuacao": "Escola Municipal",
    "meioRecebimentoAlerta": "SMS"
  },
  "endereco": {
    "bairro": "Vila Luzita"
  },
  "construcao": {
    "grauRisco": "R4"
  },
  "avaliacaoRisco": {
    "areaRisco": "Setor 3",
    "observacoes": "Area revisada"
  },
  "responsavel": {
    "nomeCompleto": "Maria Silva Atualizada",
    "telefone": "11988887777",
    "vulnerabilidade": {
      "tipoMobilidade": "normal"
    }
  },
  "membros": [
    {
      "id": "2",
      "situacaoOperacional": "evacuado",
      "vulnerabilidade": {
        "tipoMobilidade": "reduzida"
      }
    }
  ]
}
```

Resposta esperada:

```json
{
  "mensagem": "Cadastro atualizado com sucesso",
  "familia": {},
  "historicoAlteracao": []
}
```

### 8.17 `PUT /familias/:id/inativar`

Funcao: inativa uma familia. Depois disso, o cadastro nao pode ser editado.

Thunder:

```txt
PUT http://localhost:3000/familias/1/inativar
```

Headers:

```txt
Content-Type: application/json
x-user-profile: gestor
x-profissional-id: 1
```

Body:

```json
{
  "idProfissional": 1,
  "motivoAlteracao": "Familia mudou de territorio"
}
```

Resposta esperada:

```json
{
  "mensagem": "Cadastro inativado com sucesso",
  "familia": {
    "moradia": {
      "status": "inativo"
    }
  },
  "historicoAlteracao": []
}
```

Status comuns:

- `200`: inativou.
- `403`: perfil sem permissao.
- `409`: familia ja esta inativa.

### 8.18 `POST /familias/:id/transferir-moradores`

Funcao: transfere moradores da moradia atual para outra moradia. O chefe da origem fica na moradia original; os demais moradores sao transferidos.

Thunder:

```txt
POST http://localhost:3000/familias/1/transferir-moradores
```

Headers:

```txt
Content-Type: application/json
x-user-profile: gestor
x-profissional-id: 1
```

Body com moradia destino:

```json
{
  "idProfissional": 1,
  "idMoradiaDestino": "2",
  "motivoAlteracao": "Transferencia para novo endereco"
}
```

Body com chefe destino:

```json
{
  "idProfissional": 1,
  "idChefeDestino": "5",
  "motivoAlteracao": "Unificacao familiar"
}
```

Resposta esperada:

```json
{
  "mensagem": "Moradores transferidos com sucesso",
  "transferencia": {
    "origem": "1",
    "destino": "2",
    "transferidos": 2
  },
  "historicoAlteracao": []
}
```

### 8.19 `POST /imoveis/:id/sinais-risco`

Funcao: registra sinais observados no imovel/moradia. O `:id` aqui tambem e o id da moradia.

Thunder:

```txt
POST http://localhost:3000/imoveis/1/sinais-risco
```

Body:

```json
{
  "idProfissional": 1,
  "avaliacaoRisco": {
    "areaRisco": "Setor 3",
    "observacoes": "Trinca nova na parede da cozinha",
    "historicoOcorrencias": "Deslizamento proximo em 2025"
  },
  "foto": {
    "tipo": "sinal_risco",
    "url": "https://exemplo.com/trinca.jpg"
  }
}
```

Resposta esperada:

```json
{
  "mensagem": "Sinais de risco registrados com sucesso",
  "familia": {}
}
```

## 9. Endpoints gerenciais

### 9.1 `GET /relatorios/exportar`

Funcao: exporta CSV de familias. Requer `gestor` ou `analista`.

Thunder:

```txt
GET http://localhost:3000/relatorios/exportar?perfil=gestor&bairro=Vila%20Luzita
```

Headers:

```txt
x-user-profile: gestor
```

Body: sem body.

Query params: usa os mesmos filtros de `GET /familias`, como `bairro`, `grau_risco`, `prioridade`, `tipo_mobilidade`.

Resposta esperada: texto CSV.

Exemplo:

```csv
id,responsavel,bairro,area_risco,grau_risco,prioridade,total_moradores,status
"1","Maria Silva","Vila Luzita","Setor 1","R3","maxima","2","ativo"
```

Status comuns:

- `200`: CSV gerado.
- `403`: perfil sem permissao.

### 9.2 `GET /territorios/:id/resumo`

Funcao: gera resumo de familias/pessoas por territorio. Na implementacao atual, o id pode representar area de risco ou bairro conforme a busca do repository.

Thunder:

```txt
GET http://localhost:3000/territorios/Setor%201/resumo
```

Body: sem body.

Resposta esperada:

```json
{
  "resumo": {
    "territorio": "Setor 1",
    "totalFamilias": 2,
    "totalPessoas": 5,
    "prioridade": {
      "baixa": 0,
      "media": 1,
      "alta": 0,
      "maxima": 1
    },
    "faixasEtarias": {
      "0-5": 0,
      "6-11": 1,
      "12-17": 1,
      "18-59": 2,
      "60+": 1
    },
    "perfisPrioritarios": {
      "mobilidadeReduzida": 1,
      "acamados": 1,
      "gestantes": 0,
      "lactantes": 0
    }
  }
}
```

### 9.3 `GET /usuarios/permissoes`

Funcao: retorna as permissoes do perfil informado.

Thunder por query:

```txt
GET http://localhost:3000/usuarios/permissoes?perfil=gestor
```

Thunder por header:

```txt
GET http://localhost:3000/usuarios/permissoes
```

Header:

```txt
x-user-profile: analista
```

Body: sem body.

Resposta esperada:

```json
{
  "perfil": "gestor",
  "permissoes": [
    "familias:criar",
    "familias:sincronizar",
    "familias:prioridade",
    "familias:consultar",
    "familias:editar",
    "relatorios:exportar",
    "usuarios:permissoes"
  ]
}
```

## 10. Valores aceitos nos bodies

### 10.1 Risco

```txt
R1
R2
R3
R4
```

### 10.2 Sexo

```txt
masculino
feminino
nao_informado
```

### 10.3 Mobilidade

```txt
normal
reduzida
mobilidade_reduzida
acamado
```

`mobilidade_reduzida` e normalizado para `reduzida`.

### 10.4 Tipo de construcao

```txt
alvenaria
madeira
misto
metalica
outro
```

### 10.5 Uso do imovel

```txt
residencial
comercial
misto
abandonado
```

### 10.6 Condicao de ocupacao

```txt
proprio
alugado
cedido
irregular
invasao
```

### 10.7 Parentesco

```txt
conjuge
filho
filha
pai
mae
irmao
irma
avo
avoa
neto
neta
tio
tia
sobrinho
sobrinha
outro_parente
nao_parente
```

### 10.8 Situacao operacional

```txt
presente
evacuado
desaparecido
hospitalizado
falecido
transferido
```

### 10.9 Tipo de foto

```txt
fachada
entorno
interior
sinal_risco
outro
```

### 10.10 Prioridade

```txt
baixa
media
alta
maxima
```

## 11. Como testar filtros no Thunder Client

Para endpoints `GET`, nao use body. Use a aba `Params`.

Exemplo para listar:

```txt
GET http://localhost:3000/familias
```

Params:

```txt
pagina              1
limite              20
bairro              Vila Luzita
grau_risco          R3
prioridade          maxima
incluir_inativos    false
```

Exemplo direto na URL:

```txt
GET http://localhost:3000/familias?bairro=Vila%20Luzita&grau_risco=R3
```

Roteiro recomendado:

1. Rode `GET /familias?incluir_inativos=true`.
2. Copie um `bairro`, `areaRisco`, `grauRisco` ou `prioridadeEvacuacao` real da resposta.
3. Teste um filtro por vez.
4. Depois combine filtros.

Se o filtro nao existir no banco, a resposta correta e `registros: []`.

## 12. Regras de prioridade

Arquivo: `src/utils/prioridade.util.ts`.

Categorias:

- `maxima`: pontuacao maior ou igual a 100.
- `alta`: pontuacao maior ou igual a 70.
- `media`: pontuacao maior ou igual a 40.
- `baixa`: abaixo de 40.

Pontuacao:

- `R4`: 70 pontos.
- `R3`: 40 pontos.
- `R2`: 20 pontos.
- `R1`: 10 pontos.
- `acamado`: 110 pontos.
- `mobilidade reduzida`: 100 pontos.
- deficiencia informada: 45 pontos.
- medicacao continua: 25 pontos.
- gestante: 35 pontos.
- lactante: 25 pontos.

## 13. Revisao geral do Art. 8 / RF001-RF021

| RF | Entrega atual | Endpoint principal | Status |
|---|---|---|---|
| RF001 | Cadastro de familias em area de risco | `POST /familias` | Implementado |
| RF002 | Cadastro offline e sincronizacao | `POST /familias/sincronizar` | Implementado com `offlineId` |
| RF003 | Nucleo familiar completo | `POST /familias` | Implementado |
| RF004 | Mobilidade reduzida/acamado | `POST /familias`, `POST /familias/:id/saude` | Implementado |
| RF005 | Calculo automatico de prioridade | `POST /familias/prioridade`, agregado de familia | Implementado |
| RF006 | Dados georreferenciados em mapa | `GET /familias/mapa` | Implementado |
| RF007 | CPF opcional | `POST /familias` | Implementado, CPF nao e obrigatorio no DTO |
| RF008 | Permissoes por perfil | `GET /usuarios/permissoes` e middleware | Implementado |
| RF009 | Gestantes/lactantes com periodo | `POST /familias/:id/saude` | Implementado |
| RF010 | Consulta/listagem | `GET /familias`, `GET /familias/:id` | Implementado |
| RF011 | Busca com filtros | `GET /familias/busca` | Implementado |
| RF012 | Visao territorial/resumo | `GET /territorios/:id/resumo` | Implementado |
| RF013 | Registro e remocao de fotos | `POST /familias/:id/fotos`, `DELETE /familias/:id/fotos/:fotoId` | Implementado |
| RF014 | Edicao do responsavel/chefe | `PUT /familias/:id/responsavel` | Implementado |
| RF015 | Edicao da residencia | `PUT /familias/:id/residencia` | Implementado |
| RF016 | Sinais e grau de risco | `POST /imoveis/:id/sinais-risco`, `PUT /familias/:id/residencia` | Implementado |
| RF017 | Atualizacao com historico | `PUT /familias/:id`, `GET /familias/:id/historico`, transferencia | Implementado |
| RF018 | Animais da moradia | `POST /familias/:id/animais` | Implementado |
| RF019 | Relatorio/exportacao | `GET /relatorios/exportar` | Implementado em CSV |
| RF020 | Cadastros desatualizados | `GET /familias/desatualizadas` | Implementado |
| RF021 | Inativacao de cadastro | `PUT /familias/:id/inativar` | Implementado |

Conclusao da revisao: a cobertura funcional principal do Art. 8 esta entregavel no backend. A entrega depende de duas condicoes operacionais para testes completos com Supabase:

1. aplicar `src/database/migration/migracao.sql` no Supabase;
2. existir ao menos um registro em `PROFISSIONAL` com o id usado nos testes, geralmente `1`.

## 14. Testes automatizados

Arquivos principais:

- `tests/regrasFamilia.test.ts`
- `tests/rotasSemBanco.test.ts`
- `tests/utilitariosServicos.test.ts`
- `tests/familyRoutes.test.ts`

Comando local:

```powershell
npm.cmd test
```

Testes com Supabase real:

```powershell
$env:RUN_SUPABASE_TESTS='true'
npm.cmd test
```

Os testes sem banco validam DTOs, rotas, permissoes, prioridade, filtros e erros antes de chegar ao Supabase. Os testes com Supabase ficam opcionais porque dependem de credenciais e dados reais.

## 15. Cuidados conhecidos para Thunder Client

1. `GET` nao usa body; filtros vao em `Params`.
2. Nunca envie `:id` literal. Troque por id real, como `/familias/1`.
3. `/familias/sincronizar` e `POST`, nao `GET`.
4. `/familias/desatualizadas`, `/familias/mapa` e `/familias/busca` precisam vir exatamente assim; elas ja estao antes de `/familias/:id` nas rotas para evitar colisao.
5. Para operacoes de edicao, use `x-user-profile: gestor` ou `agente_campo`.
6. Para relatorio, use `x-user-profile: gestor` ou `analista`.
