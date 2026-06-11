# Relatório de Testes Automatizados — GeoRisco

**Data da execução:** 11 de junho de 2026  
**Tecnologias:** Jest, ts-jest, Supertest e mocks com `jest.fn()`  
**Resultado:** 5 suítes aprovadas, 70 testes aprovados e código de saída 0

## 1. Escopo

A suíte foi refatorada para os seguintes grupos:

### Família e sincronização

| Método | Endpoint | RN |
| --- | --- | --- |
| POST | `/familias` | RN01, RN04, RN06, RN07, RN14 |
| GET | `/familias` | — |
| POST | `/familias/sincronizar` | RN02, RN03 |
| POST | `/familias/prioridade` | RN06, RN07 |
| PUT | `/familias/{id}` | RN08, RN09 |
| PUT | `/familias/{id}/inativar` | RN08, RN09 |
| GET | `/familias/desatualizadas` | RN17 |

### Membros, saúde e responsável

| Método | Endpoint | RN |
| --- | --- | --- |
| POST | `/familias/{id}/saude` | RN11 |
| PUT | `/familias/{id}/responsavel` | RN05 |
| PUT | `/familias/{id}/residencia` | — |
| POST | `/familias/{id}/fotos` | — |
| POST | `/familias/{id}/animais` | RN16 |
| POST | `/imoveis/{id}/sinais-risco` | RN07 |
| GET | `/usuarios/permissoes` | RN10 |

## 2. Estratégia

Os testes de **Service** são white-box: exercitam ramos internos, validações, exceções, autorização e interação com repositories mockados. Os testes de **Controller** são black-box: usam Supertest sobre `createApp()` e validam status, corpo e headers sem abrir porta HTTP.

O padrão adotado é AAA:

1. **Arrange:** criação de fixture e configuração do mock.
2. **Act:** chamada do Service ou requisição Supertest.
3. **Assert:** verificação do resultado e das chamadas ao repository.

O determinismo é garantido por `jest.resetAllMocks()`, datas fixas nos testes temporais e ausência de Supabase, rede externa ou dependência da ordem de execução.

## 3. Testes Unitários de Service

| ID | Método | RN | Cenário | Resultado |
| --- | --- | --- | --- | --- |
| CT01 | `createFamilyAggregate` | RN01 | Cadastro sem endereço | Erro 400 |
| CT02 | `calculatePriorityFromPayloadService` | RN06 | Morador acamado | Prioridade máxima |
| CT03 | `calculatePriorityFromPayloadService` | RN07 | Imóvel R4 | Prioridade alta |
| CT04 | `inactivateFamily` | RN08 | Cadastro já inativo | Erro 409 |
| CT05 | `createFamilyAggregate` | RN04 | Pessoa em residência ativa | Erro 422 |
| CT06 | `createFamilyAggregate` | RN14 | Localização manual sem justificativa | Erro 400 |
| CT07 | `createFamilyAggregate` | RN01 | Cadastro válido | Família criada |
| CT08 | `listFamilies` | — | Segunda página | Lista paginada |
| CT09 | `syncOfflineFamilies` | RN03 | `offlineId` existente | Cadastro reutilizado |
| CT10 | `syncOfflineFamilies` | RN02, RN03 | Cadastro offline novo | Sincronizado |
| CT11 | `syncOfflineFamilies` | RN03 | Falha parcial no lote | Demais itens preservados |
| CT12 | `calculatePriorityFromPayloadService` | RN06 | Sem vulnerabilidade | Não máxima |
| CT13 | `updateFamilyAggregate` | RN09 | Atualização válida | Histórico registrado |
| CT14 | `updateFamilyAggregate` | RN08 | Família inexistente | Erro 404 |
| CT15 | `updateFamilyAggregate` | RN08 | Família inativa | Erro 403 |
| CT16 | `updateFamilyAggregate` | RN09 | Versão defasada | Erro 409 |
| CT17 | `inactivateFamily` | RN08, RN09 | Família ativa | Inativada com histórico |
| CT18 | `inactivateFamily` | RN09 | Sem profissional | Erro 400 |
| CT19 | `listOutdatedFamilies` | RN17 | Referência fixa | Corte de 12 meses |
| CT20 | `registerResidentHealth` | RN11 | Gestante sem período | Erro 400 |
| CT21 | `registerResidentHealth` | RN11 | Lactante com período | Registro aceito |
| CT22 | `updateResponsible` | RN05 | Nome social do responsável | Atualização auditada |
| CT23 | `updateResidence` | — | Endereço, construção e risco | Blocos atualizados |
| CT24 | `addPhoto` | — | Foto válida | Foto criada |
| CT25 | `addPhoto` | — | Endereço inexistente | Erro 404 |
| CT26 | `addAnimals` | RN16 | Animal sem espécie | Erro 400 |
| CT27 | `addAnimals` | RN16 | Espécie válida | Animal criado |
| CT28 | `registerRiskSigns` | RN07 | Sinal com foto | Foto classificada |
| CT29 | `getPermissions` | RN10 | Agente de campo | Permissões restritas |

### 3.1. Cinco casos prioritários

**CT01 — RN01**

- **Arrange:** DTO de família sem o bloco `endereco`.
- **Act:** chamada de `createFamilyAggregate`.
- **Assert:** `HttpError` 400 e repository não chamado.
- **Determinismo:** entrada fixa e nenhum I/O.
- **Caminho de falha:** detecta a criação de cadastro sem moradia endereçável.

**CT02 — RN06**

- **Arrange:** família com um membro de mobilidade `acamado`.
- **Act:** cálculo da prioridade.
- **Assert:** prioridade `maxima` e pontuação mínima de 100.
- **Determinismo:** cálculo puro sobre fixture.
- **Caminho de falha:** detecta a remoção da mobilidade da fórmula.

**CT03 — RN07**

- **Arrange:** imóvel R4 sem vulnerabilidade especial.
- **Act:** cálculo da prioridade.
- **Assert:** prioridade `alta`.
- **Determinismo:** entrada controlada, sem relógio ou banco.
- **Caminho de falha:** detecta quando o grau de risco deixa de compor o cálculo.

**CT04 — RN08**

- **Arrange:** repository retorna cadastro com status `inativo`.
- **Act:** nova tentativa de inativação.
- **Assert:** erro 409 e ausência de atualização.
- **Determinismo:** estado cadastral mockado.
- **Caminho de falha:** detecta repetição indevida da transição de estado.

**CT05 — RN04**

- **Arrange:** pessoa identificada e repository retorna outra moradia ativa.
- **Act:** tentativa de cadastro.
- **Assert:** erro 422 e nenhuma persistência.
- **Determinismo:** vínculo ativo definido pelo mock.
- **Caminho de falha:** detecta duplicidade residencial ativa.

## 4. Testes de Integração

| ID | Endpoint | Cenário | Status |
| --- | --- | --- | ---: |
| CI01 | `POST /familias` | Cadastro válido | 201 |
| CI02 | `POST /familias` | Sem endereço | 400 |
| CI03 | `POST /familias` | Pessoa em residência ativa | 422 |
| CI04 | `GET /familias` | Listagem paginada | 200 |
| CI05 | `GET /familias` | Paginação inválida | 400 |
| CI06 | `POST /familias/sincronizar` | Cadastro novo | 200 |
| CI07 | `POST /familias/sincronizar` | Falha parcial | 200 |
| CI08 | `POST /familias/sincronizar` | Lote vazio | 400 |
| CI09 | `POST /familias/prioridade` | Morador acamado | 200 |
| CI10 | `POST /familias/prioridade` | Imóvel R4 | 200 |
| CI11 | `PUT /familias/:id` | Atualização válida | 200 |
| CI12 | `PUT /familias/:id` | Cadastro inativo | 403 |
| CI13 | `PUT /familias/:id` | Família inexistente | 404 |
| CI14 | `PUT /familias/:id/inativar` | Inativação válida | 200 |
| CI15 | `PUT /familias/:id/inativar` | Já inativo | 409 |
| CI16 | `GET /familias/desatualizadas` | Lista com referência | 200 |
| CI17 | `GET /familias/desatualizadas` | Data inválida | 400 |
| CI18 | `POST /familias/:id/saude` | Gestante completa | 201 |
| CI19 | `POST /familias/:id/saude` | Gestante sem período | 400 |
| CI20 | `PUT /familias/:id/responsavel` | Nome social | 200 |
| CI21 | `PUT /familias/:id/responsavel` | Analista sem edição | 403 |
| CI22 | `PUT /familias/:id/residencia` | Atualização válida | 200 |
| CI23 | `POST /familias/:id/fotos` | Foto válida | 201 |
| CI24 | `POST /familias/:id/fotos` | Foto sem URL | 400 |
| CI25 | `POST /familias/:id/animais` | Animal válido | 201 |
| CI26 | `POST /familias/:id/animais` | Sem espécie | 400 |
| CI27 | `POST /imoveis/:id/sinais-risco` | Sinal com foto | 201 |
| CI28 | `POST /imoveis/:id/sinais-risco` | Grau inválido | 400 |
| CI29 | `GET /usuarios/permissoes` | Analista | 200 |
| CI30 | `GET /usuarios/permissoes` | Agente de campo | 200 |

## 5. Evidências

### `npm test`

```text
Test Suites: 5 passed, 5 total
Tests:       70 passed, 70 total
Snapshots:   0 total
Exit code: 0
```

### `npm test -- --coverage`

| Camada | Statements | Branches | Functions | Lines |
| --- | ---: | ---: | ---: | ---: |
| Todos os arquivos | 79,30% | 67,66% | 82,35% | 85,05% |
| `src/services` | 88,92% | 72,94% | 97,91% | 93,20% |
| `familia.service.ts` | 90,00% | 74,86% | 100,00% | 93,64% |
| `usuario.service.ts` | 73,68% | 55,00% | 80,00% | 85,71% |
| `src/controllers` | 74,57% | 57,54% | 77,14% | 74,69% |

Os thresholds mínimos de 50% global e 80% nos Services foram atendidos.

## 6. Arquivos

- `tests/services/familia-sincronizacao.service.test.ts`
- `tests/services/membros-saude.service.test.ts`
- `tests/services/servicos-compartilhados.service.test.ts`
- `tests/controllers/familia-sincronizacao.controller.test.ts`
- `tests/controllers/membros-saude.controller.test.ts`
- `jest.config.ts`
