 # GeoRisco Santo André — Mapeamento de endpoints e arquitetura backend integrada

Base analisada: `documentos/wad.md` e `src/migration/migration.sql` do ZIP enviado.

## 1. Decisão arquitetural principal

A documentação chama o recurso principal de **família**, mas a migration **não possui tabela `familia`**. No banco, a família deve ser tratada como um **agregado de domínio** cujo registro principal é a tabela `moradia`, conectada às tabelas:

- `profissional`
- `moradia`
- `endereco`
- `informacoes_construcao`
- `avaliacao_risco`
- `pessoa`
- `chefe_de_familia`
- `membro`
- `vulnerabilidade`
- `animal`
- `foto`
- `historico_alteracao`

Portanto, no backend, os endpoints `/familias` não devem tentar inserir em uma tabela chamada `familia`. Eles devem montar e persistir um agregado envolvendo várias tabelas da migration.

## 2. Estrutura de arquivos recomendada

```txt
src/
  app.ts
  server.ts

  config/
    env.ts
    database.ts

  database/
    supabase.client.ts
    database.types.ts

  routes/
    family.routes.ts
    health.routes.ts
    report.routes.ts
    territory.routes.ts
    user.routes.ts
    index.ts

  controllers/
    family.controller.ts
    health.controller.ts
    report.controller.ts
    territory.controller.ts
    user.controller.ts

  services/
    family.service.ts
    report.service.ts
    territory.service.ts
    user.service.ts

  repositories/
    family.repository.ts
    report.repository.ts
    territory.repository.ts
    user.repository.ts

  dtos/
    family.dto.ts
    report.dto.ts
    common.dto.ts

  types/
    domain.types.ts
    http.types.ts

  middlewares/
    async-handler.middleware.ts
    error.middleware.ts
    auth-profile.middleware.ts

  utils/
    priority.util.ts
    age.util.ts
    csv.util.ts
    audit.util.ts
```

## 3. Observações importantes antes da implementação

1. **Prioridade de evacuação não existe como coluna na migration.** Ela deve ser calculada dinamicamente com base em `vulnerabilidade.tipo_mobilidade` e `informacoes_construcao.grau_risco`, ou a migration deve receber uma coluna/materialized view para persistir a prioridade.
2. **RF002/RN03 exige sincronização offline**, mas a migration não possui `offline_id`, `sincronizado_em` ou tabela de fila. Para idempotência real, recomenda-se adicionar `offline_id UNIQUE` em `moradia` ou criar uma tabela `sincronizacao_offline`.
3. **RF020/RN17 exige alerta de desatualização após 12 meses.** A migration tem `moradia.data_criacao` e `historico_alteracao.data_alteracao`. É possível calcular a última interação com `MAX(historico_alteracao.data_alteracao)`, mas o ideal é adicionar `moradia.data_ultima_confirmacao` ou `moradia.data_atualizacao`.
4. **RF012 usa `/territorios/{id}/resumo`, mas não existe tabela `territorio`.** O backend pode tratar `id` como `avaliacao_risco.area_risco` ou criar uma entidade `territorio/setor_risco` em migration futura.
5. **Controle de acesso real depende de autenticação.** A migration possui `profissional.cargo`, mas o backend precisa receber o perfil por token/sessão/middleware. Enquanto não houver auth, usar header `x-user-profile` ou query `perfil` apenas como protótipo.

---

# 4. Mapeamento geral de endpoints

| Método | Endpoint | RF | RN | Caso de uso | Controller | Service | Repository | Tabelas principais |
|---|---|---|---|---|---|---|---|---|
| POST | `/familias` | RF001, RF003, RF004, RF005, RF007, RF014, RF015, RF016 | RN01, RN04, RN05, RN06, RN07, RN12, RN14 | CSU01, CSU02, CSU06 | `createFamily` | `createFamilyAggregate` | `createFamilyAggregate` | `moradia`, `endereco`, `informacoes_construcao`, `avaliacao_risco`, `pessoa`, `chefe_de_familia`, `membro`, `vulnerabilidade` |
| POST | `/familias/sincronizar` | RF002 | RN02, RN03 | CSU01 FA01 | `syncFamilies` | `syncOfflineFamilies` | `createFamilyAggregate`, `findByOfflineId` | mesmas de cadastro + campo/tabela de offline |
| POST | `/familias/prioridade` | RF005 | RN06, RN07 | CSU01/CSU02 | `calculatePriority` | `calculatePriorityFromPayload` | opcional | sem persistência obrigatória |
| GET | `/familias` | RF010 | — | CSU04 | `listFamilies` | `listFamilies` | `findFamilies` | todas do agregado, leitura resumida |
| GET | `/familias/{id}` | RF010, RF017, RF021 | RN08, RN09 | CSU04 | `getFamilyById` | `getFamilyDetails` | `findFamilyAggregateById` | todas do agregado + `historico_alteracao` |
| GET | `/familias/busca` | RF011, RF012 | RN10, RN13 | CSU08 | `searchFamilies` | `searchFamilies` | `searchFamilyAggregates` | `moradia`, `endereco`, `avaliacao_risco`, `pessoa`, `vulnerabilidade`, `informacoes_construcao` |
| GET | `/familias/mapa` | RF006 | RN15 | CSU09 | `getMapPoints` | `getGroupedMapPoints` | `findMapPoints` | `moradia`, `endereco`, `pessoa`, `vulnerabilidade`, `avaliacao_risco` |
| POST | `/familias/{id}/saude` | RF004, RF009 | RN06, RN07, RN11 | CSU02 | `registerHealth` | `registerResidentHealth` | `upsertVulnerability`, `findFamilyAggregateById` | `pessoa`, `vulnerabilidade`, `informacoes_construcao` |
| POST | `/familias/{id}/fotos` | RF013 | RN03 | CSU03 | `addFamilyPhoto` | `addPhoto` | `insertPhoto`, `findEnderecoByMoradiaId` | `foto`, `endereco` |
| PUT | `/familias/{id}/responsavel` | RF014 | RN05, RN08, RN09 | CSU07 parcial | `updateResponsible` | `updateResponsible` | `updatePessoa`, `updateChefe`, `insertHistory` | `pessoa`, `chefe_de_familia`, `historico_alteracao` |
| PUT | `/familias/{id}/residencia` | RF015, RF016 | RN07, RN08, RN09 | CSU06/CSU07 parcial | `updateResidence` | `updateResidence` | `updateEndereco`, `updateConstrucao`, `updateAvaliacaoRisco`, `insertHistory` | `endereco`, `informacoes_construcao`, `avaliacao_risco`, `historico_alteracao` |
| POST | `/imoveis/{id}/sinais-risco` | RF016 | RN07 | CSU06 | `registerRiskSigns` | `registerRiskSigns` | `upsertRiskAssessment`, `insertPhoto?` | `avaliacao_risco`, `foto` |
| PUT | `/familias/{id}` | RF017 | RN08, RN09, RN10 | CSU07 | `updateFamily` | `updateFamilyAggregate` | `updateFamilyAggregate`, `insertHistoryMany` | todas do agregado + `historico_alteracao` |
| POST | `/familias/{id}/animais` | RF018 | RN16 | CSU05 | `addAnimals` | `addAnimals` | `insertAnimals` | `animal` |
| GET | `/relatorios/exportar` | RF019 | RN10 | CSU10 | `exportReport` | `generateReportCsv` | `findReportRows` | agregado de famílias |
| GET | `/territorios/{id}/resumo` | RF012 | RN13 | CSU08 | `getTerritorySummary` | `getTerritorySummary` | `findTerritorySummary` | `endereco`, `avaliacao_risco`, `pessoa`, `vulnerabilidade` |
| GET | `/familias/desatualizadas` | RF020 | RN17 | painel gestor | `listOutdatedFamilies` | `listOutdatedFamilies` | `findOutdatedFamilies` | `moradia`, `historico_alteracao` |
| PUT | `/familias/{id}/inativar` | RF021 | RN08, RN09, RN10 | CSU11 | `inactivateFamily` | `inactivateFamily` | `updateMoradiaStatus`, `insertHistory` | `moradia`, `historico_alteracao` |
| GET | `/usuarios/permissoes` | RF008 | RN10 | acesso/perfil | `getUserPermissions` | `getPermissions` | `findProfessionalById?` | `profissional` |
| GET | `/health` | RNF suporte | — | infraestrutura | `health` | — | — | conexão Supabase |

---

# 5. Fluxo por endpoint em camadas

## 5.1. `POST /familias` — Cadastro completo de família

**RFs:** RF001, RF003, RF004, RF005, RF007, RF014, RF015, RF016  
**RNs:** RN01, RN04, RN05, RN06, RN07, RN12, RN14  
**Casos de uso:** CSU01, CSU02, CSU06

### Controller
`FamilyController.createFamily(req, res)`

Responsabilidades:
- Ler body JSON.
- Chamar `validateCreateFamilyDto`.
- Delegar para `FamilyService.createFamilyAggregate`.
- Responder `201 Created` ou erro `400/409/500`.

### Service
`FamilyService.createFamilyAggregate(dto)`

Responsabilidades:
- Aplicar RN01: cadastro só inicia se houver moradia/endereço.
- Aplicar RN05: `nome_social` apenas em `chefe_de_familia`.
- Aplicar RN06: se houver `tipo_mobilidade = reduzida|acamado`, prioridade calculada como máxima.
- Aplicar RN07: `grau_risco` obrigatório e usado no cálculo.
- Aplicar RN12: parentesco dos membros relativo ao chefe.
- Aplicar RN14: coordenadas manuais só se houver justificativa/falha GPS.
- Montar agregado `moradia + endereço + construção + avaliação + pessoas + chefe + membros + vulnerabilidades`.
- Delegar persistência ao repository.

### Repository
`FamilyRepository.createFamilyAggregate(dto)`

Ordem de persistência conforme FKs da migration:
1. Validar `profissional` em `profissional`.
2. Inserir `moradia`.
3. Inserir `endereco`.
4. Inserir `informacoes_construcao`.
5. Inserir `avaliacao_risco`.
6. Inserir pessoa responsável em `pessoa`.
7. Inserir responsável em `chefe_de_familia`.
8. Inserir demais moradores em `pessoa`.
9. Inserir vínculos em `membro`.
10. Inserir vulnerabilidades em `vulnerabilidade`.
11. Opcionalmente inserir fotos em `foto` e animais em `animal`, se vierem no payload.
12. Retornar agregado completo.

### Banco de dados
Tabelas: `profissional`, `moradia`, `endereco`, `informacoes_construcao`, `avaliacao_risco`, `pessoa`, `chefe_de_familia`, `membro`, `vulnerabilidade`, `foto`, `animal`.

---

## 5.2. `POST /familias/sincronizar` — Sincronização offline

**RF:** RF002  
**RNs:** RN02, RN03  
**Caso:** CSU01 FA01

### Controller
`FamilyController.syncFamilies(req, res)`

### Service
`FamilyService.syncOfflineFamilies(dto)`

Regras:
- Recebe lote `cadastros[]`.
- Valida cada item individualmente.
- Usa `offlineId` para idempotência.
- Se cadastro já existir, retorna como reutilizado, sem duplicar.
- Se cadastro for inválido, registra falha apenas naquele item.

### Repository
- `findByOfflineId(offlineId)`
- `createFamilyAggregate(cadastro)`

### Banco
Atualmente a migration não tem `offline_id`. Para execução real, adicionar em `moradia`:

```sql
ALTER TABLE moradia ADD COLUMN IF NOT EXISTS offline_id TEXT UNIQUE;
ALTER TABLE moradia ADD COLUMN IF NOT EXISTS sincronizado_em TIMESTAMP;
```

---

## 5.3. `POST /familias/prioridade` — Cálculo de prioridade

**RF:** RF005  
**RNs:** RN06, RN07

### Controller
`FamilyController.calculatePriority(req, res)`

### Service
`FamilyService.calculatePriorityFromPayload(payload)`

Regra de cálculo mínima:
1. Se existir morador `tipo_mobilidade = acamado` ou `reduzida`, prioridade = `maxima`.
2. Senão, se `grau_risco = R4`, prioridade = `alta`.
3. Senão, se `grau_risco = R3`, prioridade = `media`.
4. Senão, `baixa`.

### Banco
Não precisa persistir. Se quiser persistir, criar coluna em `moradia` ou view calculada.

---

## 5.4. `GET /familias` — Listagem de cadastros

**RF:** RF010  
**Caso:** CSU04

### Controller
`FamilyController.listFamilies(req, res)`

Query params recomendados:
- `pagina`
- `limite`
- `incluir_inativos`

### Service
`FamilyService.listFamilies(filters)`

Regras:
- Por padrão, listar apenas `moradia.status = ativo`.
- Paginar resultados.

### Repository
`FamilyRepository.findFamilies(filters)`

### Banco
Leitura agregada de `moradia`, `endereco`, `chefe_de_familia`, `pessoa`, `informacoes_construcao`, `avaliacao_risco`, `vulnerabilidade`.

---

## 5.5. `GET /familias/{id}` — Detalhe completo do cadastro

**RFs:** RF010, RF017, RF021  
**RNs:** RN08, RN09  
**Caso:** CSU04

Esse endpoint não aparece de forma explícita na matriz RF→RN→Endpoint, mas é necessário para cumprir o CSU04, pois a documentação diz que o usuário seleciona um cadastro e visualiza dados completos e histórico.

### Controller
`FamilyController.getFamilyById(req, res)`

### Service
`FamilyService.getFamilyDetails(id)`

### Repository
`FamilyRepository.findFamilyAggregateById(id)`

### Banco
Retorna agregado completo + `historico_alteracao`.

---

## 5.6. `GET /familias/busca` — Filtros operacionais

**RFs:** RF011, RF012  
**RNs:** RN10, RN13  
**Caso:** CSU08

### Controller
`FamilyController.searchFamilies(req, res)`

Filtros recomendados:
- `nome`
- `bairro`
- `area_risco`
- `setor_risco`
- `grau_risco`
- `vulnerabilidade`
- `tipo_mobilidade`
- `tipo_deficiencia`
- `gestante`
- `lactante`
- `prioridade`

### Service
`FamilyService.searchFamilies(filters, userProfile)`

Regras:
- Aplicar RN10 se a busca for restrita a gestor/analista.
- Aplicar RN13 calculando faixas etárias por `pessoa.data_nascimento`.
- Ordenar por prioridade calculada.

### Repository
`FamilyRepository.searchFamilyAggregates(filters)`

### Banco
JOINs entre `moradia`, `endereco`, `avaliacao_risco`, `informacoes_construcao`, `pessoa`, `vulnerabilidade`, `chefe_de_familia`.

---

## 5.7. `GET /familias/mapa` — Pontos georreferenciados

**RF:** RF006  
**RN:** RN15  
**Caso:** CSU09

### Controller
`FamilyController.getMapPoints(req, res)`

### Service
`FamilyService.getGroupedMapPoints(filters)`

Regras:
- Agrupar por residência/moradia.
- Exibir total de moradores.
- Exibir perfis prioritários ao selecionar ponto.
- Registros sem GPS devem ir para `alertas.semCoordenadas`.

### Repository
`FamilyRepository.findMapPoints(filters)`

### Banco
Tabelas: `endereco`, `moradia`, `pessoa`, `vulnerabilidade`, `avaliacao_risco`, `informacoes_construcao`.

---

## 5.8. `POST /familias/{id}/saude` — Vulnerabilidade e saúde do morador

**RFs:** RF004, RF009  
**RNs:** RN06, RN07, RN11  
**Caso:** CSU02

### Controller
`FamilyController.registerHealth(req, res)`

### Service
`FamilyService.registerResidentHealth(familyId, dto)`

Regras:
- Validar se a família/moradia existe.
- Validar se a pessoa pertence à moradia informada.
- RN11: se `gestante = true`, `periodo_gestacional` é obrigatório.
- RN11: se `lactante = true`, `periodo_amamentacao` é obrigatório.
- Recalcular prioridade após salvar vulnerabilidade.

### Repository
- `findPersonInFamily(familyId, pessoaId)`
- `upsertVulnerability(pessoaId, dto)`
- `findFamilyAggregateById(familyId)`

### Banco
Tabelas: `pessoa`, `vulnerabilidade`, `informacoes_construcao`.

---

## 5.9. `POST /familias/{id}/fotos` — Fotos da residência

**RF:** RF013  
**RN:** RN03  
**Caso:** CSU03

### Controller
`FamilyController.addFamilyPhoto(req, res)`

### Service
`FamilyService.addPhoto(familyId, dto)`

Regras:
- Validar tipo: `fachada`, `entorno`, `interior`, `sinal_risco`, `outro`.
- Validar URL preenchida.
- Buscar `id_endereco` da moradia.

### Repository
- `findEnderecoByMoradiaId(familyId)`
- `insertPhoto(idEndereco, dto)`

### Banco
Tabela: `foto`.

---

## 5.10. `PUT /familias/{id}/responsavel` — Editar responsável

**RF:** RF014  
**RNs:** RN05, RN08, RN09  
**Caso:** CSU07 parcial

### Controller
`FamilyController.updateResponsible(req, res)`

### Service
`FamilyService.updateResponsible(familyId, dto, actor)`

Regras:
- Bloquear edição se `moradia.status = inativo`.
- RN05: `nome_social` só pode ser salvo em `chefe_de_familia`.
- Criar histórico da alteração.

### Repository
- `findFamilyStatus(familyId)`
- `findChiefByMoradiaId(familyId)`
- `updatePessoa(idPessoa, dadosPessoa)`
- `updateChefe(idChefe, dadosChefe)`
- `insertHistory(entry)`

### Banco
Tabelas: `pessoa`, `chefe_de_familia`, `historico_alteracao`.

---

## 5.11. `PUT /familias/{id}/residencia` — Editar residência

**RFs:** RF015, RF016  
**RNs:** RN07, RN08, RN09  
**Caso:** CSU06/CSU07 parcial

### Controller
`FamilyController.updateResidence(req, res)`

### Service
`FamilyService.updateResidence(familyId, dto, actor)`

Regras:
- Bloquear edição se cadastro inativo.
- Validar `grau_risco` se enviado.
- Registrar histórico para cada campo alterado.

### Repository
- `updateEndereco`
- `updateConstrucao`
- `updateAvaliacaoRisco`
- `insertHistoryMany`

### Banco
Tabelas: `endereco`, `informacoes_construcao`, `avaliacao_risco`, `historico_alteracao`.

---

## 5.12. `POST /imoveis/{id}/sinais-risco` — Sinais de risco observados

**RF:** RF016  
**RN:** RN07  
**Caso:** CSU06

### Controller
`FamilyController.registerRiskSigns(req, res)` ou `PropertyController.registerRiskSigns(req, res)`

### Service
`FamilyService.registerRiskSigns(moradiaId, dto)`

### Repository
- `upsertRiskAssessment(moradiaId, dto)`
- `insertPhoto` se houver foto com `tipo = sinal_risco`

### Banco
Tabelas: `avaliacao_risco`, opcionalmente `foto`.

---

## 5.13. `PUT /familias/{id}` — Edição geral com auditoria

**RF:** RF017  
**RNs:** RN08, RN09, RN10  
**Caso:** CSU07

### Controller
`FamilyController.updateFamily(req, res)`

### Service
`FamilyService.updateFamilyAggregate(familyId, dto, actor)`

Regras:
- Validar permissão de edição por perfil.
- Bloquear edição de cadastro inativo.
- Comparar valores antigos e novos.
- Atualizar tabelas afetadas.
- Inserir histórico de alteração para cada campo alterado.

### Repository
- `findFamilyAggregateById`
- `updateFamilyAggregate`
- `insertHistoryMany`

### Banco
Tabelas do agregado + `historico_alteracao`.

---

## 5.14. `POST /familias/{id}/animais` — Animais domésticos

**RF:** RF018  
**RN:** RN16  
**Caso:** CSU05

### Controller
`FamilyController.addAnimals(req, res)`

### Service
`FamilyService.addAnimals(familyId, dto)`

Regra:
- RN16: espécie obrigatória.

### Repository
`FamilyRepository.insertAnimals(familyId, animais)`

### Banco
Tabela: `animal`.

---

## 5.15. `GET /relatorios/exportar` — Exportação CSV

**RF:** RF019  
**RN:** RN10  
**Caso:** CSU10

### Controller
`ReportController.exportReport(req, res)`

### Service
`ReportService.generateReportCsv(filters, actor)`

Regras:
- Apenas `gestor` e `analista` podem exportar.
- Relatório deve nascer de filtros operacionais do CSU08.

### Repository
`ReportRepository.findReportRows(filters)`

### Banco
JOINs de leitura do agregado.

---

## 5.16. `GET /territorios/{id}/resumo` — Resumo territorial

**RF:** RF012  
**RN:** RN13

### Controller
`TerritoryController.getTerritorySummary(req, res)`

### Service
`TerritoryService.getTerritorySummary(id)`

Regras:
- Calcular quantidade de pessoas por faixa etária com base em `pessoa.data_nascimento`.
- Calcular perfis prioritários por território.

### Repository
`TerritoryRepository.findTerritorySummary(id)`

### Banco
Como não há tabela `territorio`, usar temporariamente:
- `avaliacao_risco.area_risco = id`, ou
- `endereco.bairro = id`, conforme decisão do frontend.

---

## 5.17. `GET /familias/desatualizadas` — Cadastros desatualizados

**RF:** RF020  
**RN:** RN17

### Controller
`FamilyController.listOutdatedFamilies(req, res)`

### Service
`FamilyService.listOutdatedFamilies(referenceDate)`

Regra:
- Retornar registros sem interação ou confirmação há mais de 12 meses.

### Repository
`FamilyRepository.findOutdatedFamilies(cutoffDate)`

### Banco
Consulta baseada em `moradia.data_criacao` + `MAX(historico_alteracao.data_alteracao)`. Idealmente adicionar `moradia.data_ultima_confirmacao`.

---

## 5.18. `PUT /familias/{id}/inativar` — Inativação lógica

**RF:** RF021  
**RNs:** RN08, RN09, RN10  
**Caso:** CSU11

### Controller
`FamilyController.inactivateFamily(req, res)`

### Service
`FamilyService.inactivateFamily(familyId, actor, motivo)`

Regras:
- Validar permissão de gestor.
- Não deletar fisicamente.
- Se já estiver inativo, retornar erro ou idempotência controlada.
- Atualizar `moradia.status = inativo`.
- Registrar histórico.

### Repository
- `findFamilyStatus(familyId)`
- `updateMoradiaStatus(familyId, 'inativo')`
- `insertHistory(entry)`

### Banco
Tabelas: `moradia`, `historico_alteracao`.

---

## 5.19. `GET /usuarios/permissoes` — Permissões por perfil

**RF:** RF008  
**RN:** RN10

### Controller
`UserController.getUserPermissions(req, res)`

### Service
`UserService.getPermissions(profile)`

Perfis da migration:
- `agente_campo`
- `analista`
- `gestor`

### Repository
Opcional:
- `UserRepository.findProfessionalById(id)` quando houver autenticação real.

### Banco
Tabela: `profissional`.

---

# 6. Funções principais por arquivo

## `routes/family.routes.ts`

```ts
router.post('/familias', createFamily);
router.post('/familias/sincronizar', syncFamilies);
router.post('/familias/prioridade', calculatePriority);
router.get('/familias', listFamilies);
router.get('/familias/desatualizadas', listOutdatedFamilies);
router.get('/familias/busca', searchFamilies);
router.get('/familias/mapa', getMapPoints);
router.get('/familias/:id', getFamilyById);
router.post('/familias/:id/saude', registerHealth);
router.post('/familias/:id/fotos', addFamilyPhoto);
router.post('/familias/:id/animais', addAnimals);
router.put('/familias/:id/responsavel', updateResponsible);
router.put('/familias/:id/residencia', updateResidence);
router.put('/familias/:id', updateFamily);
router.put('/familias/:id/inativar', inactivateFamily);
router.post('/imoveis/:id/sinais-risco', registerRiskSigns);
```

## `controllers/family.controller.ts`

Funções:
- `createFamily(req, res)`
- `syncFamilies(req, res)`
- `calculatePriority(req, res)`
- `listFamilies(req, res)`
- `getFamilyById(req, res)`
- `searchFamilies(req, res)`
- `getMapPoints(req, res)`
- `registerHealth(req, res)`
- `addFamilyPhoto(req, res)`
- `updateResponsible(req, res)`
- `updateResidence(req, res)`
- `registerRiskSigns(req, res)`
- `updateFamily(req, res)`
- `addAnimals(req, res)`
- `listOutdatedFamilies(req, res)`
- `inactivateFamily(req, res)`

## `services/family.service.ts`

Funções:
- `createFamilyAggregate(dto, actor)`
- `syncOfflineFamilies(dto, actor)`
- `calculatePriorityFromPayload(payload)`
- `listFamilies(filters)`
- `getFamilyDetails(id)`
- `searchFamilies(filters, actor)`
- `getGroupedMapPoints(filters)`
- `registerResidentHealth(familyId, dto, actor)`
- `addPhoto(familyId, dto, actor)`
- `updateResponsible(familyId, dto, actor)`
- `updateResidence(familyId, dto, actor)`
- `registerRiskSigns(moradiaId, dto, actor)`
- `updateFamilyAggregate(familyId, dto, actor)`
- `addAnimals(familyId, dto, actor)`
- `listOutdatedFamilies(referenceDate)`
- `inactivateFamily(familyId, actor, motivo)`

## `repositories/family.repository.ts`

Funções:
- `createFamilyAggregate(dto)`
- `findByOfflineId(offlineId)`
- `findFamilyAggregateById(id)`
- `findFamilies(filters)`
- `searchFamilyAggregates(filters)`
- `findMapPoints(filters)`
- `findPersonInFamily(moradiaId, pessoaId)`
- `upsertVulnerability(pessoaId, dto)`
- `findEnderecoByMoradiaId(moradiaId)`
- `insertPhoto(idEndereco, dto)`
- `findFamilyStatus(moradiaId)`
- `findChiefByMoradiaId(moradiaId)`
- `updatePessoa(idPessoa, dto)`
- `updateChefe(idChefe, dto)`
- `updateEndereco(idMoradia, dto)`
- `updateConstrucao(idMoradia, dto)`
- `upsertRiskAssessment(idMoradia, dto)`
- `updateFamilyAggregate(idMoradia, dto)`
- `insertAnimals(idMoradia, animais)`
- `findOutdatedFamilies(cutoffDate)`
- `updateMoradiaStatus(idMoradia, status)`
- `insertHistory(entry)`
- `insertHistoryMany(entries)`

## `services/report.service.ts`

Funções:
- `generateReportCsv(filters, actor)`
- `assertCanExport(actor)`

## `repositories/report.repository.ts`

Funções:
- `findReportRows(filters)`

## `services/territory.service.ts`

Funções:
- `getTerritorySummary(territoryId)`
- `calculateAgeGroups(rows)`

## `repositories/territory.repository.ts`

Funções:
- `findTerritorySummary(territoryId)`

## `services/user.service.ts`

Funções:
- `getPermissions(profile)`
- `assertCanEdit(profile)`
- `assertCanExport(profile)`
- `assertCanInactivate(profile)`

---

# 7. DTOs principais

## `CreateFamilyDto`

Campos mínimos:

```ts
{
  idProfissional: number;
  offlineId?: string;
  moradia: {
    destinoEvacuacao?: string;
    meioRecebimentoAlerta?: string;
  };
  endereco: {
    rua: string;
    numero: string;
    bairro: string;
    complemento?: string;
    cep?: string;
    referencia?: string;
    coordenadas?: { latitude: number; longitude: number };
    localizacaoManual?: boolean;
    justificativaLocalizacaoManual?: string;
  };
  construcao: {
    numeroPavimentos: '1'|'2'|'3'|'4'|'5'|'6+';
    tipoConstrucao: 'alvenaria'|'madeira'|'misto'|'metalica'|'outro';
    usoImovel: 'residencial'|'comercial'|'misto'|'abandonado';
    condicaoOcupacao: 'proprio'|'alugado'|'cedido'|'irregular'|'invasao';
    tempoResidencia?: string;
    grauRisco: 'R1'|'R2'|'R3'|'R4';
  };
  avaliacaoRisco: {
    areaRisco: string;
    observacoes?: string;
    historicoOcorrencias?: string;
  };
  responsavel: {
    nomeCompleto: string;
    dataNascimento: string;
    sexo: 'masculino'|'feminino'|'nao_informado';
    nomeSocial?: string;
    cpf?: string;
    telefone?: string;
    email?: string;
    nis?: string;
  };
  membros: Array<{
    nomeCompleto: string;
    dataNascimento: string;
    sexo: 'masculino'|'feminino'|'nao_informado';
    parentesco: string;
    vulnerabilidade?: VulnerabilityDto;
  }>;
}
```

---

# 8. Sugestão de ajustes na migration para fechar 100% dos RFs

```sql
-- RF002 / RN03: sincronização offline idempotente
ALTER TABLE moradia ADD COLUMN IF NOT EXISTS offline_id TEXT UNIQUE;
ALTER TABLE moradia ADD COLUMN IF NOT EXISTS sincronizado_em TIMESTAMP;

-- RF020 / RN17: controle explícito de atualização/confirmação
ALTER TABLE moradia ADD COLUMN IF NOT EXISTS data_ultima_confirmacao TIMESTAMP DEFAULT NOW();
ALTER TABLE moradia ADD COLUMN IF NOT EXISTS data_atualizacao TIMESTAMP DEFAULT NOW();

-- RF005: opcional se o grupo quiser persistir prioridade em vez de calcular dinamicamente
ALTER TABLE moradia ADD COLUMN IF NOT EXISTS prioridade_evacuacao VARCHAR(20)
CHECK (prioridade_evacuacao IS NULL OR prioridade_evacuacao IN ('baixa','media','alta','maxima'));

-- RF012: opcional para não depender de area_risco textual como território
CREATE TABLE IF NOT EXISTS territorio (
  id BIGSERIAL PRIMARY KEY,
  nome VARCHAR(150) NOT NULL UNIQUE,
  tipo VARCHAR(50) CHECK (tipo IN ('bairro','area_risco','setor_risco'))
);
```

---

# 9. Ordem recomendada de implementação

1. Ajustar `database.ts` para exportar Supabase client real.
2. Criar DTOs alinhados às colunas da migration.
3. Implementar primeiro `POST /familias`, porque ele alimenta quase todas as outras rotas.
4. Implementar `GET /familias`, `GET /familias/{id}` e `GET /familias/busca`.
5. Implementar `POST /familias/{id}/saude`, `POST /familias/{id}/fotos`, `POST /familias/{id}/animais`.
6. Implementar edição e auditoria: `PUT /familias/{id}`, `/responsavel`, `/residencia` e `/inativar`.
7. Implementar mapa, território, relatório e cadastros desatualizados.
8. Adicionar testes de integração por endpoint usando banco Supabase/Postgres de teste.

