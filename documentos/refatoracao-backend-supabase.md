# Refatoracao do Backend para Supabase Relacional

## Status da Implementacao

Esta refatoracao foi aplicada no backend. A API publica continua usando `/familias`, mas a persistencia foi alinhada ao modelo fisico planejado:

- `familia.id` representa `moradia.id`.
- `moradores[].id` representa `pessoa.id`.
- O repository nao usa mais a tabela agregada `familias`.
- O campo `offlineId` foi removido do fluxo de dominio.
- O historico usa `historico_alteracao`, conforme a migration.
- Nao existe mais fallback em memoria no repository. Sem Supabase configurado, a API nao inicia e nao aceita operacoes fora do PostgreSQL.
- Os requests e responses atuais estao documentados em `documentos/endpoints-backend.md`.

## Diagnostico Inicial

A verificacao do repositorio mostrou que o backend carregava uma decisao de prototipo: a entidade `Family` representava uma familia inteira como um agregado JSON unico. Isso aparecia em `src/types/family.types.ts`, `src/models/family.model.ts`, `src/services/family.service.ts` e `src/repositories/family.repository.ts`.

Essa estrutura nao esta alinhada com o planejamento principal do projeto. O WAD define `moradia` como entidade central do dominio, e a migration SQL materializa esse desenho em tabelas normalizadas: `profissional`, `moradia`, `endereco`, `informacoes_construcao`, `avaliacao_risco`, `pessoa`, `chefe_de_familia`, `membro`, `vulnerabilidade`, `animal`, `foto` e `historico_alteracao`.

O campo `offlineId` tambem nao faz parte do modelo fisico. Ele aparece no codigo, no README e em testes como uma solucao de idempotencia para sincronizacao offline, mas nao existe na migration nem nos atributos documentados das entidades. A documentacao fala em sincronizacao offline por RF002/RN02/RN03, mas nao define uma coluna chamada `offline_id`.

## Evidencias

- `documentos/wad.md` define RF002 como salvamento offline e sincronizacao quando houver conexao.
- `documentos/wad.md` define RN03 como armazenamento local e sincronizacao posterior.
- `documentos/wad.md` tambem registra idempotencia por `offlineId` na secao de evolucao do prototipo, mas isso nao aparece no modelo relacional.
- `src/migration/migration.sql` nao cria tabela `familias`.
- `src/migration/migration.sql` nao cria coluna `offline_id`.
- `src/migration/migration.sql` cria `historico_alteracao`, no singular, enquanto o repository atual usa `historico_alteracoes`.
- Antes da refatoracao, `src/repositories/family.repository.ts` usava a tabela `familias`, que nao existe na migration.
- Antes da refatoracao, `src/types/family.types.ts` incluia `offlineId` e `sincronizadoEm` dentro de `Family`, mas esses campos nao existem como colunas do modelo fisico.
- Antes da refatoracao, `src/models/family.model.ts` gerava ids como `familia-${Date.now()}` e `morador-${Date.now()}`, mas a migration usa `BIGSERIAL`.
- Antes da refatoracao, `src/dtos/family.dto.ts` aceitava payload simplificado, mas a migration exige campos como `pessoa.data_nascimento`, `pessoa.sexo`, `moradia.id_profissional`, `informacoes_construcao.numero_pavimentos`, `tipo_construcao`, `uso_imovel`, `condicao_ocupacao` e `grau_risco`.

## Decisao Recomendada

Remover `offlineId` como campo de dominio de `Family`.

Para manter RF002/RN03 sem inventar campo fora do modelo, ha duas opcoes tecnicamente honestas:

1. Usar o `id` da propria `moradia` como chave de sincronizacao quando o cadastro ja existir no servidor.
2. Criar uma tabela explicita de controle de sincronizacao, por exemplo `sincronizacao_offline`, ligada a `moradia`, se a equipe quiser idempotencia real por cadastro local.

A opcao 2 e melhor para offline-first, mas exige atualizar o modelo fisico e a documentacao. Se a equipe nao quer ampliar o banco agora, a opcao 1 remove o campo nao planejado e simplifica o MVP.

## Refatoracao Alvo

Manter a API publica com rotas `/familias`, porque o WAD usa esse vocabulário para o usuario final, mas trocar a persistencia interna para as tabelas relacionais.

### Controller

Responsabilidade:

- Receber requisicoes HTTP.
- Ler body/query/params.
- Chamar service.
- Retornar status e JSON.

Nao deve conhecer nomes de tabelas do Supabase.

### Service

Responsabilidade:

- Validar regras de negocio RN01 a RN17.
- Calcular prioridade de evacuacao.
- Orquestrar criacao de moradia, endereco, pessoas, chefe de familia e vulnerabilidades.
- Montar respostas agregadas para a API.

### Model

Responsabilidade:

- Representar entidades do dominio de acordo com a modelagem real: `Moradia`, `Endereco`, `Pessoa`, `ChefeDeFamilia`, `Vulnerabilidade`, `Animal`, `Foto`, `HistoricoAlteracao`.
- Evitar que o dominio dependa diretamente de formato JSON agregado usado pelo frontend.

### Repository

Responsabilidade:

- Fazer CRUD nas tabelas reais do Supabase.
- Encapsular joins e queries.
- Mapear linhas snake_case do banco para objetos usados pelo service.

O repository nao deve inserir em `familias`, porque essa tabela nao faz parte da migration planejada.

## Mapa de Persistencia do POST /familias

Payload publico sugerido:

```json
{
  "idProfissional": 1,
  "responsavel": {
    "nomeCompleto": "Maria Silva",
    "dataNascimento": "1980-05-10",
    "sexo": "feminino",
    "nomeSocial": "Maria",
    "cpf": "123.456.789-00"
  },
  "moradia": {
    "destinoEvacuacao": "Abrigo Municipal",
    "meioRecebimentoAlerta": "WhatsApp"
  },
  "endereco": {
    "rua": "Rua A",
    "numero": "100",
    "bairro": "Vila Luzita",
    "cidade": "Santo Andre",
    "estado": "SP",
    "coordenadas": {
      "latitude": -23.7,
      "longitude": -46.5
    }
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
    "observacoes": "Encosta com sinais de erosao"
  },
  "moradores": [
    {
      "nomeCompleto": "Joao Silva",
      "dataNascimento": "2015-08-20",
      "sexo": "masculino",
      "parentesco": "filho",
      "vulnerabilidade": {
        "tipoMobilidade": "normal",
        "tipoDeficiencia": "nenhuma"
      }
    }
  ]
}
```

Fluxo de insert:

1. Inserir `moradia`.
2. Inserir `endereco` com `id_moradia`.
3. Inserir `informacoes_construcao` com `id_moradia`.
4. Inserir `avaliacao_risco` com `id_moradia`.
5. Inserir a pessoa responsavel em `pessoa`.
6. Inserir `chefe_de_familia` ligando `id_moradia` e `id_pessoa`.
7. Inserir demais moradores em `pessoa`.
8. Inserir vinculos em `membro`.
9. Inserir ou atualizar `vulnerabilidade` por pessoa.
10. Retornar um agregado montado por SELECTs/joins, com `id` representando `moradia.id`.

## Ajustes Necessarios por Arquivo

### `src/types/family.types.ts`

- Remover `offlineId` e `sincronizadoEm` de `FamilyPayload` e `Family`.
- Trocar `id` textual por `number` quando representar ids do banco.
- Criar tipos separados para payload publico e entidades persistidas.
- Adicionar campos exigidos pela migration: `idProfissional`, `dataNascimento`, `sexo`, `construcao`, `avaliacaoRisco`, `parentesco`.

### `src/models/family.model.ts`

- Parar de gerar ids com `Date.now()`.
- Manter somente regras puras: normalizacao de mobilidade e calculo de prioridade.
- Calcular prioridade a partir de `grauRisco` de `informacoes_construcao` e `vulnerabilidade.tipo_mobilidade`.

### `src/dtos/family.dto.ts`

- Validar campos obrigatorios de acordo com a migration.
- Validar enums exatamente como o banco espera: `sexo`, `tipo_construcao`, `uso_imovel`, `condicao_ocupacao`, `grau_risco`, `parentesco`, `tipo_mobilidade`.
- Transformar camelCase da API para snake_case no boundary ou em mappers dedicados.

### `src/repositories/family.repository.ts`

- Substituir acesso a `familias` por inserts/selects nas tabelas reais.
- Corrigir tabela de historico para `historico_alteracao`.
- Implementar transacao via RPC SQL no Supabase ou, no minimo, inserts sequenciais com compensacao/erro claro.
- Criar metodos mais expressivos: `createFamilyAggregate`, `findFamilyAggregateByMoradiaId`, `searchFamilyAggregates`, `updateMoradiaStatus`, `upsertVulnerability`.

### `src/services/family.service.ts`

- Orquestrar o caso de uso, nao depender de estrutura de array em memoria.
- Remover deduplicacao por `offlineId`.
- Para sincronizacao, processar lote de cadastros validos e retornar ids de `moradia`.
- Registrar historico usando `id_moradia` e `id_profissional`.

### `README.md`

- Remover exemplos com `offlineId`.
- Atualizar o corpo de `POST /familias` para refletir campos obrigatorios reais.
- Explicar que `/familias` e uma API agregada sobre a entidade central `moradia`.

### `tests/familyRoutes.test.ts`

- Remover dependencias de `offlineId`.
- Atualizar payloads para incluir os campos obrigatorios do modelo fisico.
- Separar testes unitarios de service/model dos testes de repository.
- Os testes de integracao devem rodar somente contra Supabase/PostgreSQL real, habilitados explicitamente por `RUN_SUPABASE_TESTS=true`. O repository de producao nao deve salvar em memoria.

## Ordem Segura de Implementacao

1. Criar novos tipos alinhados ao banco sem apagar os antigos.
2. Criar mappers entre payload publico e linhas das tabelas.
3. Refatorar repository para ler/escrever em `moradia` e tabelas relacionadas.
4. Atualizar service para usar o agregado `moradia`.
5. Remover `offlineId` do service, model, types, README e testes.
6. Ajustar testes para o payload real.
7. Rodar build e testes.
8. Validar manualmente no Thunder Client contra Supabase.

## Observacao Sobre Transacoes

Supabase JS nao oferece uma API de transacao multi-step direta no client REST. Para um cadastro familiar completo, a opcao mais consistente e criar uma funcao SQL/RPC no Supabase, por exemplo `criar_cadastro_familiar(payload jsonb)`, que executa todos os inserts dentro de uma unica transacao no PostgreSQL.

Sem RPC, um erro no meio do fluxo pode deixar `moradia` criada sem `pessoa`, `endereco` ou `vulnerabilidade`. Isso fere a integridade operacional esperada pelo WAD.
