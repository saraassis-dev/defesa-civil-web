<img src="../assets/logointeli.png">


# WAD - Web Application Document - Módulo 2 - Inteli

**_Os trechos em itálico servem apenas como guia para o preenchimento da seção. Por esse motivo, não devem fazer parte da documentação final_**

## Nome do Grupo

#### Nomes dos integrantes do grupo



## Sumário

[1. Introdução](#c1)

[2. Visão Geral da Aplicação Web](#c2)

[3. Projeto Técnico da Aplicação Web](#c3)

[4. Desenvolvimento da Aplicação Web](#c4)

[5. Testes da Aplicação Web](#c5)

[6. Estudo de Mercado e Plano de Marketing](#c6)

[7. Conclusões e trabalhos futuros](#c7)

[8. Referências](c#8)

[Anexos](#c9)

<br>


# <a name="c1"></a>1. Introdução (sprints 1 a 5)

*Preencha com até 300 palavras – sem necessidade de fonte*

*Contextualize aqui a problemática trazida pelo parceiro de projeto.*

*Descreva brevemente a solução desenvolvida para o parceiro de negócios. Descreva os aspectos essenciais para a criação de valor do produto, com o objetivo de ajudar a entender melhor a realidade do cliente e entregar uma solução que está alinhado com o que ele espera.*

*Observe a seção 2 e verifique que ali é possível trazer mais detalhes, portanto seja objetivo aqui. Atualize esta descrição até a entrega final, conforme desenvolvimento.*

# <a name="c2"></a>2. Visão Geral da Aplicação Web (sprint 1)

## 2.1. Escopo do Projeto (sprints 1 e 4)

### 2.1.1. Modelo de 5 Forças de Porter (sprint 1)

*Preencha com até 400 palavras*

*Posicione aqui o modelo de 5 Forças de Porter para sustentar o contexto da indústria.*

### 2.1.2. Análise SWOT da Instituição Parceira (sprint 1)

*Preencha com até 100 palavras – sem necessidade de fonte*

*Apresente uma visão geral da situação do parceiro com base na matriz SWOT (forças, fraquezas, oportunidades e ameaças). Foque na relação com os concorrentes e o posicionamento da instituição.*

### 2.1.3. Solução (sprints 1 a 5)

*Explique detalhadamente os seguintes aspectos (até 60 palavras por item):*
1. Problema a ser resolvido
2. Dados disponíveis (mencionar fonte e conteúdo; se não houver, indicar “não se aplica”)
3. Solução proposta
4. Forma de utilização da solução
5. Benefícios esperados
6. Critério de sucesso e como será avaliado

### 2.1.4. Value Proposition Canvas (sprint 1): 
*Sem limite de palavras – usar template do curso*

*Elaborar o Value Proposition Canvas com base na proposta de solução definida.*

### 2.1.5. Matriz de Riscos do Projeto (sprint 1)

*Sem limite de palavras – usar template do curso*

*Registre na matriz os riscos identificados no projeto.*

## 2.2. Personas (sprint 1)

*Posicione aqui suas Personas em forma de texto markdown com imagens, ou como imagem de template preenchido. Atualize esta seção ao longo do módulo se necessário.*

## 2.3. User Stories (sprints 1 a 5)

Uma história de usuário (ou User Stories) é curta , específica e orientada a objetivos . É uma declaração de uma frase que geralmente tem uma estrutura. As histórias de usuário são ferramentas de design colaborativo . Espera-se que todos os envolvidos no projeto participem da definição e classificação das histórias de usuário. Assim, elas direcionam o projeto para a perspectiva daqueles que o utilizarão.

| Identificação | Descrição |
|---|---|
| **Identificação** | **US01** |
| **Persona** | Jorge Faria |
| **User Story** | Como agente de campo da Defesa Civil, posso cadastrar famílias em áreas de risco com geolocalização automática, para facilitar a identificação e localização rápida em situações de emergência. |
| **Critério de aceite 1** | CR1: O sistema deve capturar automaticamente latitude e longitude no momento do cadastro da residência. |
| **Critério de aceite 2** | CR2: O cadastro só poderá ser salvo após o preenchimento dos campos obrigatórios (nome do responsável, localização e setor de risco). |
| **Critério de aceite 3** | CR3: O sistema deve permitir consultar posteriormente a localização cadastrada da família. |
| **Critérios INVEST** | **Independente:** pode ser desenvolvida sem depender dos demais módulos.<br><br> **Negociável:** campos complementares podem ser ajustados conforme a necessidade da Defesa Civil.<br><br> **Valiosa:** resolve diretamente o principal problema atual de registros manuais.<br><br> **Estimável:** o esforço técnico para formulário e captura de GPS pode ser previsto.<br><br> **Pequena:** possui escopo bem definido e limitado ao cadastro inicial.<br><br> **Testável:** é possível validar se o cadastro foi salvo corretamente com geolocalização. |

<br>
<br>

| Campo | Descrição |
|---|---|
| **Identificação** | **US02** |
| **Persona** | Jorge Faria |
| **User Story** | Como agente de campo da Defesa Civil, posso registrar informações sobre idosos, crianças, gestantes e pessoas com deficiência, para priorizar evacuações e atendimentos emergenciais. |
| **Critério de aceite 1** | CR1: O sistema deve possuir campos específicos para identificar perfis de vulnerabilidade. |
| **Critério de aceite 2** | CR2: Deve ser possível informar o tipo de deficiência e a condição de mobilidade reduzida. |
| **Critério de aceite 3** | CR3: As informações devem ficar visíveis na consulta do cadastro da família. |
| **Critérios INVEST** | **Independente:** pode ser implementada junto ao cadastro principal sem depender de dashboards.<br><br> **Negociável:** os tipos de vulnerabilidade podem ser ajustados.<br><br> **Valiosa:** melhora diretamente a priorização em emergências.<br><br> **Estimável:** envolve campos adicionais no formulário.<br><br> **Pequena:** trata apenas de um bloco específico de informações.<br><br> **Testável:** é possível verificar se os dados são registrados corretamente. |

<br>
<br>

| Campo | Descrição |
|---|---|
| **Identificação** | **US03** |
| **Persona** | Jorge Faria |
| **User Story** | Como agente de campo da Defesa Civil, posso anexar fotos da residência e do entorno, para melhorar a análise de risco e facilitar futuras consultas. |
| **Critério de aceite 1** | CR1: O sistema deve permitir upload de pelo menos uma foto da fachada. |
| **Critério de aceite 2** | CR2: O sistema deve permitir adicionar foto complementar do entorno. |
| **Critério de aceite 3** | CR3: As imagens devem ficar vinculadas ao cadastro da família. |
| **Critérios INVEST** | **Independente:** funciona separadamente do restante do sistema.<br><br> **Negociável:** a quantidade de fotos pode ser ajustada.<br><br> **Valiosa:** melhora a análise visual do risco.<br><br> **Estimável:** envolve funcionalidade de upload e armazenamento.<br><br> **Pequena:** trata somente do anexo de imagens.<br><br> **Testável:** é possível verificar se a imagem foi salva corretamente. |

<br>
<br>

| Campo | Descrição |
|---|---|
| **Identificação** | **US04** |
| **Persona** | Jorge Faria |
| **User Story** | Como agente de campo da Defesa Civil, posso consultar rapidamente o histórico de uma família já cadastrada, para evitar retrabalho e melhorar a precisão das informações. |
| **Critério de aceite 1** | CR1: O sistema deve permitir busca por nome do chefe de família. |
| **Critério de aceite 2** | CR2: O sistema deve permitir busca por bairro e setor de risco. |
| **Critério de aceite 3** | CR3: O histórico deve exibir informações previamente registradas. |
| **Critérios INVEST** | **Independente:** não depende do módulo de relatórios.<br><br> **Negociável:** filtros adicionais podem ser incluídos depois.<br><br> **Valiosa:** reduz retrabalho operacional.<br><br> **Estimável:** envolve busca e exibição de dados.<br><br> **Pequena:** limita-se à funcionalidade de consulta.<br><br> **Testável:** pode ser validada pela pesquisa e retorno correto dos dados. |

<br>
<br>

| Campo | Descrição |
|---|---|
| **Identificação** | **US05** |
| **Persona** | Jorge Faria |
| **User Story** | Como agente de campo da Defesa Civil, posso registrar informações de animais domésticos e aves, para organizar o resgate e acolhimento em situações de evacuação. |
| **Critério de aceite 1** | CR1: O sistema deve permitir informar quantidade e tipo de animais. |
| **Critério de aceite 2** | CR2: Deve ser possível registrar observações sobre saúde ou necessidades específicas. |
| **Critério de aceite 3** | CR3: Essas informações devem ficar vinculadas ao cadastro familiar. |
| **Critérios INVEST** | **Independente:** pode ser desenvolvido como parte complementar do cadastro.<br><br> **Negociável:** os campos podem variar conforme necessidade.<br><br> **Valiosa:** auxilia no planejamento de evacuação.<br><br> **Estimável:** envolve apenas novos campos no sistema.<br><br> **Pequena:** trata de uma informação específica.<br><br> **Testável:** é possível verificar o registro correto dos dados. |

<br>
<br>

| Campo | Descrição |
|---|---|
| **Identificação** | **US06** |
| **Persona** | Nayara Macedo |
| **User Story** | Como gestora da Defesa Civil, posso visualizar famílias cadastradas por setor de risco e bairro, para organizar ações preventivas e tomadas de decisão estratégicas. |
| **Critério de aceite 1** | CR1: O sistema deve permitir filtro por bairro. |
| **Critério de aceite 2** | CR2: O sistema deve permitir filtro por setor de risco. |
| **Critério de aceite 3** | CR3: A lista filtrada deve apresentar os responsáveis familiares cadastrados. |
| **Critérios INVEST** | **Independente:** funciona sem depender do dashboard completo.<br><br> **Negociável:** novos filtros podem ser adicionados depois.<br><br> **Valiosa:** melhora a gestão preventiva.<br><br> **Estimável:** envolve filtros e exibição de dados.<br><br> **Pequena:** limita-se à consulta segmentada.<br><br> **Testável:** pode ser validada com filtros funcionando corretamente. |

<br>
<br>

| Campo | Descrição |
|---|---|
| **Identificação** | **US07** |
| **Persona** | Nayara Macedo |
| **User Story** | Como gestora da Defesa Civil, posso filtrar moradores por perfil de vulnerabilidade, para priorizar atendimentos em situações críticas. |
| **Critério de aceite 1** | CR1: O sistema deve permitir filtro por idosos. |
| **Critério de aceite 2** | CR2: O sistema deve permitir filtro por pessoas com deficiência e gestantes. |
| **Critério de aceite 3** | CR3: O sistema deve apresentar os resultados de forma clara para rápida tomada de decisão. |
| **Critérios INVEST** | **Independente:** depende apenas dos dados cadastrados.<br><br> **Negociável:** os filtros podem ser ampliados.<br><br> **Valiosa:** impacta diretamente a resposta emergencial.<br><br> **Estimável:** envolve filtros simples sobre dados existentes.<br><br> **Pequena:** possui escopo objetivo.<br><br> **Testável:** os resultados podem ser comparados com os cadastros. |

<br>
<br>

| Campo | Descrição |
|---|---|
| **Identificação** | **US08** |
| **Persona** | Nayara Macedo |
| **User Story** | Como gestora da Defesa Civil, posso acessar relatórios consolidados dos cadastros, para apoiar o Plano de Contingência municipal. |
| **Critério de aceite 1** | CR1: O sistema deve gerar relatórios com dados consolidados por região. |
| **Critério de aceite 2** | CR2: O relatório deve apresentar quantitativo de famílias e perfis vulneráveis. |
| **Critério de aceite 3** | CR3: O sistema deve permitir exportação em PDF ou CSV. |
| **Critérios INVEST** | **Independente:** pode ser desenvolvido após o cadastro básico.<br><br> **Negociável:** o formato dos relatórios pode ser ajustado.<br><br> **Valiosa:** apoia planejamento estratégico.<br><br> **Estimável:** envolve consolidação e exportação de dados.<br><br> **Pequena:** trata apenas da emissão de relatórios.<br><br> **Testável:** é possível validar a geração correta dos arquivos. |

<br>
<br>

| Campo | Descrição |
|---|---|
| **Identificação** | **US09** |
| **Persona** | Nayara Macedo |
| **User Story** | Como gestora da Defesa Civil, posso acompanhar a ocupação dos abrigos emergenciais, para melhorar a gestão de vagas e recursos. |
| **Critério de aceite 1** | CR1: O sistema deve registrar a capacidade total de cada abrigo. |
| **Critério de aceite 2** | CR2: O sistema deve exibir a quantidade de vagas ocupadas e disponíveis. |
| **Critério de aceite 3** | CR3: Deve ser possível atualizar a ocupação em tempo real. |
| **Critérios INVEST** | **Independente:** é um módulo separado do cadastro inicial.<br><br> **Negociável:** regras de ocupação podem mudar.<br><br> **Valiosa:** melhora a resposta operacional.<br><br> **Estimável:** envolve controle simples de capacidade.<br><br> **Pequena:** trata apenas da ocupação de abrigos.<br><br> **Testável:** pode ser validada com atualização de vagas. |

<br>
<br>

| Campo | Descrição |
|---|---|
| **Identificação** | **US10** |
| **Persona** | Nayara Macedo |
| **User Story** | Como gestora da Defesa Civil, posso acessar uma base de dados centralizada e atualizada, para reduzir falhas operacionais e melhorar a integração entre secretarias. |
| **Critério de aceite 1** | CR1: O sistema deve reunir os dados cadastrais em um único ambiente. |
| **Critério de aceite 2** | CR2: As atualizações devem ser refletidas imediatamente no sistema. |
| **Critério de aceite 3** | CR3: Os dados devem estar disponíveis para consulta pelos setores autorizados. |
| **Critérios INVEST** | **Independente:** representa o objetivo central do sistema.<br><br> **Negociável:** a estrutura de compartilhamento pode evoluir.<br><br> **Valiosa:** resolve a principal dor institucional.<br><br> **Estimável:** depende da consolidação do banco de dados.<br><br> **Pequena:** o foco está na centralização da informação.<br><br> **Testável:** é possível validar se os dados estão acessíveis e atualizados. |

<br>
<br>


# <a name="c3"></a>3. Projeto da Aplicação Web (sprints 1 a 5)

## 3.1. Requisitos do Sistema (sprints 1 a 5)

*Esta seção formaliza o que o sistema deve fazer, sob quais regras e com quais qualidades. Atualize a cada sprint conforme os requisitos evoluem.*

### 3.1.1. Requisitos Funcionais (sprint 1, refinar até sprint 5)

*Liste os RF numerados de forma objetiva e verificável. Cada RF deve poder ser convertido em caso de teste.*

| ID    | Descrição | Prioridade | Status       |
|-------|-----------|------------|--------------|
| RF001 | ...       | Alta       | Implementado |
| RF002 | ...       | Média      | Planejado    |

### 3.1.2. Regras de Negócio (sprint 1, refinar até sprint 5)

*Numere e redija as RN de forma implementável e testável. Toda RN deve ter pelo menos um teste automatizado associado a partir da sprint 3.*

| ID   | Descrição | RF associado |
|------|-----------|--------------|
| RN01 | ...       | RF001        |
| RN02 | ...       | RF001        |

### 3.1.3. Requisitos Não Funcionais — 8 Eixos ISO/IEC 25010 (sprints 1 a 5)

*Preencha os 8 eixos. Cada eixo deve ter ao menos um RNF verificável (com métrica, limite ou critério concreto) ou justificativa explícita de ausência. Evolua do conceitual (sprint 1) ao técnico mensurável (sprint 5).*

| Eixo                     | Requisito | Métrica / Critério | Como atendido |
|--------------------------|-----------|--------------------|---------------|
| USAB — Usabilidade       | ...       | ...                | ...           |
| CONF — Confiabilidade    | ...       | ...                | ...           |
| DES — Desempenho         | ...       | p95 < X ms         | ...           |
| SUP — Suportabilidade    | ...       | ...                | ...           |
| SEG — Segurança          | ...       | ...                | ...           |
| CAP — Capacidade         | ...       | ...                | ...           |
| REST — Restrições Design | ...       | ...                | ...           |
| ORG — Organizacionais    | ...       | ...                | ...           |

### 3.1.4. Matriz RF → RN → Endpoint (sprints 3 a 5)

*Matriz de cobertura mostrando quais RN e endpoints implementam cada RF.*

| RF    | RN associadas | Endpoint    | Método |
|-------|---------------|-------------|--------|
| RF001 | RN01, RN02    | `/usuarios` | POST   |

## 3.2. Arquitetura (sprints 1 a 5)

### 3.2.1. Diagrama de Arquitetura (sprints 3 e 4)

*Posicione aqui o diagrama de arquitetura da solução, indicando as camadas principais (Controller, Service, Repository, Model) e suas responsabilidades. Atualize sempre que necessário.*

### 3.2.2. Diagrama de Casos de Uso (sprint 1)

*Apresente o diagrama de casos de uso com atores (boneco), casos (elipse) e as relações `<<include>>` / `<<extend>>` com semântica correta. Consulte a notação de referência em `in02/suporte/use-case_3.0_v1.0.pdf`.*

### 3.2.3. Diagrama de Classes do Domínio (sprint 2)

*Diagrama UML de classes com entidades, atributos, relacionamentos e responsabilidades. Diferencie **associação**, **agregação** (losango vazio), **composição** (losango cheio) e **herança** (triângulo vazio). Multiplicidade explícita em toda associação.*

### 3.2.4. Diagrama de Sequência UML (sprint 3)

*Ao menos um fluxo prioritário, mostrando a interação entre as camadas Controller → Service → Repository → Banco. Linhas de vida verticais, ativação correta, mensagens síncronas e assíncronas diferenciadas, retornos tracejados.*

### 3.2.5. Diagrama de Atividades ou Estados (sprint 3)

*Ao menos um fluxo relevante em UML ou BPMN. Use a notação da ferramenta escolhida de forma consistente (sem misturar convenções).*

### 3.2.6. Diagrama de Implantação (sprints 4 e 5)

*Diagrama UML de deployment mostrando nós físicos, artefatos e canais de comunicação. Representa a visão Engineering + Technology do RM-ODP.*

### 3.2.7. Padrões de Projeto Aplicados (sprints 3 a 5)

*Documente os design patterns utilizados (Repository, Strategy, Factory, DTO etc.) e quais princípios SOLID se aplicam. Justifique a adoção de cada padrão com base em uma necessidade real do projeto.*

## 3.3. Wireframes (sprint 2)

*Posicione aqui as imagens do wireframe construído para sua solução e, opcionalmente, o link para acesso (mantenha o link sempre público para visualização)*

## 3.4. Guia de estilos (sprint 3)

*Descreva aqui orientações gerais para o leitor sobre como utilizar os componentes do guia de estilos de sua solução*

### 3.4.1 Cores

*Apresente aqui a paleta de cores, com seus códigos de aplicação e suas respectivas funções*

### 3.4.2 Tipografia

*Apresente aqui a tipografia da solução, com famílias de fontes e suas respectivas funções*

### 3.4.3 Iconografia e imagens 

*(esta subseção é opcional, caso não existam ícones e imagens, apague esta subseção)*

*posicione aqui imagens e textos contendo exemplos padronizados de ícones e imagens, com seus respectivos atributos de aplicação, utilizadas na solução*

## 3.5 Protótipo de alta fidelidade (sprint 3)

*posicione aqui algumas imagens demonstrativas de seu protótipo de alta fidelidade e o link para acesso ao protótipo completo (mantenha o link sempre público para visualização)*

## 3.6. Modelagem do banco de dados (sprints 2 e 4)

### 3.6.1. Modelo Entidade-Relacionamento (ER) (sprint 2)

*Apresente o modelo ER conceitual com entidades, atributos e relacionamentos. Use notação consistente (Chen ou Crow's Foot — não misture).*

### 3.6.2. Diagrama Entidade-Relacionamento (DER) (sprint 2)

*Posicione aqui o DER com cardinalidades explícitas em ambos os lados de cada relação e identificação de PK/FK. O DER deve ser coerente com o diagrama de classes (3.2.3).*

### 3.6.3. Modelo Relacional e Modelo Físico (sprints 2 e 4)

*Posicione aqui os diagramas de modelos relacionais do banco de dados, apresentando todos os esquemas de tabelas e suas relações. Inclua as migrations DDL numeradas e reproduzíveis (`CREATE TABLE`, `CREATE INDEX`, constraints `NOT NULL`, `UNIQUE`, `FOREIGN KEY`, `CHECK`). Utilize texto para complementar suas explicações quando necessário.*

### 3.6.4. Consultas SQL e lógica proposicional (sprint 2)

*posicione aqui uma lista de consultas SQL compostas, realizadas pelo back-end da aplicação web, com sua respectiva lógica proposicional, descrita conforme template abaixo. Lembre-se que para usar LaTeX em markdown, basta você colocar as expressões entre $ ou $$*

*Template de SQL + lógica proposicional*
#1 | ---
--- | ---
**Expressão SQL** | SELECT * FROM suppliers WHERE (state = 'California' AND supplier_id <> 900) OR (supplier_id = 100); 
**Proposições lógicas** | $A$: O estado é 'California' (state = 'California') <br> $B$: O ID do fornecedor não é 900 (supplier_id ≠ 900) <br> $C$: O ID do fornecedor é 100 (supplier_id = 100)
**Expressão lógica proposicional** | $(A \land B) \lor C$
**Tabela Verdade** | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$(A \land B)$</th> <th>$(A \land B) \lor C$</th> </tr> </thead> <tbody> <tr> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> </tr> </tbody> </table>

*Dica: edite a tabela verdade fora do markdown, para ter melhor controle*

## 3.7. WebAPI e endpoints (sprints 3 e 4)

*Utilize um link para outra página de documentação contendo a descrição completa de cada endpoint. Ou descreva aqui cada endpoint criado para seu sistema.* 

*Cada endpoint deve conter endereço, método (GET, POST, PUT, PATCH, DELETE), header, body, formatos de response e os status codes possíveis (200, 201, 204, 400, 401, 403, 404, 409, 422, 500).*

## 3.8. Autenticação, Autorização e Resiliência (sprint 5)

### 3.8.1. Autenticação

*Descreva o fluxo de autenticação implementado: persistência de senha com hash bcrypt/argon2 (parâmetros de custo explícitos e justificados), validação de credenciais e criação de sessão. Senhas em texto plano no banco não são aceitas.*

### 3.8.2. Controle de sessão

*Descreva o controle de sessão baseado em `session id` persistido em tabela própria, com expiração. Se optar por JWT, justifique a escolha explicando os trade-offs (stateless, não revogável, payload exposto).*

### 3.8.3. Autorização

*Descreva as regras de autorização por rota e por operação, baseadas no perfil do usuário autenticado. A verificação deve ocorrer no backend — o frontend nunca é fonte de verdade para autorização.*

### 3.8.4. Estratégias de Resiliência

*Descreva as estratégias aplicadas no tratamento de falhas de rede: timeout, retry com backoff exponencial, circuit breaker e idempotência em operações críticas (`PUT`, `DELETE`, operações de pagamento etc.).*

## 3.9. Matriz de Rastreabilidade (RTM) (sprints 3 a 5)

*A RTM consolida a rastreabilidade completa do sistema. Um elo quebrado invalida toda a cadeia — mantenha-a atualizada a cada sprint. A partir da sprint 3 não deve haver lacunas nos fluxos centrais.*

| Persona | RF    | RN   | Endpoint    | Tela     | Teste | Evidência        |
|---------|-------|------|-------------|----------|-------|------------------|
| ...     | RF001 | RN01 | `/usuarios` | Cadastro | CT02  | print, log, relatório de cobertura |

# <a name="c4"></a>4. Desenvolvimento da Aplicação Web

## 4.1. Primeira versão da aplicação web (sprint 3)

*Descreva e ilustre aqui o desenvolvimento da primeira versão do sistema web. Utilize prints de tela para ilustrar. Indique obrigatoriamente: (a) o que foi implementado, (b) o que não foi concluído, (c) dificuldades técnicas enfrentadas e próximos passos.*

## 4.2. Segunda versão da aplicação web (sprint 4)

*Descreva e ilustre aqui o desenvolvimento da segunda versão do sistema web, com foco no que foi consolidado entre a primeira versão funcional e o sistema operacional integrado. Utilize prints de tela para ilustrar. Indique obrigatoriamente: (a) o que foi implementado, (b) o que não foi concluído, (c) dificuldades técnicas enfrentadas e próximos passos.*

## 4.3. Versão final da aplicação web (sprint 5)

*Descreva e ilustre aqui o desenvolvimento da versão final do sistema web, com foco em refatorações, correções finais e na camada de autenticação/autorização entregue. Utilize prints de tela para ilustrar. Indique obrigatoriamente: (a) o que foi refinado ou adicionado desde a sprint 4, (b) pendências remanescentes, (c) dificuldades técnicas enfrentadas.*

# <a name="c5"></a>5. Testes

## 5.1. Relatório de testes de integração de endpoints automatizados (sprint 4)

*Liste e descreva os testes automatizados dos endpoints criados e planejados para sua solução, implementados com **Jest**. Cubra as duas abordagens:*

- ***White-box*** *— testes unitários de Service que exercitam ramos internos, exceções e regras de negócio (conhecimento da implementação).*
- ***Black-box*** *— testes de integração dos endpoints via Jest + Supertest, verificando apenas o contrato HTTP (status, body, efeito observável), sem depender da implementação interna.*

*Posicione aqui também o relatório de cobertura de testes Jest se houver (através de link ou transcrito para estrutura markdown).*

## 5.2. Testes de usabilidade (sprint 5)

### 5.2.1. Relatório de testes de guerrilha

*Posicione aqui as tabelas com enunciados de tarefas, etapas e resultados de testes de usabilidade. Ou utilize um link para seu relatório de testes (mantenha o link sempre público para visualização).*

### 5.2.2. Relatório de testes SUS (System Usability Scale)

*Posicione aqui o relatório dos testes SUS realizados.*

# <a name="c6"></a>6. Estudo de Mercado e Plano de Marketing (sprint 4)

## 6.1 Resumo Executivo

*Preencher com até 300 palavras, sem necessidade de fonte*

*Apresente de forma clara e objetiva os principais destaques do projeto: oportunidades de mercado, diferenciais competitivos da aplicação web e os objetivos estratégicos pretendidos.*

## 6.2 Análise de Mercado

*a) Visão Geral do Setor (até 250 palavras)*
*Contextualize o setor no qual a aplicação está inserida, considerando aspectos econômicos, tecnológicos e regulatórios. Utilize fontes confiáveis.*

*b) Tamanho e Crescimento do Mercado (até 250 palavras)*
*Apresente dados quantitativos sobre o tamanho atual e projeções de crescimento do mercado. Utilize fontes confiáveis.*

*c) Tendências de Mercado (até 300 palavras)*
*Identifique e analise tendências relevantes (tecnológicas, comportamentais e mercadológicas) que influenciam o setor. Utilize fontes confiáveis.*

## 6.3 Análise da Concorrência

*a) Principais Concorrentes (até 250 palavras)*
*Liste os concorrentes diretos e indiretos, destacando suas principais características e posicionamento no mercado.*

*b) Vantagens Competitivas da Aplicação Web (até 250 palavras)*
*Descreva os diferenciais da sua aplicação em relação aos concorrentes, sem necessidade de citação de fontes.*


## 6.4 Público-Alvo

*a) Segmentação de Mercado (até 250 palavras)*
Descreva os principais segmentos de mercado a serem atendidos pela aplicação. Utilize bases de dados e fontes confiáveis.*

*b) Perfil do Público-Alvo (até 250 palavras)*
*Caracterize o público-alvo com dados demográficos, psicográficos e comportamentais, incluindo necessidades específicas. Utilize fontes obrigatórias.*


## 6.5 Posicionamento

*a) Proposta de Valor Única (até 250 palavras)*
*Defina de maneira clara o que torna a sua aplicação única e valiosa para o mercado.*

*b) Estratégia de Diferenciação (até 250 palavras)*
*Explique como sua aplicação se destacará da concorrência, evidenciando a lógica por trás do posicionamento.*

## 6.6 Estratégia de Marketing 

*a) Produto/Serviço (até 200 palavras)*
*Descreva as funcionalidades, benefícios e diferenciais da aplicação*

*b) Preço (até 200 palavras)*
*Explique o modelo de precificação adotado e justifique com base nas análises anteriores.*

*c) Praça (Distribuição) (até 200 palavras)*
*Apresente os canais digitais utilizados para distribuir e entregar a aplicação ao público.*

*d) Promoção (até 200 palavras)*
*Descreva as estratégias digitais planejadas, como SEO, redes sociais, marketing de conteúdo e campanhas pagas.*

# <a name="c7"></a>7. Conclusões e trabalhos futuros (sprint 5)

*Escreva de que formas a solução da aplicação web atingiu os objetivos descritos na seção 2 deste documento. Indique pontos fortes e pontos a melhorar de maneira geral.*

*Relacione os pontos de melhorias evidenciados nos testes com planos de ações para serem implementadas. O grupo não precisa implementá-las, pode deixar registrado aqui o plano para ações futuras*

*Relacione também quaisquer outras ideias que o grupo tenha para melhorias futuras*

# <a name="c8"></a>8. Referências (sprints 1 a 5)

_Incluir as principais referências de seu projeto, para que seu parceiro possa consultar caso ele se interessar em aprofundar. Um exemplo de referência de livro e de site:_<br>

LUCK, Heloisa. Liderança em gestão escolar. 4. ed. Petrópolis: Vozes, 2010. <br>
SOBRENOME, Nome. Título do livro: subtítulo do livro. Edição. Cidade de publicação: Nome da editora, Ano de publicação. <br>

INTELI. Adalove. Disponível em: https://adalove.inteli.edu.br/feed. Acesso em: 1 out. 2023 <br>
SOBRENOME, Nome. Título do site. Disponível em: link do site. Acesso em: Dia Mês Ano

# <a name="c9"></a>Anexos

*Inclua aqui quaisquer complementos para seu projeto, como diagramas, imagens, tabelas etc. Organize em sub-tópicos utilizando headings menores (use ## ou ### para isso)*
