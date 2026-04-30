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

  &emsp; A Defesa Civil de Santo André, ligada à Secretaria de Meio Ambiente e Mudanças Climáticas, é responsável por todo o ciclo de gestão de desastres no município  da prevenção à recuperação. Mesmo com essa atuação consolidada, um problema persiste: as informações que sustentam o atendimento emergencial estão espalhadas. Cadastros socioestruturais, controle de abrigos e logística humanitária ainda dependem de planilhas, formulários em papel e sistemas que não conversam entre si. 

  &emsp; Na prática, cruzar a localização de uma família com seu perfil de vulnerabilidade, ou seja,  se há idosos, gestantes, crianças ou pessoas com deficiência  é um processo lento e sujeito a falhas. O acolhimento em abrigos sofre com a mesma lógica: não existe hoje uma ferramenta que reúna triagem de saúde, composição familiar e demandas de assistência social nos moldes do SUAS. No lado logístico, o controle de donativos, o registro de bens sob custódia e o manejo de animais resgatados funcionam isoladamente, prejudicando a rastreabilidade e a coordenação entre as secretarias de Habitação, Saúde e Assistência Social. Sem uma interface centralizada, a visualização do cenário de crise em tempo real fica comprometida, assim como o planejamento do Plano de Contingência municipal.
  
  &emsp; A solução a ser desenvolvida nasce para resolver essa fragmentação. Trata-se de uma aplicação web georreferenciada que unifica o atendimento emergencial em uma só plataforma, organizada em módulos complementares: mapeamento socioestrutural com captura de GPS e registro fotográfico para priorização de evacuações; gestão de abrigos com triagem multidisciplinar e prontuário SUAS; e logística humanitária cobrindo donativos, bens patrimoniais e animais. A solução ainda oferece um painel com mapas de calor, filtros operacionais e exportação de dados. O valor central do projeto está em converter informações hoje dispersas em dados estratégicos disponíveis em tempo real, fortalecendo a capacidade de resposta de Santo André e sua resiliência diante de eventos climáticos cada vez mais frequentes.


# <a name="c2"></a>2. Visão Geral da Aplicação Web (sprint 1)

## 2.1. Escopo do Projeto (sprints 1 e 4)

### 2.1.1. Modelo de 5 Forças de Porter 

<div align="center">
<sub>Figura 1 - 5 forças de porter - Defesa cívil</sub>
<img src="./assets/5forçasdeporter.png">
<sup>Fonte: Equipe x, Faculdade Inteli 2026</sup>
</div>

A aplicação do modelo das Cinco Forças de Porter, criado em 1979<sup>1</sup>, é uma ferramenta de análise estratégica originalmente empresarial, mas que pode ser adaptada a organizações públicas<sup>7</sup>. A Defesa Civil de Santo André é um órgão público sem fins lucrativos que coordena ações de proteção e defesa civil no município<sup>5</sup>. A análise a seguir adapta cada força ao contexto desse órgão.

A rivalidade entre similares possui intensidade moderada. A Defesa Civil não enfrenta concorrência direta, mas divide o cenário de emergências com órgãos como o Corpo de Bombeiros, o SAMU e a Guarda Civil Municipal<sup>5</sup>. Em Santo André, essa relação é predominantemente colaborativa, com operações conjuntas e compartilhamento de responsabilidades<sup>6</sup>. Ainda assim, todos disputam indiretamente atenção e orçamento governamental, reforçando a necessidade de integração eficiente entre instituições<sup>7</sup>.

O poder de negociação dos fornecedores é alto. O principal fornecedor é o governo: a Prefeitura define o orçamento, o Estado e a União controlam repasses frequentemente condicionados a decretos de emergência<sup>2</sup>. A Defesa Civil também depende de órgãos como o CEMADEN para dados meteorológicos<sup>4</sup>. Essa dependência reduz a autonomia para decisões estratégicas, tornando essencial otimizar os recursos disponíveis com ferramentas que aumentem eficiência<sup>7</sup>.

O poder de negociação dos clientes é baixo a moderado. Os cidadãos não escolhem outro prestador nem negociam preço, mas exercem influência por meio de cobrança pública em emergências, amplificada por redes sociais e imprensa, afetando decisões políticas sobre orçamento e prioridades<sup>7</sup>. Isso evidencia que transparência e eficiência operacional são fundamentais para a legitimidade do órgão<sup>6</sup>.

A ameaça de serviços substitutos é baixa. Aplicativos do INMET e CEMADEN oferecem alertas no celular<sup>4</sup>, seguros cobrem danos patrimoniais e engenheiros privados avaliam riscos estruturais. Contudo, nenhum substitui o conjunto: o app avisa que vai chover, mas quem aciona equipes, remove famílias e coordena abrigos é a Defesa Civil<sup>5</sup>. Essa baixa substituição reforça a necessidade de sistemas próprios para gestão de crises<sup>7</sup>.

A ameaça de novos entrantes é baixa a moderada. ONGs e empresas privadas podem oferecer serviços pontuais como apoio logístico, porém a Lei 12.608/2012<sup>2</sup> e a Lei 14.750/2023<sup>3</sup> estabelecem a proteção civil como dever constitucional dos municípios, limitando novos agentes com atuação completa. Isso mantém a Defesa Civil como ator central, mas exige modernização contínua<sup>6</sup>.

Deste modo, a Defesa Civil de Santo André ocupa posição institucional sólida<sup>6</sup>. O maior desafio é manter relevância e recursos nos períodos sem desastres, quando a atenção política tende a se desviar, reforçando a importância de ferramentas como o GeoRisco para demonstrar resultados contínuos<sup>7</sup>.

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

### 2.1.4. Value Proposition Canvas: 
<img src="./assets/canvasdevalor.png">

## 2.1.4.1 Perfil do Cliente: Defesa Civil Santo André

## 2.1.4.1.1 Tarefas (Customer jobs):

- Responder a emergências climáticas e geológicas de forma ágil e coordenada.

- Cadastrar e monitorar famílias e imóveis localizados em áreas de risco.

- Planejar ações preventivas municipais e traçar planos de contingência.

- Coordenar a logística de operação e acolhimento nos abrigos.

- Gerir a logística de recursos, bens, animais e doações recebidas durante as crises.

- Comunicar e acionar secretarias durante as crises.

## 2.1.4.1.2 Dores (Pains):

- Lidar com informações descentralizadas, muitas vezes registradas em papel ou em sistemas não integrados, o que gera a impossibilidade de cruzar dados cruciais.

- Ausência de uma visão em tempo real durante as emergências, resultando em resposta lenta diante das crises.

- Falta de integração e comunicação efetiva entre as diferentes secretarias municipais.

- Gargalos operacionais no acolhimento em abrigos e total falta de logística no controle de bens, animais e donativos.

## 2.1.4.1.3  Ganhos Esperados (Gains):

- Obter uma visão em tempo real das ocorrências e do status dos abrigos.

- Garantir a integração real e efetiva entre todas as secretarias envolvidas na resposta à emergência.

- Ter capacidade para tomada de decisão mais rápida e precisa baseada em dados.

- Alcançar um planejamento preventivo eficaz que gere verdadeira resiliência urbana.

- Conseguir priorizar grupos vulneráveis (idosos, crianças, PCDs) durante as ações de evacuação.

## 2.1.4.2 Proposta de Valor

### 2.1.4.2.1 Produtos e serviços

- Aplicação web GeoRisco Santo André — plataforma central de gestão.
- Módulo de cadastro georreferenciado de famílias e imóveis
- Módulo de gestão de abrigos (vagas, entrada/saída, perfil).
- Módulo de logística humanitária (donativos, bens, animais).
- Painel de visualização de dados em tempo real.
- Coleta de dados via celular/tablet em campo.
- Relatórios e filtros para tomada de decisão.

### 2.1.4.2.2 Aliviadores de dores

- Centraliza todas as informações em um único sistema integrado
- Integra os dados antes separados em papel e sistemas isolados
- Cruza dados da localização + vulnerabilidade social para priorização
- Automatiza processos manuais, reduzindo erros e retrabalho
- Visão real do monitoramento em tempo real de todas as ocorrências
- Comunica e melhora o fluxo entre Saúde, Habitação e Assistência Social
- Organiza o controle de bens, animais resgatados e donativos

### 2.1.4.2.3 Criadores de ganho


- Identificação imediata de grupos vulneráveis (idosos, crianças, PCDs)
- Priorização inteligente em evacuações e acolhimentos
- Monitoramento de abrigos em tempo real (capacidade, fluxo)
- Relatórios estratégicos para Plano de Contingência
- Fortalecimento da gestão pública e da resiliência urbana
- Aumento da segurança da população em situações de emergência
 
### 2.1.4.3 Fit alinhamento dor/ganho ↔ solução 

| Necessidade do cliente | Elemento do GeoRisco que responde | 
|----------|----------|
| Informações em papel e sistemas isolados impedem cruzamento de dados | Hall da Loja Cobasi | 
| Ausência de visão em tempo real gera resposta lenta durante emergências | Painel de monitoramento em tempo real + coleta de campo via celular alimentam o sistema sem atraso |
| Falta de integração entre secretarias dificulta coordenação | Módulo integra Saúde, Habitação e Assistência Social em uma visão única, com dados compartilhados em tempo real |
| Gargalo no acolhimento: sem controle de vagas e perfil das famílias | Módulo de gestão de abrigos com vagas, entrada/saída e perfil das famílias resolve o gargalo operacional |
| Falta de logística no controle de bens, animais e donativos | Módulo de logística humanitária organiza recebimento, estoque e distribuição de donativos e animais resgatados |
| Desejo de priorizar grupos vulneráveis (idosos, crianças, PCDs) |Cruzamento de georreferenciamento + perfil socioeconômico identifica e prioriza automaticamente os grupos mais vulneráveis |
| Necessidade de tomada de decisão rápida e baseada em dados | Relatórios estratégicos e filtros customizáveis entregam informação acionável para gestores em tempo real |
| Planejamento preventivo e construção de resiliência urbana | Histórico de ocorrências + relatórios para Plano de Contingência fundamentam decisões preventivas de longo prazo |

## 2.1.5. Matriz de Riscos

A matriz de riscos é uma ferramenta visual e analítica essencial para a gestão de projetos, projetada para identificar e avaliar tanto potenciais adversidades quanto oportunidades que podem impactar nossos objetivos. Ela funciona a partir do cruzamento de dois eixos principais: a probabilidade de ocorrência de um evento e o impacto gerado por ele (Risco = Impacto x Probabilidade). Essa representação gráfica quantifica e classifica cada cenário em diferentes níveis de criticidade, tornando-os transparentes e tangíveis. Dessa forma, é possível priorizar esforços de maneira inteligente e elaborar um plano de ação estratégico para mitigar ameaças ou potencializar benefícios. A seguir, apresentamos a matriz de riscos aplicada ao nosso projeto, ilustrando as situações mapeadas pela equipe e suas respectivas ações de controle:

<div align="center">

<sub>Figura 4 - Matriz de Risco</sub>

<img src="./assets/matriz.png">

<sub>Fonte: Equipe 5 - Inteli 2026</sub>
</div>


### 2.1.5.1 Riscos 

Foram identificados seis riscos no projeto GeoRisco Santo André. Os riscos R1 (60%) e R3 (65%) apresentam as maiores probabilidades de ocorrência, ambos com impacto alto, sendo classificados como riscos de criticidade muito alta. O R4, apesar de probabilidade média (55%), possui impacto alto em virtude da exposição de dados sensíveis sob a LGPD. Os riscos R2 (55%) e R5 (45%) apresentam probabilidade média-alta com impacto médio, exigindo monitoramento contínuo. O R6 (25%) é o de menor criticidade e foi formalmente aceito. A soma ponderada das probabilidades indica que ao menos dois riscos críticos irão manifestar-se durante o projeto, demandando respostas preventivas desde a primeira sprint.

| Risco | Descrição | Probabilidade | Impacto | Plano de Ação |
| :---: | :---: | :---: | :---: | :---: |
| **R1: Escopo Excessivo** | Múltiplos módulos simultâneos podem comprometer a qualidade do MVP no prazo fixo. | Alta (60%) | Alto | Priorização rigorosa das funcionalidades por valor de negócio, focando no módulo de campo. |
| **R2: Integridade de Dados** | Nomes coincidentes ou omissão de dados por munícipes podem gerar cadastros duplicados ou incompletos. | Média (55%) | Médio | Implementação de identificação secundária e validações de unicidade no backend. |
| **R3: Falha de GPS/Conexão** | Áreas de risco com sinal precário podem inviabilizar a captura obrigatória de coordenadas. | Alta (65%) | Alto | Adoção de modo offline-first e permissão para inserção manual de coordenadas em caso de falha. |
| **R4: Segurança de Dados** | A ausência de autenticação (restrição Inteli) expõe dados sensíveis de populações vulneráveis. | Média (55%) | Alto | Uso de chaves de acesso por setor, anonimização de dados de teste e sigilo de URLs. |
| **R5: Resistência à Adoção** | Agentes habituados ao papel podem resistir à transição digital em contextos de alta pressão. | Média (45%) | Médio | Foco em UX intuitiva para campo e sessões de validação contínua com os usuários finais. |
| **R6: Isolamento de Dados** | A falta de integração com APIs externas limita a atualização automática de informações em tempo real. | Baixa (25%) | Baixo | Aceite do risco no âmbito acadêmico, prevendo arquitetura modular para futuras integrações. |


**Risco 1 - Escopo excessivo compromete a qualidade do MVP no prazo semestral**
A definição de múltiplos módulos simultâneos para uma equipe em formação com prazo acadêmico fixo gera um risco real de entregas incompletas. O impacto é considerado Alto (com 60% de probabilidade), pois compromete o núcleo do produto mínimo viável, um cenário sustentado pelos dados do *CHAOS Report*, que aponta que 52% dos projetos de TI falham por questões de escopo, custo ou prazo. O plano de mitigação foca na priorização rigorosa das funcionalidades por valor de negócio, concentrando as primeiras entregas exclusivamente no módulo de campo e tratando os demais como requisitos desejáveis.

**Risco 2 - Dados incompletos ou duplicados prejudicam a integridade do cadastro**

Munícipes em situação de vulnerabilidade tendem a omitir informações por receio, o que pode gerar cadastros vazios ou duplicados. O impacto é Médio (55% de probabilidade), pois afeta a qualidade da base de dados, um desafio correlacionado aos dados do *CHAOS Report* sobre as falhas geradas por informações incompletas. Como plano de mitigação, o sistema incluirá campos de identificação secundária (nome dos pais, apelidos, referência comunitária) e implementará validações de unicidade no *backend* para alertar sobre possíveis duplicatas.

**Risco 3 - Instabilidade de GPS e conectividade compromete o georreferenciamento em campo**

A atuação em áreas de risco (encostas e favelas) esbarra na frequente ausência de sinal de internet e GPS, o que pode inviabilizar o registro georreferenciado, principal função do sistema. O impacto é Alto (65% de probabilidade), exigindo uma ação robusta baseada nas diretrizes técnicas do *PMBOK*. O plano de ação adota uma abordagem híbrida: o sistema tentará capturar o GPS automaticamente, disponibilizará inserção manual em caso de falha, e realizará o armazenamento *offline* temporário dos dados, sincronizando-os automaticamente assim que a conexão for restabelecida.

**Risco 4 - Ausência de autenticação expõe dados sensíveis de populações vulneráveis**

A restrição institucional de não incluir autenticação individual entra em conflito com o processamento de dados sensíveis da população (saúde, composição familiar, CPF), em desconformidade com a *LGPD* (Lei nº 13.709/2018). O impacto é Alto (55% de probabilidade) devido ao potencial de violação de direitos fundamentais. Para mitigar esse risco sem ferir a restrição do projeto, serão criadas chaves de acesso por setor (senhas compartilhadas), as URLs do sistema não serão públicas e todos os dados de testes serão rigorosamente anonimizados.

**Risco 5 - Resistência dos agentes de campo à adoção do sistema digital**

Profissionais habituados ao uso de papel podem rejeitar a digitalização em contextos de pressão. O impacto é Médio (45% de probabilidade), fundamentado por pesquisas da *RAP/FGV* que comprovam que a resistência pessoal e cultural é o principal entrave na transformação digital pública. O plano de mitigação baseia-se na criação de uma interface de altíssima usabilidade (tipografia legível, fluxo linear, campos mínimos) e na condução de sessões de validação constante com os próprios agentes para incorporar seus *feedbacks* iterativamente.

**Risco 6 - Isolamento de dados limita a atualização automática de informações externas**

A restrição do projeto de não integrar *WebAPIs* externas impede o consumo em tempo real de dados climáticos ou de outras secretarias. O impacto é Baixo (25% de probabilidade), pois é uma limitação de escopo previsível e controlável. Seguindo as estratégias do *PMBOK* para riscos menores onde o custo de mitigação não compensa, a abordagem será de Aceite passivo: a arquitetura do sistema será bem documentada e deixará pontos de extensão preparados para que integrações futuras possam ser feitas pós-entrega.

### 2.1.5.2 Oportunidades 

Foram identificadas cinco oportunidades estratégicas. A O4 (alinhamento ODS) apresenta a maior probabilidade de realização (80%), constituindo um diferencial institucional de baixo custo de exploração. A O5 (priorização por vulnerabilidade) combina alta probabilidade (70%) com impacto potencial muito alto, sendo a oportunidade de maior valor estratégico para o parceiro. As oportunidades O1 (escalabilidade) e O3 (interoperabilidade) têm probabilidade média (50–55%) e impacto alto, dependendo da qualidade da documentação técnica entregue. A O2 (dashboard) apresenta probabilidade média-alta (65%) e alto impacto, sendo tratada como entregável desejável prioritário após o MVP.

| Oportunidade | Descrição | Probabilidade | Impacto | Plano de Ação |
| :--- | :--- | :--- | :--- | :--- |
| **O1: Escalabilidade** | Arquitetura modular que permite a replicação do sistema em outros municípios brasileiros. | Média (55%) | Alto | Elaborar documentação técnica detalhada e guia de implantação genérico para o GeoRisco. |
| **O2: Inteligência Estratégica** | Dashboards interativos que transformam dados dispersos em visualizações para tomada de decisão. | Média-Alta (65%) | Alto | Priorizar filtros por setor de risco e vulnerabilidade (idosos, PCDs) após a entrega do MVP. |
| **O3: Interoperabilidade** | Banco de dados unificado que serve de base para integração futura entre secretarias municipais. | Média (50%) | Alto | Modelar banco de dados com esquemas padronizados para facilitar futuras integrações e exportações. |
| **O4: Visibilidade Institucional** | Alinhamento com múltiplos ODS da Agenda 2030, fortalecendo a imagem pública do projeto. | Alta (80%) | Médio | Incluir referências explícitas aos ODS na documentação e apresentações finais do projeto. |
| **O5: Agilidade na Resposta** | Cruzamento de geolocalização com perfis de vulnerabilidade para otimizar protocolos de evacuação. | Alta (70%) | Muito Alto | Implementar sinalização visual clara para grupos prioritários no painel de busca já no MVP. |


**Oportunidade 1 - Arquitetura modular viabiliza escalabilidade para outros municípios brasileiros**

A carência de soluções integradas na Defesa Civil nacional permite que o sistema seja replicado por outras prefeituras ou organizações. O impacto é Alto (55% de probabilidade), fundamentado por estudos de Silva et al. (2025) que evidenciam o forte potencial de replicação de soluções digitais municipais bem-sucedidas no Brasil. O plano de aproveitamento consiste em elaborar uma documentação técnica detalhada e um guia de implantação genérico, separando as configurações específicas de Santo André do núcleo da aplicação.

**Oportunidade 2 - Dashboard visual transforma dados fragmentados em inteligência estratégica para o município**

A criação de um painel interativo com mapas de calor e filtros de dados apoia diretamente a revisão do Plano de Contingência municipal da Defesa Civil. O impacto é Alto (65% de probabilidade), alinhando-se ao PMBOK, que classifica a geração de valor estratégico ao stakeholder como uma oportunidade (risco positivo) a ser explorada ativamente. O plano de ação priorizará o desenvolvimento deste dashboard logo após o MVP, focando em filtros operacionais críticos, como setor de risco, faixa etária e níveis de vulnerabilidade.

**Oportunidade 3 - Banco de dados unificado serve de base para interoperabilidade futura entre secretarias municipais**

A estruturação de um banco de dados coeso pode servir como fundação técnica para a integração futura com outras secretarias (Saúde, Habitação, Assistência Social). O impacto é Alto (50% de probabilidade), indo diretamente ao encontro da Estratégia de Governo Digital 2023–2026 (Decreto nº 11.350/2023), que estabelece a interoperabilidade entre sistemas públicos como diretriz nacional. O plano foca em uma modelagem de dados com separação de domínios e esquemas padronizados, facilitando exportações e integrações posteriores.

**Oportunidade 4 - Alinhamento com múltiplos ODS confere visibilidade institucional ao projeto e ao parceiro**

O sistema atende diretamente a metas globais de desenvolvimento sustentável e gestão humanitária. O impacto é Médio, mas com altíssima probabilidade (80%), ancorado nas diretrizes da Agenda 2030 da ONU (especialmente os ODS 1, 3, 11, 13, 16 e 17). Para aproveitar essa oportunidade, a documentação final e as apresentações incluirão referências explícitas a esses ODS, demonstrando com exemplos práticos como as funcionalidades da solução contribuem para as metas globais, fortalecendo o discurso político e institucional da Prefeitura.

**Oportunidade 5 - Cruzamento de geolocalização com perfis de vulnerabilidade agiliza protocolos de evacuação**

Vincular dados georreferenciados a perfis sensíveis (idosos, PCDs, crianças, gestantes) permite que a Defesa Civil priorize o resgate dessas populações de forma imediata durante desastres. O impacto é Muito Alto (70% de probabilidade), pois tem o potencial real de agilizar respostas e salvar vidas, sendo classificado pela literatura de Carvalho e Rabechini Jr. (2015) e pelo PMI como uma oportunidade de extrema relevância. O plano determina a implementação e sinalização visual clara desses filtros logo no painel de busca do MVP, destacando essa funcionalidade como o principal diferencial operacional da entrega.

## 2.2. Personas 

<img src="../assets/Persona-Jorge-Faria.png">

<center>Figura 0x - Matriz de Risco

//commit 


## 2.2. Personas (sprint 1)

*Posicione aqui suas Personas em forma de texto markdown com imagens, ou como imagem de template preenchido. Atualize esta seção ao longo do módulo se necessário.*
Jorge Faria, 39 anos, é agente de campo da Defesa Civil de Santo André, com formação técnica em Segurança Pública e quatro anos de experiência em áreas de risco. Sua rotina envolve vistorias, coleta de dados e apoio em evacuações, exigindo rapidez e precisão em cenários muitas vezes imprevisíveis. Apesar da experiência prática, ele ainda depende de processos manuais, como registros em papel e planilhas, o que torna o trabalho mais lento e aumenta as chances de erros, perda de informações e retrabalho.
Além disso, a ausência de geolocalização nos registros dificulta a identificação precisa das ocorrências, e a falta de um histórico acessível impede consultas rápidas em campo. Isso compromete a tomada de decisão, principalmente em situações emergenciais, onde é essencial identificar rapidamente perfis prioritários, como idosos e famílias em situação de vulnerabilidade. Esses desafios impactam diretamente a eficiência e a segurança das operações realizadas por Jorge e sua equipe.
Diante desse cenário, Jorge busca soluções que tragam mais agilidade, organização e confiabilidade ao seu trabalho. Ele precisa de ferramentas digitais com formulários inteligentes, captura automática de localização e funcionamento offline, além de um sistema centralizado que permita acesso rápido ao histórico de dados. Suas motivações estão ligadas à redução de erros, otimização do tempo e melhoria no atendimento à população, refletindo seu forte senso de responsabilidade e seu desejo de atuar de forma mais eficiente em situações críticas.

## 2.3. User Stories (sprints 1 a 5)

*Posicione aqui a lista de User Stories levantadas para o projeto. Siga o template de User Stories e utilize a mesma referência USXX no roadmap de seu quadro Kanban. Indique todas as User Stories mapeadas, mesmo aquelas que não forem implementadas ao longo do projeto. Não se esqueça de explicar o INVEST das 5 User Stories prioritárias*

*ATUALIZE ESTA SEÇÃO SEMPRE QUE ALGUMA DEMANDA MUDAR EM SEU PROJETO*

*Template de User Story*
Identificação | USXX (troque XX por numeração ordenada das User Stories)
--- | ---
Persona | nome da Persona
User Story | "como (papel/perfil), posso (ação/meta), para (benefício/razão)"
Critério de aceite 1 | CR1: descrever cenário + testes de aceite
Critério de aceite 2 | CR2: descrever cenário + testes de aceite
Critério de aceite ... | CR...
Critérios INVEST | *(Por que é Independente? Por que é Negociável? Por que é Valorosa? Por que é Estimável? Por que é Pequena? Por que é Testável?)*

# <a name="c3"></a>3. Projeto da Aplicação Web (sprints 1 a 5)

## 3.1. Requisitos do Sistema (sprints 1 a 5)

Os requisitos do sistema são descrições do que a aplicação deve fazer e de como ela deve se comportar para atender às necessidades dos usuários. Eles funcionam como um guia para o desenvolvimento, definindo tanto as funcionalidades esperadas quanto as regras e qualidades do sistema.
Essa seção apresenta os requisitos do sistema de georreferenciamento de Santo André, incluindo os Requisitos Funcionais (RF), que descrevem as funcionalidades da aplicação, as Regras de Negócio (RN), que definem como essas funcionalidades devem operar, e os Requisitos Não Funcionais (RNF), que estabelecem critérios de qualidade, como desempenho e segurança. Esses requisitos foram definidos com base no problema apresentado pela Defesa Civil e nos fluxos principais do sistema, considerando o cadastro socioestrutural, a visualização de dados e a logística humanitária.

### 3.1.1. Requisitos Funcionais (sprint 1, refinar até sprint 5)

Os Requisitos Funcionais (RF) definem as funcionalidades que o sistema deve executar, descrevendo de forma objetiva as ações disponíveis aos usuários. Nesse projeto, incluem o cadastro georreferenciado de famílias, o registro de vulnerabilidades e as funcionalidades de consulta, filtragem e visualização de dados. Esses requisitos orientam o desenvolvimento, garantindo que o sistema atenda às necessidades da Defesa Civil de forma clara, verificável e testável.

| ID    | Descrição                                                                                                                                   | Prioridade | Status    |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| RF001 | O sistema deve permitir o cadastro de famílias em áreas de risco com captura obrigatória de coordenadas geográficas (latitude e longitude). | Alta       | Planejado |
| RF002 | O sistema deve permitir salvar cadastros offline e sincronizar automaticamente quando houver conexão.                                       | Alta       | Planejado |
| RF003 | O sistema deve permitir inserção manual de localização (referência) quando o GPS não estiver disponível.                                    | Alta       | Planejado |
| RF004 | O sistema deve permitir o registro completo do núcleo familiar, incluindo dados do responsável e composição familiar.                       | Alta       | Planejado |
| RF005 | O sistema deve permitir cadastrar múltiplos membros por residência sem limite máximo.                                                       | Alta       | Planejado |
| RF006 | O sistema deve permitir registrar a quantidade de moradores por faixa etária (crianças, adultos, idosos).                                   | Alta       | Planejado |
| RF007 | O sistema deve permitir identificar e registrar gestantes e lactantes, incluindo período.                                                   | Alta       | Planejado |
| RF008 | O sistema deve permitir identificar moradores com mobilidade reduzida ou acamados e classificá-los como prioridade máxima.                  | Alta       | Planejado |
| RF009 | O sistema deve permitir registrar informações do imóvel (tipo, condição, número de pavimentos).                                             | Alta       | Planejado |
| RF010 | O sistema deve permitir registrar o setor de risco associado ao imóvel.                                                                     | Alta       | Planejado |
| RF011 | O sistema deve calcular automaticamente a prioridade de evacuação com base em fatores de vulnerabilidade e risco do imóvel.                 | Alta       | Planejado |
| RF012 | O sistema deve permitir a consulta de registros cadastrados.                                                                                | Alta       | Planejado |
| RF013 | O sistema deve permitir busca por nome do responsável familiar.                                                                             | Alta       | Planejado |
| RF014 | O sistema deve permitir filtrar registros por setor de risco.                                                                               | Alta       | Planejado |
| RF015 | O sistema deve permitir filtrar por presença de idosos, crianças ou gestantes.                                                              | Alta       | Planejado |
| RF016 | O sistema deve permitir filtrar por nível de vulnerabilidade.                                                                               | Alta       | Planejado |
| RF017 | O sistema deve permitir visualizar dados georreferenciados em mapa.                                                                         | Alta       | Planejado |
| RF018 | O sistema deve permitir identificar, em tempo real, a quantidade de pessoas e o perfil prioritário em cada território monitorado.           | Alta       | Planejado |
| RF019 | O sistema deve permitir editar dados de cadastros existentes.                                                                               | Alta       | Planejado |
| RF020 | O sistema deve manter histórico de alterações nos registros.                                                                                | Alta       | Planejado |
| RF021 | O sistema deve permitir anexar fotos da residência e do entorno.                                                                            | Média      | Planejado |
| RF022 | O sistema deve permitir registrar CPF quando disponível, sem torná-lo obrigatório.                                                          | Média      | Planejado |
| RF023 | O sistema deve permitir registrar nome social/apelido do responsável familiar.                                                              | Média      | Planejado |
| RF024 | O sistema deve permitir registrar tempo de residência no local.                                                                             | Média      | Planejado |
| RF025 | O sistema deve permitir registrar grau de parentesco entre os membros da família.                                                           | Média      | Planejado |
| RF026 | O sistema deve permitir registrar sinais de risco observados no local.                                                                      | Média      | Planejado |
| RF027 | O sistema deve permitir registrar a posse de animais domésticos (pets e aves).                                                              | Média      | Planejado |
| RF028 | O sistema deve permitir visualizar concentração de vulnerabilidade por região.                                                              | Média      | Planejado |
| RF029 | O sistema deve permitir visualizar quantidade de pessoas por território.                                                                    | Média      | Planejado |
| RF030 | O sistema deve permitir exportar dados em formato Excel.                                                                                    | Média      | Planejado |
| RF031 | O sistema deve alertar cadastros desatualizados.                                                                                            | Média      | Planejado |
| RF032 | O sistema deve permitir inativar registros mantendo histórico.                                                                              | Média      | Planejado |
| RF033 | O sistema deve permitir múltiplos perfis de acesso (agente e gestor).                                                                       | Média      | Planejado |
| RF034 | O sistema deve controlar permissões de visualização e edição.                                                                               | Média      | Planejado |



### 3.1.2. Regras de Negócio (sprint 1, refinar até sprint 5)

As Regras de Negócio (RN) estabelecem as diretrizes, restrições e condições lógicas que governam o funcionamento do sistema, garantindo que as operações estejam alinhadas às políticas da Defesa Civil. Elas definem critérios de validação, como a obrigatoriedade de vínculos residenciais e a priorização automática de atendimentos com base em vulnerabilidades específicas. Ao padronizar o comportamento do software diante das decisões operacionais, essas regras asseguram a integridade dos dados e a consistência técnica necessária para o gerenciamento de riscos e a proteção dos cidadãos.

| ID   | Descrição | RF associado |
|------|-----------|--------------|
| RN01 | Um cadastro somente pode ser iniciado se o cidadão possuir um endereço residencial; moradores de rua não podem ser registrados. | RF001        |
| RN02 | As coordenadas GPS somente são enviadas ao sistema quando o dispositivo do agente possuir conexão ativa com a internet.| RF002     |
| RN03 | Os dados devem ser armazenados localmente se o dispositivo do agente estiver offline e sincroniza automaticamente quando a conexão for restabelecida.| RF002        |
| RN04 | Cada membro cadastrado pode estar vinculado a somente uma residência ativa por vez. | RF009        |
| RN05 | O nome social/apelido deve ser coletado somente para o chefe de família.| RF023     |
| RN06 | Moradias com pelo menos um morador classificado como “acamado” ou “mobilidade reduzida” devem ser classificadas automaticamente com nível máximo de prioridade de evacuação. | RF008        |
| RN07 | O grau de risco do imóvel (classificação R1-R4) deve obrigatoriamente compor o cálculo automático de prioridade. | RF010        |
| RN08 | Um cadastro somente pode ser inativado, nunca deve ser excluído permanentemente. | RF032        |
| RN09 | O histórico de todos os moradores que passaram por um imóvel deve ser mantido mesmo após a inativação do registro. | RF020        |
| RN10 | A geração de relatórios e exportação de dados somente está disponível para usuários com perfil de gestor e analista. Agentes de campo não têm acesso a essa funcionalidade. | RF033        |
| RN11 | O cadastro só deve ser enviado se for anexada alguma foto da residência/do entorno. | RF021        |
| RN12 | O registro de uma gestante ou lactante só é considerado completo se o período gestacional ou de amamentação também for informado. | RF007        |
| RN13 | O grau de parentesco de cada membro somente deve ser expresso em relação ao chefe da família.  | RF025        |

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

<sup>1</sup> PORTER, Michael E. As Cinco Forças Competitivas que Moldam a Estratégia. *Harvard Business Review*, 1979. <br>

<sup>2</sup> BRASIL. Lei nº 12.608, de 10 de abril de 2012. Institui a Política Nacional de Proteção e Defesa Civil. <br>

<sup>3</sup> BRASIL. Lei nº 14.750, de 12 de dezembro de 2023. Aprimora instrumentos de prevenção de acidentes ou desastres. <br>

<sup>4</sup> CENTRO NACIONAL DE MONITORAMENTO E ALERTAS DE DESASTRES NATURAIS (Cemaden). Defesa Civil de Santo André realiza visita técnica ao Cemaden. São José dos Campos: Cemaden, 2024. Disponível em: https://www.gov.br/cemaden/pt-br/assuntos/noticias-cemaden/defesa-civil-de-santo-andre-realiza-visita-tecnica-ao-cemaden. Acesso em: 27 abr. 2026. <br>

<sup>5</sup> SANTO ANDRÉ. Portal da Defesa Civil. Disponível em: https://portais.santoandre.sp.gov.br/defesacivil/. <br>

<sup>6</sup> SANTO ANDRÉ. Defesa Civil de Santo André é a segunda melhor do Brasil em índice de capacidade. Nov. 2025. Disponível em: https://web.santoandre.sp.gov.br/portal/noticias/0/3/197. <br>

<sup>7</sup> OLIVEIRA JUNIOR, Nilson José de. Modelo das 5 forças de Porter adaptadas à gestão pública. *Studies in Social Sciences Review*, 2022. Disponível em: https://ojs.studiespublicacoes.com.br/ojs/index.php/sssr/article/view/299. Acesso em: 24 abr. 2026. DOI: https://doi.org/10.54018/
sssry3n1-007. <br>

<sup>8</sup>BRASIL. Lei nº 13.709, de 14 de agosto de 2018. Lei Geral de Proteção de Dados Pessoais (LGPD). Diário Oficial da União, Brasília, DF, 15 ago. 2018. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm. Acesso em: 29 abr. 2026. <br>

<sup>9</sup>BRASIL. Decreto nº 11.350, de 1º de janeiro de 2023. Aprova a Estratégia de Governo Digital 2023–2026. Diário Oficial da União, Brasília, DF, 1 jan. 2023. Disponível em: https://www.in.gov.br/en/web/dou/-/decreto-n-11.350-de-1-de-janeiro-de-2023-458603054. Acesso em: 29 abr. 2026. <br>

<sup>10</sup>CARVALHO, M. M.; RABECHINI JR., R. Fundamentos em Gestão de Projetos: Construindo Competências para Gerenciar Projetos. 4. ed. São Paulo: Atlas, 2015. <br>

<sup>11</sup>DUTRA, J. et al. Transformação digital no setor público: resistência do usuário ao sistema de contratações federais. Revista de Administração Pública (RAP), Rio de Janeiro, v. 57, n. 5, 2023. Disponível em: https://periodicos.fgv.br/rap/article/view/94578. Acesso em: 29 abr. 2026. <br>

<sup>12</sup>ORGANIZAÇÃO DAS NAÇÕES UNIDAS (ONU). Transformar nosso mundo: a Agenda 2030 para o Desenvolvimento Sustentável. Nova York: ONU, 2015. Disponível em: https://brasil.un.org/pt-br/91863-agenda-2030-para-o-desenvolvimento-sustent%C3%A1vel. Acesso em: 29 abr. 2026. <br>

<sup>13</sup>PROJECT MANAGEMENT INSTITUTE (PMI). Um Guia do Conhecimento em Gerenciamento de Projetos (Guia PMBOK®). 6. ed. Newtown Square, PA: PMI, 2017. <br>

<sup>14</sup>SILVA, J. R. da et al. Os impactos da adoção de soluções digitais na otimização da gestão pública no Brasil. COGNITIONIS Scientific Journal, v. 8, n. 1, 2025. Disponível em: https://revista.cognitioniss.org/index.php/cogn/article/view/640. Acesso em: 29 abr. 2026. <br>

<sup>15</sup>STANDISH GROUP. CHAOS Report. West Yarmouth, MA: Standish Group International, 1994–2013. Disponível em: https://www.standishgroup.com. Acesso em: 29 abr. 2026. [Síntese disponível em: https://caosdeuso.wordpress.com/2010/05/31/relatorio-do-caos/] <br>

<sup>16</sup>TEIXEIRA, E. et al. RAPHE: Um Framework para Gestão de Riscos em Projetos Acadêmicos. Revista Ibérica de Sistemas e Tecnologias de Informação (RISTI), n. E59, p. 51–66, set. 2023. Disponível em: https://scielo.pt/scielo.php?script=sci_arttext&pid=S1646-98952023000300051. Acesso em: 29 abr. 2026. <br>

# <a name="c9"></a>Anexos

*Inclua aqui quaisquer complementos para seu projeto, como diagramas, imagens, tabelas etc. Organize em sub-tópicos utilizando headings menores (use ## ou ### para isso)*
