# Rastreabilidade de endpoints, regras e testes

Este arquivo mostra onde ver cada endpoint do backend, quais requisitos e regras de negocio ele atende e quais testes cobrem o comportamento.

## Onde ver as rotas

- Rotas de familia: `src/routes/familia.routes.ts`
- Rotas de relatorio: `src/routes/relatorio.routes.ts`
- Rotas de territorio: `src/routes/territorio.routes.ts`
- Rotas de usuario: `src/routes/usuario.routes.ts`
- Rotas de saude/infra: `src/routes/saude.routes.ts`
- Agregador das rotas: `src/routes/indice.ts`

## Onde ver regras por camada

- Validacoes de entrada e DTOs: `src/dtos/familia.dto.ts`
- Regras de familia: `src/services/familia.service.ts`
- Regras de usuario/permissao: `src/services/usuario.service.ts`
- Regras de relatorio: `src/services/relatorio.service.ts`
- Regras territoriais/faixa etaria: `src/services/territorio.service.ts`
- Prioridade de evacuacao: `src/utils/prioridade.util.ts`
- Auditoria: `src/utils/auditoria.util.ts`
- Faixa etaria: `src/utils/idade.util.ts`

## Testes

- Testes de regras e DTOs: `tests/regrasFamilia.test.ts`
- Testes de rotas que nao precisam de banco: `tests/rotasSemBanco.test.ts`
- Testes de utilitarios e permissoes: `tests/utilitariosServicos.test.ts`
- Testes de integracao com Supabase real: `tests/familyRoutes.test.ts`

Os testes de integracao com Supabase ficam pulados por padrao. Para executar:

```bash
RUN_SUPABASE_TESTS=true npm test
```

No Windows PowerShell:

```powershell
$env:RUN_SUPABASE_TESTS='true'; npm.cmd test
```

## Matriz endpoint x requisito x teste

| Endpoint | Caso de uso | RF | RN | Onde esta implementado | Testes principais |
|---|---|---|---|---|---|
| `POST /familias` | CSU01, CSU02, CSU06 | RF001, RF003, RF004, RF005, RF007, RF014, RF015, RF016 | RN01, RN04, RN05, RN06, RN07, RN12, RN14 | `familia.controller.ts`, `familia.service.ts`, `familia.repository.ts`, `familia.dto.ts` | `regrasFamilia.test.ts`: validacao de moradia/endereco, responsavel, construcao, risco, parentesco, vulnerabilidade, fotos e animais. `rotasSemBanco.test.ts`: erros 400 sem acionar banco. `familyRoutes.test.ts`: criacao real com Supabase. |
| `POST /familias/sincronizar` | CSU01 FA01 | RF002 | RN02, RN03 | `syncFamilies`, `syncOfflineFamilies`, `findByOfflineId` | `regrasFamilia.test.ts`: lote invalido/vazio/valido. `rotasSemBanco.test.ts`: respostas 400. `familyRoutes.test.ts`: sincronizacao real e falha parcial. |
| `POST /familias/prioridade` | CSU01, CSU02 | RF005 | RN06, RN07 | `calculatePriority`, `calculatePriorityFromPayloadService`, `prioridade.util.ts` | `regrasFamilia.test.ts`: mobilidade reduzida, acamado, R4, R3, baixa. `rotasSemBanco.test.ts`: chamadas HTTP de prioridade. |
| `GET /familias` | CSU04 | RF010 | - | `listFamilies`, `findFamilies` | `regrasFamilia.test.ts`: filtros de paginacao. `familyRoutes.test.ts`: listagem real apenas de ativos. |
| `GET /familias/:id` | CSU04 | RF010, RF017, RF021 | RN08, RN09 | `getFamilyById`, `getFamilyDetails`, `findFamilyAggregateById` | `familyRoutes.test.ts`: coberto indiretamente por criacao/edicao/inativacao. |
| `GET /familias/busca` | CSU08 | RF011, RF012 | RN10, RN13 | `searchFamilies`, `searchFamilyAggregates`, filtros em repository | `regrasFamilia.test.ts`: normalizacao de filtros. `familyRoutes.test.ts`: busca real por nome/setor/vulnerabilidade/prioridade. |
| `GET /familias/mapa` | CSU09 | RF006 | RN15 | `getMapPoints`, `getGroupedMapPoints`, `findMapPoints` | `familyRoutes.test.ts`: pontos georreferenciados reais. |
| `POST /familias/:id/saude` | CSU02 | RF004, RF009 | RN06, RN07, RN11 | `registerHealth`, `registerResidentHealth`, `upsertVulnerability` | `regrasFamilia.test.ts`: pessoa obrigatoria, gestante/lactante. `rotasSemBanco.test.ts`: HTTP 400. `familyRoutes.test.ts`: registro real e recalculo de prioridade. |
| `POST /familias/:id/fotos` | CSU03 | RF013 | RN03 | `addFamilyPhoto`, `addPhoto`, `insertPhoto` | `regrasFamilia.test.ts`: tipo/url. `rotasSemBanco.test.ts`: HTTP 400. |
| `PUT /familias/:id/responsavel` | CSU07 parcial | RF014 | RN05, RN08, RN09, RN10 | `updateResponsible`, `updatePessoa`, `updateChefe`, historico | `rotasSemBanco.test.ts`: bloqueio por perfil antes do banco. `utilitariosServicos.test.ts`: permissoes e auditoria. |
| `PUT /familias/:id/residencia` | CSU06, CSU07 parcial | RF015, RF016 | RN07, RN08, RN09, RN10 | `updateResidence`, `updateEndereco`, `updateConstrucao`, `updateAvaliacaoRisco` | `rotasSemBanco.test.ts`: bloqueio por perfil. `regrasFamilia.test.ts`: risco e update DTO. |
| `POST /imoveis/:id/sinais-risco` | CSU06 | RF016 | RN07 | `registerRiskSigns`, `upsertRiskAssessment`, `addPhoto` | Coberto por testes de risco/DTO; integracao real recomendada com `RUN_SUPABASE_TESTS=true`. |
| `PUT /familias/:id` | CSU07 | RF017 | RN08, RN09, RN10 | `updateFamily`, `updateFamilyAggregate`, `insertHistoryMany` | `regrasFamilia.test.ts`: update DTO. `rotasSemBanco.test.ts`: bloqueio por perfil. `familyRoutes.test.ts`: update real e historico. |
| `POST /familias/:id/animais` | CSU05 | RF018 | RN16 | `addAnimals`, `insertAnimals` | `regrasFamilia.test.ts`: DTO de animal e especie no cadastro. `rotasSemBanco.test.ts`: body invalido. |
| `GET /relatorios/exportar` | CSU10 | RF019 | RN10 | `exportReport`, `generateReportCsv`, `findReportRows`, `csv.util.ts` | `rotasSemBanco.test.ts`: bloqueio de agente. `utilitariosServicos.test.ts`: CSV e permissao. `familyRoutes.test.ts`: exportacao real para gestor. |
| `GET /territorios/:id/resumo` | CSU08 | RF012 | RN13 | `getTerritorySummary`, `calculateAgeGroups`, `findTerritorySummary` | `utilitariosServicos.test.ts`: faixas etarias RN13. Integracao territorial real recomendada com banco. |
| `GET /familias/desatualizadas` | Painel gestor | RF020 | RN17 | `listOutdatedFamilies`, `findOutdatedFamilies` | Coberto por regra de service/repository; teste com banco recomendado para cutoff de 12 meses. |
| `PUT /familias/:id/inativar` | CSU11 | RF021 | RN08, RN09, RN10 | `inactivateFamily`, `updateMoradiaStatus`, `insertHistory` | `rotasSemBanco.test.ts`: bloqueio por perfil. `familyRoutes.test.ts`: inativacao real e bloqueio de edicao posterior. |
| `GET /usuarios/permissoes` | Acesso/perfil | RF008 | RN10 | `getUserPermissions`, `getPermissions`, `usuario.service.ts` | `rotasSemBanco.test.ts`: perfil default/header. `utilitariosServicos.test.ts`: gestor, analista, agente, permissoes de editar/exportar/inativar. |
| `GET /health` | Infraestrutura | RNF suporte | - | `saude.controller.ts`, `banco.config.ts` | `rotasSemBanco.test.ts`: status, Supabase configurado, pooler. |

## Situacao atual dos testes

Com `npm.cmd test`:

- Total: 119 testes
- Passando localmente: 108
- Falhando: 0
- Pulados: 11

Os 11 pulados sao testes de integracao que dependem de banco Supabase real. Eles ficam protegidos por `RUN_SUPABASE_TESTS=true` para nao poluir execucao local.

## Observacoes de qualidade

- A maior cobertura local esta em regras de negocio, DTOs, permissoes e rotas que falham antes do banco.
- Endpoints que exigem leitura/escrita real no Supabase tem testes de integracao separados.
- Para aumentar ainda mais a robustez, o proximo passo ideal e criar um banco Supabase/Postgres de teste e rodar todos os endpoints com `RUN_SUPABASE_TESTS=true` no CI.
