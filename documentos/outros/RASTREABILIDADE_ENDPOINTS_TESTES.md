# Rastreabilidade de endpoints, regras e testes

Este arquivo mostra onde ver cada endpoint do backend, quais requisitos e regras de negocio ele atende e quais testes cobrem o comportamento.

## Onde ver

- Rotas de familia: `src/routes/familia.routes.ts`
- Regras de familia: `src/services/familia.service.ts`
- Acesso ao banco: `src/repositories/familia.repository.ts`
- DTOs e validacoes: `src/dtos/familia.dto.ts`
- Prioridade de evacuacao: `src/utils/prioridade.util.ts`
- Schema do DER novo: `src/database/migration/migracao.sql`
- Models do banco: `src/database/models/georisco.model.ts`
- Tela de teste Supabase: `src/views/painel-supabase.view.ts`

O DER novo removeu `MEMBRO` e `HISTORICO_ALTERACAO`. O cadastro agora usa `PESSOA.parentesco`, `PESSOA.situacao_operacional` e a tabela `VINCULO_MORADIA_PESSOA` para registrar vinculo, transferencia e historico.

## Ordem de prioridade dos endpoints

1. `POST /familias` - RF001, RF003, RF004, RF005, RF007, RF014, RF015, RF016
2. `POST /familias/sincronizar` - RF002
3. `POST /familias/:id/saude` - RF004, RF009
4. `POST /familias/prioridade` - RF005
5. `GET /familias/mapa` - RF006
6. `GET /usuarios/permissoes` - RF008
7. `GET /familias` - RF010
8. `GET /familias/:id` - RF010, RF017, RF021
9. `GET /familias/busca` - RF011, RF012
10. `GET /territorios/:id/resumo` - RF012
11. `POST /familias/:id/fotos` - RF013
12. `DELETE /familias/:id/fotos/:fotoId` - RF013, RN10
13. `PUT /familias/:id/responsavel` - RF014
14. `PUT /familias/:id/residencia` - RF015, RF016
15. `POST /imoveis/:id/sinais-risco` - RF016
16. `PUT /familias/:id` - RF017
17. `GET /familias/:id/historico` - RF017, RN09
18. `POST /familias/:id/transferir-moradores` - RF017, RN09
19. `POST /familias/:id/animais` - RF018
20. `GET /relatorios/exportar` - RF019
21. `GET /familias/desatualizadas` - RF020
22. `PUT /familias/:id/inativar` - RF021
23. `GET /health` - suporte de infraestrutura
24. `GET /teste-supabase` - tela de apoio para validar insercao e leitura no Supabase

CSU09 foi desconsiderado conforme orientacao mais recente.

## Regras principais atendidas

- Operador de campo (`agente_campo`) pode cadastrar, editar, inativar, transferir moradores, consultar historico e remover fotos do cadastro.
- Analista consulta e exporta informacoes, mas nao altera cadastros.
- Gestor consulta, filtra, exporta e tambem pode executar operacoes administrativas.
- A prioridade usa categoria (`baixa`, `media`, `alta`, `maxima`) e tambem uma pontuacao interna. Isso diferencia prioridades dentro da mesma categoria, por exemplo R4 com PCD fica acima de R4 sem vulnerabilidade adicional.
- Fotos removidas pelo endpoint `DELETE /familias/:id/fotos/:fotoId` sao apagadas do cadastro.
- Transferencia move moradores da moradia de origem para a moradia de destino e encerra o vinculo antigo.

## Matriz endpoint x requisito x teste

| Endpoint | Caso de uso | RF/RN | Implementacao | Testes principais |
|---|---|---|---|---|
| `POST /familias` | Cadastro de chefe, moradia e moradores | RF001, RF003, RF004, RF005, RF007, RF014, RF015, RF016 / RN01, RN04, RN05, RN06, RN07, RN12, RN14 | controller, service, repository, DTO, migration | `regrasFamilia.test.ts`, `rotasSemBanco.test.ts`, integracao Supabase opcional |
| `POST /familias/sincronizar` | Sincronizacao offline | RF002 / RN02, RN03 | `syncFamilies`, `syncOfflineFamilies`, `findByOfflineId` | lote invalido, vazio, valido e falha parcial |
| `POST /familias/prioridade` | Calculo de prioridade | RF005 / RN06, RN07 | `prioridade.util.ts` | categoria por mobilidade/risco e pontuacao entre prioridades |
| `GET /familias` | Listagem paginada | RF010 | `listFamilies`, `findFamilies` | filtros de paginacao e integracao opcional |
| `GET /familias/:id` | Detalhe do agregado | RF010, RF017, RF021 / RN08, RN09 | `getFamilyDetails`, `hydrateFamily` | coberto indiretamente por fluxos de criacao, edicao e inativacao |
| `GET /familias/busca` | Filtros operacionais do gestor | RF011, RF012 / RN10, RN13 | `searchFamilies`, `applyFamilyFilters` | normalizacao de filtros e ordenacao por prioridade |
| `GET /familias/mapa` | Pontos georreferenciados | RF006 / RN15 | `getGroupedMapPoints` | integracao opcional; alerta sem coordenadas no service |
| `POST /familias/:id/saude` | Vulnerabilidades do morador | RF004, RF009 / RN06, RN07, RN11 | `registerResidentHealth`, `upsertVulnerability` | pessoa obrigatoria, gestante/lactante, recalculo de prioridade |
| `POST /familias/:id/fotos` | Cadastro de foto | RF013 | `addFamilyPhoto`, `insertPhoto` | tipo e URL obrigatorios |
| `DELETE /familias/:id/fotos/:fotoId` | Remocao de foto | RF013 / RN10 | `removeFamilyPhoto`, `removePhoto`, `deletePhotoByFamilyId` | bloqueio de analista antes do banco |
| `PUT /familias/:id/responsavel` | Edicao do chefe | RF014 / RN05, RN08, RN09, RN10 | `updateResponsible`, `updatePessoa`, `updateChefe` | permissao e auditoria |
| `PUT /familias/:id/residencia` | Edicao da moradia | RF015, RF016 / RN07, RN08, RN09, RN10 | `updateResidence`, `updateEndereco`, `updateConstrucao`, `updateAvaliacaoRisco` | permissao, risco e update DTO |
| `POST /imoveis/:id/sinais-risco` | Sinais de risco no imovel | RF016 / RN07 | `registerRiskSigns` | coberto por DTOs de risco/foto; integracao recomendada |
| `PUT /familias/:id` | Edicao completa do cadastro | RF017 / RN08, RN09, RN10 | `updateFamilyAggregate`, `insertHistoryMany` | permissao, DTO e integracao opcional |
| `GET /familias/:id/historico` | Historico do cadastro | RF017 / RN09, RN10 | `getFamilyHistory`, `findHistoryByFamilyId` | bloqueio de analista antes do banco |
| `POST /familias/:id/transferir-moradores` | Transferencia de moradores | RF017 / RN09, RN10 | `transferResidents`, `transferResidentsByChief` | destino obrigatorio e bloqueio de analista |
| `POST /familias/:id/animais` | Animais da moradia | RF018 / RN16 | `addAnimals`, `insertAnimals` | especie obrigatoria e DTO de animal |
| `GET /relatorios/exportar` | Exportacao CSV | RF019 / RN10 | `generateReportCsv`, `csv.util.ts` | permissao e serializacao CSV |
| `GET /territorios/:id/resumo` | Resumo territorial | RF012 / RN13 | `getTerritorySummary`, `calculateAgeGroups` | faixas etarias |
| `GET /familias/desatualizadas` | Alerta de cadastro antigo | RF020 / RN17 | `listOutdatedFamilies`, `findOutdatedFamilies` | cutoff de 12 meses recomendado com banco real |
| `PUT /familias/:id/inativar` | Inativacao de cadastro | RF021 / RN08, RN09, RN10 | `inactivateFamily`, `updateMoradiaStatus`, `insertHistory` | permissao e integracao opcional |
| `GET /usuarios/permissoes` | Permissoes por perfil | RF008 / RN10 | `getPermissions` | gestor, analista, agente e perfil desconhecido |
| `GET /health` | Verificacao local | Infra | `saude.controller.ts`, `banco.config.ts` | status, Supabase e pooler |
| `GET /teste-supabase` | Validacao manual | Apoio tecnico | `visualizacao.controller.ts`, `painel-supabase.view.ts` | entrega HTML e referencia `/familias` |

## Situacao atual dos testes

Com `npm.cmd test`:

- Total: 132 testes
- Passando localmente: 121
- Falhando: 0
- Pulados: 11

Os 11 pulados sao testes de integracao com Supabase real. Para executar:

```powershell
$env:RUN_SUPABASE_TESTS='true'; npm.cmd test
```

## Validacao HTTP real

Tambem foi feita uma bateria HTTP local, equivalente ao fluxo que seria testado no Thunder Client, com o backend rodando em uma porta temporaria e gravando no Supabase.

Resultado: `TOTAL_FAIL=0`.

Endpoints validados com resposta 2xx:

- `GET /`
- `GET /teste-supabase`
- `GET /health`
- `GET /usuarios/permissoes`
- `POST /familias/prioridade`
- `POST /familias`
- `POST /familias/sincronizar`
- `GET /familias`
- `GET /familias/busca`
- `GET /familias/mapa`
- `GET /familias/desatualizadas`
- `GET /familias/:id`
- `GET /familias/:id/historico`
- `POST /familias/:id/saude`
- `POST /familias/:id/fotos`
- `DELETE /familias/:id/fotos/:fotoId`
- `POST /familias/:id/animais`
- `PUT /familias/:id/responsavel`
- `PUT /familias/:id/residencia`
- `POST /imoveis/:id/sinais-risco`
- `PUT /familias/:id`
- `POST /familias/:id/transferir-moradores`
- `GET /territorios/:id/resumo`
- `GET /relatorios/exportar`
- `PUT /familias/:id/inativar`
