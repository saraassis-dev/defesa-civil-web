# GeoRisco Santo Andre - Mapeamento de endpoints e backend

Base atual: `documentos/wad.md`, DER novo enviado pelo grupo e implementacao em `src/`.

## 1. Decisao arquitetural

O recurso principal da API continua sendo `/familias`, mas nao existe tabela `FAMILIA` no banco. Familia e um agregado montado a partir de:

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

## 2. Estrutura real do backend

```txt
src/
  app.ts
  server.ts

  config/
    banco.config.ts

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

## 3. Observacoes importantes

1. A prioridade de evacuacao e calculada dinamicamente. A resposta traz `prioridadeEvacuacao` e `pontuacaoPrioridade`.
2. `POST /familias` salva o agregado em varias tabelas, nao em uma tabela unica.
3. `VINCULO_MORADIA_PESSOA` substitui o uso antigo de `HISTORICO_ALTERACAO`.
4. O operador de campo (`agente_campo`) pode cadastrar, editar, inativar, transferir moradores, consultar historico e remover fotos.
5. O analista consulta e exporta, mas nao altera cadastro.
6. O gestor pode consultar, filtrar, exportar e executar operacoes administrativas.
7. CSU09 foi desconsiderado conforme a orientacao mais recente.
8. A tela `/teste-supabase` existe apenas para validar manualmente se a WebAPI esta inserindo e lendo dados do Supabase.

## 4. Mapeamento geral de endpoints

| Metodo | Endpoint | RF/RN | Controller | Service | Repository | Tabelas principais |
|---|---|---|---|---|---|---|
| GET | `/` | apoio | `renderSupabasePanel` | - | - | - |
| GET | `/teste-supabase` | apoio | `renderSupabasePanel` | - | - | - |
| GET | `/health` | infraestrutura | `health` | - | - | configuracao Supabase |
| POST | `/familias` | RF001, RF003, RF004, RF005, RF007, RF014, RF015, RF016 / RN01, RN04, RN05, RN06, RN07, RN12, RN14 | `createFamily` | `createFamilyAggregate` | `createFamilyAggregate` | agregado completo |
| POST | `/familias/sincronizar` | RF002 / RN02, RN03 | `syncFamilies` | `syncOfflineFamilies` | `findByOfflineId`, `createFamilyAggregate` | agregado completo |
| POST | `/familias/prioridade` | RF005 / RN06, RN07 | `calculatePriority` | `calculatePriorityFromPayloadService` | - | sem persistencia |
| GET | `/familias/mapa` | RF006 / RN15 | `getMapPoints` | `getGroupedMapPoints` | `findMapPoints` | `MORADIA`, `ENDERECO`, `PESSOA`, `VULNERABILIDADE` |
| GET | `/familias` | RF010 | `listFamilies` | `listFamilies` | `findFamilies` | agregado completo |
| GET | `/familias/busca` | RF011, RF012 / RN10, RN13 | `searchFamilies` | `searchFamilies` | `searchFamilyAggregates` | agregado completo |
| GET | `/familias/desatualizadas` | RF020 / RN17 | `listOutdatedFamilies` | `listOutdatedFamilies` | `findOutdatedFamilies` | `MORADIA`, `VINCULO_MORADIA_PESSOA` |
| GET | `/familias/:id/historico` | RF017 / RN09, RN10 | `getFamilyHistory` | `getFamilyHistory` | `findHistoryByFamilyId` | `VINCULO_MORADIA_PESSOA` |
| GET | `/familias/:id` | RF010, RF017, RF021 / RN08, RN09 | `getFamilyById` | `getFamilyDetails` | `findFamilyAggregateById` | agregado completo |
| POST | `/familias/:id/saude` | RF004, RF009 / RN06, RN07, RN11 | `registerHealth` | `registerResidentHealth` | `findPersonInFamily`, `upsertVulnerability` | `PESSOA`, `VULNERABILIDADE` |
| POST | `/familias/:id/fotos` | RF013 | `addFamilyPhoto` | `addPhoto` | `insertPhoto` | `FOTO`, `ENDERECO` |
| DELETE | `/familias/:id/fotos/:fotoId` | RF013 / RN10 | `removeFamilyPhoto` | `removePhoto` | `deletePhotoByFamilyId` | `FOTO` |
| POST | `/familias/:id/animais` | RF018 / RN16 | `addAnimals` | `addAnimals` | `insertAnimals` | `ANIMAL` |
| PUT | `/familias/:id/responsavel` | RF014 / RN05, RN08, RN09, RN10 | `updateResponsible` | `updateResponsible` | `updatePessoa`, `updateChefe`, `insertHistory` | `PESSOA`, `CHEFE_FAMILIA`, `VINCULO_MORADIA_PESSOA` |
| PUT | `/familias/:id/residencia` | RF015, RF016 / RN07, RN08, RN09, RN10 | `updateResidence` | `updateResidence` | `updateEndereco`, `updateConstrucao`, `updateAvaliacaoRisco` | `ENDERECO`, `INFORMACOES_CONSTRUCAO`, `AVALIACAO_RISCO` |
| POST | `/familias/:id/transferir-moradores` | RF017 / RN09, RN10 | `transferResidents` | `transferResidents` | `transferResidentsByChief` | `PESSOA`, `VINCULO_MORADIA_PESSOA` |
| PUT | `/familias/:id/inativar` | RF021 / RN08, RN09, RN10 | `inactivateFamily` | `inactivateFamily` | `updateMoradiaStatus`, `insertHistory` | `MORADIA`, `VINCULO_MORADIA_PESSOA` |
| PUT | `/familias/:id` | RF017 / RN08, RN09, RN10 | `updateFamily` | `updateFamilyAggregate` | `updateFamilyAggregate`, `insertHistoryMany` | agregado completo |
| POST | `/imoveis/:id/sinais-risco` | RF016 / RN07 | `registerRiskSigns` | `registerRiskSigns` | `upsertRiskAssessment`, `insertPhoto` | `AVALIACAO_RISCO`, `FOTO` |
| GET | `/relatorios/exportar` | RF019 / RN10 | `exportReport` | `generateReportCsv` | `findReportRows` | agregado de familias |
| GET | `/territorios/:id/resumo` | RF012 / RN13 | `getTerritorySummary` | `getTerritorySummary` | `findTerritorySummary` | agregado filtrado |
| GET | `/usuarios/permissoes` | RF008 / RN10 | `getUserPermissions` | `getPermissions` | opcional | `PROFISSIONAL` |

## 5. Fluxo do cadastro principal

### `POST /familias`

1. Controller le o JSON e chama `validateCreateFamilyDto`.
2. Service aplica RN01 e RN14 antes do banco.
3. Repository valida `PROFISSIONAL`.
4. Repository cria `MORADIA`.
5. Repository cria `ENDERECO`, `INFORMACOES_CONSTRUCAO` e `AVALIACAO_RISCO`.
6. Repository cria a pessoa responsavel em `PESSOA`.
7. Repository cria o chefe em `CHEFE_FAMILIA`.
8. Repository cria cada morador em `PESSOA`, com `parentesco` e `situacao_operacional`.
9. Repository cria vinculos ativos em `VINCULO_MORADIA_PESSOA`.
10. Repository salva vulnerabilidades, fotos e animais.
11. Repository hidrata o agregado completo e devolve com prioridade calculada.

## 6. Regras de prioridade

Arquivo: `src/utils/prioridade.util.ts`.

A categoria final continua simples para leitura operacional:

- `maxima`: pontuacao maior ou igual a 100.
- `alta`: pontuacao maior ou igual a 70.
- `media`: pontuacao maior ou igual a 40.
- `baixa`: abaixo de 40.

A pontuacao diferencia prioridades dentro da mesma categoria:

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

## 7. Tela simples de validacao Supabase

Endereco:

```txt
GET /teste-supabase
```

O que ela faz:

- Monta um payload valido de cadastro.
- Envia `POST /familias`.
- Mostra a resposta crua da API.
- Lista os ultimos cadastros com `GET /familias?limite=10&incluir_inativos=true`.
- Permite verificar `/health`.

Essa tela e propositalmente simples e serve para validacao manual do backend com Supabase configurado. Se o banco estiver com a migration aplicada e existir um `PROFISSIONAL` com o ID informado, a insercao deve retornar `201` e aparecer na listagem.

## 8. Testes

Arquivos principais:

- `tests/regrasFamilia.test.ts`
- `tests/rotasSemBanco.test.ts`
- `tests/utilitariosServicos.test.ts`
- `tests/familyRoutes.test.ts`

Os testes locais cobrem DTOs, regras, permissoes, rotas sem banco, prioridade, schema novo do DER e a entrega da tela `/teste-supabase`.

Os testes com Supabase real continuam protegidos por:

```powershell
$env:RUN_SUPABASE_TESTS='true'; npm.cmd test
```
