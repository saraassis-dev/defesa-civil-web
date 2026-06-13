# Relatório de Testes Automatizados — GeoRisco

**Data da execução:** 12 de junho de 2026
**Tecnologias:** Jest, ts-jest, Supertest e mocks com `jest.fn()`  
**Resultado:** 5 suítes aprovadas, 86 testes aprovados e código de saída 0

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
| CT08 | `listFamilies` | Não se aplica | Segunda página; RF010 sem RN associada | Lista paginada |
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
| CT23 | `updateResidence` | RN07 | Endereço, construção e risco | Blocos atualizados |
| CT24 | `addPhoto` | Não se aplica | Foto válida; RF013 sem RN associada | Foto criada |
| CT25 | `addPhoto` | Não se aplica | Endereço inexistente; RF013 sem RN associada | Erro 404 |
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
| CI31 | `POST /familias/prioridade` | Grau de risco inválido | 400 |
| CI32 | `PUT /familias/:id` | Payload vazio | 400 |
| CI33 | `PUT /familias/:id/inativar` | Profissional ausente | 400 |
| CI34 | `PUT /familias/:id/inativar` | Família inexistente | 404 |
| CI35 | `POST /familias/:id/saude` | Pessoa ausente na família | 404 |
| CI36 | `PUT /familias/:id/responsavel` | Payload vazio | 400 |
| CI37 | `PUT /familias/:id/responsavel` | Família inexistente | 404 |
| CI38 | `PUT /familias/:id/residencia` | Payload vazio | 400 |
| CI39 | `PUT /familias/:id/residencia` | Perfil sem permissão | 403 |
| CI40 | `PUT /familias/:id/residencia` | Família inexistente | 404 |
| CI41 | `POST /familias/:id/fotos` | Endereço inexistente | 404 |
| CI42 | `POST /familias/:id/animais` | Família inativa | 403 |
| CI43 | `POST /familias/:id/animais` | Família inexistente | 404 |
| CI44 | `POST /imoveis/:id/sinais-risco` | Conflito de versão | 409 |
| CI45 | `POST /imoveis/:id/sinais-risco` | Imóvel inexistente | 404 |
| CI46 | `GET /usuarios/permissoes` | Perfil desconhecido restrito | 200 |

### 4.1. Cobertura dos quatro cenários-chave

Os quatro cenários foram aplicados integralmente aos endpoints que manipulam um recurso identificado. Para endpoints de coleção, cálculo ou permissões, os cenários sem correspondência no contrato são registrados como não aplicáveis.

| Endpoint | Sucesso | Validação | Regra de negócio | Não encontrado |
| --- | --- | --- | --- | --- |
| `POST /familias` | CI01 | CI02 | CI03 | Não se aplica |
| `GET /familias` | CI04 | CI05 | Não se aplica | Não se aplica |
| `POST /familias/sincronizar` | CI06 | CI08 | CI07 | Não se aplica |
| `POST /familias/prioridade` | CI09, CI10 | CI31 | RN06/RN07 no resultado | Não se aplica |
| `PUT /familias/:id` | CI11 | CI32 | CI12 | CI13 |
| `PUT /familias/:id/inativar` | CI14 | CI33 | CI15 | CI34 |
| `GET /familias/desatualizadas` | CI16 | CI17 | RN17 no corte temporal | Não se aplica |
| `POST /familias/:id/saude` | CI18 | CI19 | CI19 | CI35 |
| `PUT /familias/:id/responsavel` | CI20 | CI36 | CI21 | CI37 |
| `PUT /familias/:id/residencia` | CI22 | CI38 | CI39 | CI40 |
| `POST /familias/:id/fotos` | CI23 | CI24 | Não se aplica | CI41 |
| `POST /familias/:id/animais` | CI25 | CI26 | CI42 | CI43 |
| `POST /imoveis/:id/sinais-risco` | CI27 | CI28 | CI44 | CI45 |
| `GET /usuarios/permissoes` | CI29, CI30 | Não se aplica | CI46 | Não se aplica |

## 5. Evidências

### `npm test`

```text
Test Suites: 5 passed, 5 total
Tests:       86 passed, 86 total
Snapshots:   0 total
Exit code: 0
```

### `npm test -- --coverage`

| Camada | Statements | Branches | Functions | Lines |
| --- | ---: | ---: | ---: | ---: |
| Todos os arquivos | 80,21% | 69,22% | 82,65% | 85,63% |
| `src/services` | 90,31% | 74,87% | 97,91% | 93,60% |
| `familia.service.ts` | 91,11% | 76,47% | 100,00% | 93,64% |
| `usuario.service.ts` | 78,94% | 60,00% | 80,00% | 92,85% |
| `src/controllers` | 76,16% | 62,90% | 78,94% | 76,13% |

Os thresholds mínimos de 50% global e 80% nos Services foram atendidos.

## 6. Arquivos

- `tests/services/familia-sincronizacao.service.test.ts`
- `tests/services/membros-saude.service.test.ts`
- `tests/services/servicos-compartilhados.service.test.ts`
- `tests/controllers/familia-sincronizacao.controller.test.ts`
- `tests/controllers/membros-saude.controller.test.ts`
- `jest.config.ts`
