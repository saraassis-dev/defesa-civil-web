<img src="../assets/logointeli.png">


# WAD - Web Application Document - Módulo 2 - Inteli


## Garotas do ENIAC

#### Integrantes

- <a href="https://www.linkedin.com/in/ana-c%C3%A9lia-amaral/">Ana Célia Augusta Santos do Amaral</a>
- <a href="https://www.linkedin.com/in/beatrizqueiroz2909/">Beatriz da Silva Queiroz</a>
- <a href="https://www.linkedin.com/in/isabellaaassis/">Isabella Cristhini Ferreira de Assis</a>
- <a href="https://www.linkedin.com/in/la%C3%ADs-victoria-9744a4238/">Laís Victoria Lopes de Araújo</a>
- <a href="https://www.linkedin.com/in/ligia-mendes-correa/">Ligia Mendes Correa</a>
- <a href="https://www.linkedin.com/in/mell-aguiar/">Mell Carneiro Aguiar</a>
- <a href="https://www.linkedin.com/in/saranunesdeassis/">Sara Nunes de Assis</a>
- <a href="https://www.linkedin.com/in/yasmin-pinho-1112413a9/">Yasmin Mineiro de Pinho</a>


## Sumário

<details>
<summary><a href="#c1">1. Introdução</a></summary>
</details>

<details>
<summary><a href="#c2">2. Visão Geral da Aplicação Web</a></summary>

&nbsp;&nbsp;<a href="#c2-1">2.1. Escopo do Projeto</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c2-1-1">2.1.1. Modelo de 5 Forças de Porter</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c2-1-2">2.1.2. Análise SWOT da Instituição Parceira</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c2-1-3">2.1.3. Solução</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c2-1-4">2.1.4. Value Proposition Canvas</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c2-1-5">2.1.5. Matriz de Riscos do Projeto</a><br>
&nbsp;&nbsp;<a href="#c2-2">2.2. Personas</a><br>
&nbsp;&nbsp;<a href="#c2-3">2.3. User Stories</a>

</details>

<details>
<summary><a href="#c3">3. Projeto da Aplicação Web</a></summary>

&nbsp;&nbsp;<a href="#c3-1">3.1. Requisitos do Sistema</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-1-1">3.1.1. Requisitos Funcionais</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-1-2">3.1.2. Regras de Negócio</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-1-3">3.1.3. Requisitos Não Funcionais</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-1-4">3.1.4. Matriz RF → RN → Endpoint</a><br>
&nbsp;&nbsp;<a href="#c3-2">3.2. Arquitetura</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-2-1">3.2.1. Diagrama de Arquitetura</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-2-2">3.2.2. Diagrama de Casos de Uso</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-2-3">3.2.3. Diagrama de Classes do Domínio</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-2-4">3.2.4. Diagrama de Sequência UML</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-2-5">3.2.5. Padrões de Projeto Aplicados</a><br>
&nbsp;&nbsp;<a href="#c3-3">3.3. Wireframes</a><br>
&nbsp;&nbsp;<a href="#c3-4">3.4. Guia de Estilos</a><br>
&nbsp;&nbsp;<a href="#c3-5">3.5. Protótipo de Alta Fidelidade</a><br>
&nbsp;&nbsp;<a href="#c3-6">3.6. Modelagem do Banco de Dados</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-6-1">3.6.1. Modelo Entidade-Relacionamento (ER)</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-6-2">3.6.2. Diagrama Entidade-Relacionamento (DER)</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-6-3">3.6.3. Modelo Relacional e Modelo Físico</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-6-4">3.6.4. Consultas SQL e Lógica Proposicional</a><br>
&nbsp;&nbsp;<a href="#c3-7">3.7. WebAPI e Endpoints</a><br>
&nbsp;&nbsp;<a href="#c3-8">3.8. Autenticação, Autorização e Resiliência</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-8-1">3.8.1. Autenticação</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-8-2">3.8.2. Controle de Sessão</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-8-3">3.8.3. Autorização</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c3-8-4">3.8.4. Estratégias de Resiliência</a><br>
&nbsp;&nbsp;<a href="#c3-9">3.9. Matriz de Rastreabilidade (RTM)</a>

</details>

<details>
<summary><a href="#c4">4. Desenvolvimento da Aplicação Web</a></summary>

&nbsp;&nbsp;<a href="#c4-1">4.1. Primeira versão da aplicação web</a><br>
&nbsp;&nbsp;<a href="#c4-2">4.2. Segunda versão da aplicação web</a><br>
&nbsp;&nbsp;<a href="#c4-3">4.3. Versão final da aplicação web</a>

</details>

<details>
<summary><a href="#c5">5. Testes</a></summary>

&nbsp;&nbsp;<a href="#c5-1">5.1. Relatório de testes de integração de endpoints automatizados</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c5-1-1">5.1.1. Estratégia de Testes</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c5-1-2">5.1.2. Testes Unitários de Service</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c5-1-3">5.1.3. Testes de Integração de Endpoints</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c5-1-4">5.1.4. Evidências de Execução</a><br>
&nbsp;&nbsp;<a href="#c5-2">5.2. Testes de usabilidade</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c5-2-1">5.2.1. Relatório da primeira rodada dos testes de guerrilha</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c5-2-2">5.2.2. Relatório da segunda rodada de testes de guerrilha</a><br>
&nbsp;&nbsp;&nbsp;&nbsp;<a href="#c5-2-3">5.2.3. Relatório de testes SUS (System Usability Scale)</a>

</details>

<details>
<summary><a href="#c6">6. Estudo de Mercado e Plano de Marketing</a></summary>

&nbsp;&nbsp;<a href="#c6-1">6.1. Resumo Executivo</a><br>
&nbsp;&nbsp;<a href="#c6-2">6.2. Análise de Mercado</a><br>
&nbsp;&nbsp;<a href="#c6-3">6.3. Público-Alvo</a><br>
&nbsp;&nbsp;<a href="#c6-4">6.4. Posicionamento</a><br>
&nbsp;&nbsp;<a href="#c6-5">6.5. Business Model Canvas</a><br>
&nbsp;&nbsp;<a href="#c6-6">6.6. Estratégia de Marketing</a>

</details>

<details>
<summary><a href="#c7">7. Conclusões e trabalhos futuros</a></summary>
</details>

<details>
<summary><a href="#c8">8. Referências</a></summary>
</details>

<details>
<summary><a href="#c9">Anexos</a></summary>
</details>

<br>


# <a name="c1"></a>1. Introdução

&emsp; A Defesa Civil de Santo André, vinculada à Secretaria de Meio Ambiente e Mudanças Climáticas, atua em todo o ciclo de gestão de desastres no município, da prevenção à recuperação. Apesar dessa atuação consolidada, as informações que sustentam o atendimento emergencial permanecem fragmentadas. Cadastros socioestruturais, controle de abrigos e dados de assistência humanitária ainda dependem de planilhas, formulários em papel e sistemas que não se comunicam entre si. Na prática, isso significa que cruzar a localização de uma família com seu perfil de vulnerabilidade, identificar se há idosos, gestantes, crianças ou pessoas com deficiência, é um processo lento e sujeito a falhas. A ausência de uma base de dados integrada dificulta a priorização durante evacuações e compromete a visão consolidada do cenário de crise, impactando diretamente o planejamento do Plano de Contingência municipal.

&emsp;A solução proposta é uma aplicação web georreferenciada voltada, em sua primeira entrega, ao mapeamento socioestrutural das populações em áreas de risco. O sistema permitirá o cadastro de famílias com captura de coordenadas GPS, registro fotográfico e identificação de perfis prioritários para evacuação, além de um painel de busca com filtros por setor de risco, bairro, faixa etária e condição de vulnerabilidade. O valor central do projeto está em transformar dados hoje dispersos em informações estruturadas e acessíveis, fortalecendo a capacidade de pronta-resposta da Defesa Civil de Santo André. A plataforma foi concebida de forma modular, de modo que funcionalidades futuras, como gestão de abrigos e logística de assistência, possam ser incorporadas a partir dessa base. Esta seção poderá ser atualizada ao longo do módulo conforme o escopo evolui.

# <a name="c2"></a>2. Visão Geral da Aplicação Web 

## <a name="c2-1"></a>2.1. Escopo do Projeto 

### <a name="c2-1-1"></a>2.1.1. Modelo de 5 Forças de Porter 

A aplicação do modelo das Cinco Forças de Porter, criado em 1979<sup>1</sup>, é uma ferramenta de análise estratégica originalmente empresarial, mas que pode ser adaptada a organizações públicas<sup>7</sup>. A Defesa Civil de Santo André é um órgão público sem fins lucrativos que coordena ações de proteção e defesa civil no município<sup>5</sup>. A análise a seguir adapta cada força ao contexto desse órgão.

<div align="center">
<sub>Figura 1 - 5 Forças de Porter - Defesa Civil</sub>
<img src="./assets/5forçasdeporter.png">
<sup>Fonte: Grupo 5, Faculdade Inteli 2026</sup>
</div>

A rivalidade entre similares possui intensidade moderada. A Defesa Civil não enfrenta concorrência direta, mas divide o cenário de emergências com órgãos como o Corpo de Bombeiros, o SAMU e a Guarda Civil Municipal<sup>5</sup>. Em Santo André, essa relação é predominantemente colaborativa, com operações conjuntas e compartilhamento de responsabilidades<sup>6</sup>. Ainda assim, todos disputam indiretamente atenção e orçamento governamental, reforçando a necessidade de integração eficiente entre instituições<sup>7</sup>.

O poder de negociação dos fornecedores é alto. O principal fornecedor é o governo: a Prefeitura define o orçamento, o Estado e a União controlam repasses frequentemente condicionados a decretos de emergência<sup>2</sup>. A Defesa Civil também depende de órgãos como o CEMADEN para dados meteorológicos<sup>4</sup>. Essa dependência reduz a autonomia para decisões estratégicas, tornando essencial otimizar os recursos disponíveis com ferramentas que aumentem eficiência<sup>7</sup>.

O poder de negociação dos clientes é baixo a moderado. Os cidadãos não escolhem outro prestador nem negociam preço, mas exercem influência por meio de cobrança pública em emergências, amplificada por redes sociais e imprensa, afetando decisões políticas sobre orçamento e prioridades<sup>7</sup>. Isso evidencia que transparência e eficiência operacional são fundamentais para a legitimidade do órgão<sup>6</sup>.

A ameaça de serviços substitutos é baixa. Aplicativos do INMET e CEMADEN oferecem alertas no celular<sup>4</sup>, seguros cobrem danos patrimoniais e engenheiros privados avaliam riscos estruturais. Contudo, nenhum substitui o conjunto: o app avisa que vai chover, mas quem aciona equipes, remove famílias e coordena abrigos é a Defesa Civil<sup>5</sup>. Essa baixa substituição reforça a necessidade de sistemas próprios para gestão de crises<sup>7</sup>.

A ameaça de novos entrantes é baixa a moderada. ONGs e empresas privadas podem oferecer serviços pontuais como apoio logístico, porém a Lei 12.608/2012<sup>2</sup> e a Lei 14.750/2023<sup>3</sup> estabelecem a proteção civil como dever constitucional dos municípios, limitando novos agentes com atuação completa. Isso mantém a Defesa Civil como ator central, mas exige modernização contínua<sup>6</sup>.

Deste modo, a Defesa Civil de Santo André ocupa posição institucional sólida<sup>6</sup>. O maior desafio é manter relevância e recursos nos períodos sem desastres, quando a atenção política tende a se desviar, reforçando a importância de ferramentas como o GeoRisco para demonstrar resultados contínuos<sup>7</sup>.


### <a name="c2-1-2"></a>2.1.2. Análise SWOT da Instituição Parceira 

&emsp; Realizou-se a análise SWOT do Departamento de Proteção e Defesa Civil de Santo André com o objetivo de mapear seu posicionamento institucional frente ao contexto de gestão de riscos e desastres urbanos no município.

<div align="center">

<sub>Figura 02 - Matriz SWOT</sub>

<img src="../assets/MatrizSwot.png" width="100%">
</img>
<sup>Fonte: Grupo 5, Faculdade Inteli 2026</sup>
</div>

**Forças**
- Segunda melhor Defesa Civil do Brasil no Indicador de Capacidade Municipal 2025 (19/20 pontos), evidenciando excelência técnica e de gestão reconhecida em âmbito nacional.
- 50 anos de atuação contínua, conferindo tradição institucional e acúmulo de conhecimento operacional consolidado.
- Uso de inteligência artificial na predição de alagamentos, posicionando o órgão na vanguarda tecnológica do setor público.

**Fraquezas**
- Dependência de orçamento municipal para manutenção e expansão das operações, limitando a autonomia estratégica do departamento.
- Capilaridade limitada dos NUPDECs (Núcleos Comunitários de Proteção e Defesa Civil) em relação à extensão territorial do município, reduzindo o alcance da atuação comunitária preventiva.
- Quadro de pessoal enxuto frente à proporção e complexidade do município, gerando sobrecarga operacional nas equipes.

**Oportunidades**
- Expansão das políticas federais de proteção e defesa civil, ampliando possibilidades de repasse de recursos e cooperação institucional.
- Crescente disponibilidade de tecnologias de monitoramento climático de baixo custo, viabilizando atualizações contínuas da infraestrutura.
- Implementação de soluções tecnológicas para monitoramento e comunicação com cidadãos, fortalecendo a resiliência comunitária.

**Ameaças**
- Intensificação de eventos climáticos extremos decorrentes das mudanças climáticas, elevando a frequência e o impacto dos desastres no município.
- Ocupação irregular persistente em áreas de risco, ampliando o contingente vulnerável e a complexidade das operações de resposta.
- Baixa adesão da população ao cadastramento voluntário em áreas de risco por desconfiança de consequências negativas.

&emsp; Conclui-se que a instituição apresenta posicionamento sólido e diferenciado em âmbito nacional, com capacidade técnica reconhecida. Os principais desafios concentram-se na tecnlogias de monitoramento de eventos climáticos e na coleta e gestão dos dados dos cidadãos.

### <a name="c2-1-3"></a>2.1.3. Solução 

&emsp;A presente seção detalha a resposta tecnológica desenvolvida para mitigar as lacunas operacionais da Defesa Civil de Santo André. O projeto GeoRisco fundamenta-se na integração de dados e na agilidade de resposta, transformando processos manuais e fragmentados em um ecossistema digital georreferenciado voltado à preservação de vidas e à eficiência logística em cenários de crise.

#### a) Problema a ser resolvido
&emsp;Identificou-se que o cadastro de populações em áreas de risco de Santo André é realizado de forma manual e fragmentada, por meio de fichas físicas e sistemas não integrados. Essa desconexão impede o cruzamento ágil entre geolocalização e perfis de vulnerabilidade, comprometendo a priorização de atendimentos e evacuações em emergências.

#### b) Dados disponíveis
&emsp;Foram disponibilizados pela Defesa Civil de Santo André a Ficha de Atualização SDUH, ficha de resgate de animais e o Formulário Nacional SUAS para emergências. Esses documentos contêm informações sobre composição familiar, faixas etárias, condições de saúde, animais de estimação da família, deficiências e características estruturais do imóvel, constituindo a base para os critérios de classificação de prioridade.

#### c) Solução proposta
&emsp;Propõe-se o desenvolvimento de uma aplicação web com cadastro georreferenciado de famílias em áreas de risco e classificação automática de perfis de vulnerabilidade. A partir dos dados coletados, o sistema sinaliza prioridades de evacuação e disponibiliza painel de busca com filtros por setor de risco, bairro, faixa etária e deficiência.

#### d) Forma de utilização da solução
&emsp;A aplicação será utilizada por agentes de campo em dispositivos móveis para cadastros com captura de coordenadas GPS e registro fotográfico. Gestores da Defesa Civil acessarão, via desktop, o painel de filtros para identificação em tempo real dos indivíduos prioritários, sem dependência de fichas físicas.

#### e) Benefícios esperados
&emsp;Espera-se a eliminação de retrabalho gerado por registros físicos e a padronização da triagem em campo. A classificação automática de vulnerabilidades viabiliza a identificação ágil de grupos prioritários: idosos, crianças, gestantes e PCDs, reduzindo o tempo de resposta em emergências e fornecendo base estruturada para o Plano de Contingência municipal.

#### f) Critério de sucesso e como será avaliado
&emsp;O sucesso será mensurado pela capacidade do sistema de registrar cadastros georreferenciados completos e gerar classificações de prioridade consistentes. A avaliação irá se realizar por meio de simulações operacionais, verificando se os filtros do painel retornam corretamente os perfis de vulnerabilidade cadastrados, sem uso de registros físicos.

### <a name="c2-1-4"></a>2.1.4. Value Proposition Canvas: 

&emsp;A estruturação da proposta de valor do GeoRisco Santo André foi realizada por meio do Value Proposition Canvas. O método organiza, em dois blocos complementares, o perfil do cliente e a proposta de valor da solução, permitindo identificar com precisão o alinhamento denominado Fit entre as necessidades reais do público-alvo e os elementos entregues pelo produto ou serviço. A ferramenta é considerada eficaz porque força uma conexão explícita entre problema e solução, evitando que o desenvolvimento de produto parta de premissas desconectadas da realidade do usuário. 



<div align="center">
<sub>Figura 03 - Canvas de Proposta de Valor - Defesa Civil Santo André</sub>
<img src="./assets/canvasdevalor.png"> 
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>


## <a name="c2-1-4-1"></a>2.1.4.1 Perfil do Cliente: Defesa Civil Santo André

## <a name="2-1-4-1-1"></a>2.1.4.1.1 Tarefas (Customer jobs):

- Responder a emergências climáticas e geológicas de forma ágil e coordenada.

- Cadastrar e monitorar famílias e imóveis localizados em áreas de risco.

- Planejar ações preventivas municipais e traçar planos de contingência.

- Comunicar e acionar secretarias durante as crises.

## <a name="c2-1-4-1-2"></a>2.1.4.1.2 Dores (Pains):

- Lidar com informações descentralizadas, muitas vezes registradas em papel ou em sistemas não integrados, o que gera a impossibilidade de cruzar dados cruciais.

- Ausência de uma visão em tempo real durante as emergências, resultando em resposta lenta diante das crises.

- Falta de integração e comunicação efetiva entre as diferentes secretarias municipais.

## <a name="c2-1-4-1-3"></a>2.1.4.1.3  Ganhos Esperados (Gains):

- Garantir a integração real e efetiva entre todas as secretarias envolvidas na resposta à emergência.

- Ter capacidade para tomada de decisão mais rápida e precisa baseada em dados.

- Alcançar um planejamento preventivo eficaz que gere verdadeira resiliência urbana.

- Conseguir priorizar grupos vulneráveis (idosos, crianças, PCDs) durante as ações de evacuação.

## <a name="c2-1-4-2"></a>2.1.4.2 Proposta de Valor

### <a name="c2-1-4-2-1"></a>2.1.4.2.1 Produtos e serviços

- Aplicação web GeoRisco Santo André — plataforma central de gestão.
- Módulo de cadastro georreferenciado de famílias e imóveis.
- Painel de visualização de dados em tempo real.
- Coleta de dados via celular/tablet em campo.
- Relatórios e filtros para tomada de decisão.

### <a name="c2-1-4-2-2"></a>2.1.4.2.2 Aliviadores de dores

- Centraliza todas as informações em um único sistema integrado.
- Integra os dados antes separados em papel e sistemas isolados.
- Cruza dados da localização + vulnerabilidade social para priorização.
- Automatiza processos manuais, reduzindo erros e retrabalho.
- Visão real do monitoramento em tempo real de todas as ocorrências.
- Comunica e melhora o fluxo entre Saúde, Habitação e Assistência Social.

### <a name="c2-1-4-2-3"></a>2.1.4.2.3 Criadores de ganho

- Identificação imediata de grupos vulneráveis (idosos, crianças, PCDs).
- Priorização inteligente em evacuações e acolhimentos.
- Monitoramento de abrigos em tempo real (capacidade, fluxo)
- Relatórios estratégicos para Plano de Contingência.
- Fortalecimento da gestão pública e da resiliência urbana.
- Aumento da segurança da população em situações de emergência.
 
### <a name="c2-1-4-3"></a>2.1.4.3 Fit alinhamento dor/ganho <-> solução 

| Necessidade do cliente | Elemento do GeoRisco que responde | 
|----------|----------|
| Informações em papel e sistemas isolados impedem cruzamento de dados | Plataforma que integra os dados | 
| Ausência de visão em tempo real gera resposta lenta durante emergências | Painel de monitoramento em tempo real + coleta de campo via celular alimentam o sistema sem atraso |
| Falta de integração entre secretarias dificulta coordenação | Módulo integra Saúde, Habitação e Assistência Social em uma visão única, com dados compartilhados em tempo real |
| Desejo de priorizar grupos vulneráveis (idosos, crianças, PCDs) | Cruzamento de georreferenciamento + perfil socioeconômico identifica e prioriza automaticamente os grupos mais vulneráveis |
| Necessidade de tomada de decisão rápida e baseada em dados | Relatórios estratégicos e filtros customizáveis entregam informação acionável para gestores em tempo real |
| Planejamento preventivo e construção de resiliência urbana | Histórico de ocorrências + relatórios para Plano de Contingência fundamentam decisões preventivas de longo prazo |

### <a name="c2-1-5"></a>2.1.5. Matriz de Riscos do Projeto

A matriz de riscos é uma ferramenta visual e analítica essencial para a gestão de projetos, idealizada para identificar e avaliar tanto potenciais adversidades quanto oportunidades que podem impactar nossos objetivos. Nesse sentido, ela funciona a partir do cruzamento de dois eixos principais: a probabilidade de ocorrência de um evento e o impacto gerado por ele (Risco = Impacto x Probabilidade). Essa representação gráfica quantifica e classifica cada cenário em diferentes níveis de criticidade, tornando-os transparentes e tangíveis. Dessa forma, é possível priorizar esforços de maneira inteligente e elaborar um plano de ação estratégico para mitigar ameaças ou potencializar benefícios. A seguir, apresentamos a matriz de riscos aplicada ao nosso projeto, ilustrando as situações mapeadas pela equipe e suas respectivas ações de controle:

<div align="center">
<sub>Figura 04 - Matriz de Riscos - Defesa cívil</sub>
<img src="./assets/matriz.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

&emsp;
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

### <a name="c2-1-5-2"></a>2.1.5.2 Oportunidades 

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

## <a name="c2-2"></a>2.2. Personas 

&ensp;A definição de proto-persona descreve uma representação inicial de um usuário, construída a partir de suposições, conhecimentos prévios e alinhamento da equipe, sem necessariamente se basear em pesquisas aprofundadas. Trata-se de uma ferramenta utilizada no design de experiência do usuário para orientar decisões de forma mais rápida em contextos iniciais, tornando explícitas as hipóteses sobre comportamento, necessidades e objetivos dos usuários. As proto-personas sintetizam percepções existentes dentro da equipe, permitindo que todos compartilhem uma visão comum sobre o público-alvo. Dessa forma, contribuem para dar ao desenvolvimento de soluções, reduzindo desalinhamentos internos, embora ainda precisem ser validadas por pesquisas futuras para garantir maior precisão.

<div align="center">
<sub>Figura 05 - proto-persona Jorge Faria - Defesa Civil</sub>
<img src="./assets/PersonaJorgeF.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

<div align="center">
<sub>Figura 06 - Proto-persona Nayara Macedo - Defesa Civil</sub>
<img src="./assets/PersonaNayaraM.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

&ensp;As personas desenvolvidas foram fundamentais para orientar o projeto, pois ajudaram a transformar problemas abstratos em necessidades concretas, permitindo uma compreensão mais profunda do contexto real de uso da solução. Além disso, contribuíram para alinhar as soluções propostas às demandas reais dos usuários, garantindo maior coerência entre o problema e a proposta desenvolvida. Dessa forma, as personas auxiliaram na construção de uma aplicação mais funcional, integrada e centrada no usuário, aumentando a qualidade e a relevância do projeto como um todo.

## <a name="c2-3"></a>2.3. User Stories 

Uma história de usuário (ou User Stories) é curta , específica e orientada a objetivos . É uma declaração de uma frase que geralmente tem uma estrutura. As histórias de usuário são ferramentas de design colaborativo . Espera-se que todos os envolvidos no projeto participem da definição e classificação das histórias de usuário. Assim, elas direcionam o projeto para a perspectiva daqueles que o utilizarão.

&nbsp;  

| Campo | Descrição |
|---|---|
| **Identificação** | **US01** |
| **Persona** | Jorge Faria |
| **User Story** | Como agente de campo da Defesa Civil, quero cadastrar famílias em áreas de risco com geolocalização automática, para facilitar a identificação e localização rápida em situações de emergência. |
| **Critério de aceite 1** | CR1: O sistema deve capturar automaticamente latitude e longitude no momento do cadastro da residência. |
| **Critério de aceite 2** | CR2: O cadastro só poderá ser salvo após o preenchimento dos campos obrigatórios: nome do responsável, composição familiar, coordenadas GPS e setor de risco). |
| **Critério de aceite 3** | CR3: O sistema deve salvar o cadastro localmente quando offline e sincronizá-lo automaticamente ao restabelecer a conexão. |
| **Critérios INVEST** | **Independente:** O formulário primário é estruturado sem dependência de módulos de visualização ou dashboards.<br><br>**Negociável:** Os dados coletados do responsável familiar podem ser ajustados conforme diretrizes da Defesa Civil.<br><br>**Valiosa:** A captura georreferenciada mitiga falhas operacionais e agiliza a identificação territorial em emergências.<br><br>**Estimável:** O esforço técnico compreende a integração da API de GPS do dispositivo e a construção de um formulário com armazenamento local.<br><br>**Pequena:** O escopo foca exclusivamente na inserção do imóvel e do responsável e sua família na base de dados.<br><br>**Testável:** A validação é realizada mediante a confirmação do salvamento de coordenadas precisas com e sem conectividade de rede. |

&nbsp;  
&nbsp;  
&nbsp;  

| Campo | Descrição |
|---|---|
| **Identificação** | **US02** |
| **Persona** | Jorge Faria |
| **User Story** | Como agente de campo da Defesa Civil, quero registrar a presença de idosos, crianças, gestantes e lactantes no núcleo familiar, para mapear perfis demográficos vulneráveis que exigem atenção específica em emergências. |
| **Critério de aceite 1** | CR1: O sistema deve possuir campos quantitativos e qualitativos para registrar moradores por faixa etária (ênfase em crianças de 0 a 12 anos e idosos acima de 60 anos). |
| **Critério de aceite 2** | CR2: O registro de gestante ou lactante só poderá ser salvo se o período gestacional ou de amamentação for informado. |
| **Critério de aceite 3** | CR3: As informações de perfil demográfico devem ficar visíveis na aba de composição familiar durante a consulta do cadastro. |
| **Critério INVEST** | **Independente:** O módulo demográfico é implementado de forma autônoma, sem dependência de módulos paralelos, como o mapeamento de restrições físicas.<br><br>**Negociável:** As faixas etárias de corte e as opções de composição familiar podem ser revisadas conforme normas da instituição.<br><br>**Valiosa:** A identificação estruturada de vulnerabilidades possibilita o planejamento logístico prévio para abrigamento e evacuação.<br><br>**Estimável:** O esforço técnico restringe-se à adição de campos quantitativos e condicionais lógicas simples de validação.<br><br>**Pequena:** O escopo é estritamente focado na coleta demográfica e vinculação da condição gestacional.<br><br>**Testável:** A verificação é atestada pelo bloqueio bem-sucedido de salvamento quando dados obrigatórios de gestantes são omitidos. |

&nbsp;  
&nbsp;  
&nbsp;  

| Campo | Descrição |
|---|---|
| **Identificação** | **US03** |
| **Persona** | Jorge Faria |
| **User Story** | Como agente de campo da Defesa Civil, quero registrar detalhadamente as condições de saúde, deficiências (PCD) e restrições de mobilidade dos moradores, para garantir o cálculo automático de prioridade máxima de resgate. |
| **Critério de aceite 1** | CR1: O sistema deve permitir especificar o tipo de deficiência do morador (motora, visual, auditiva ou intelectual) e eventuais doenças crônicas. |
| **Critério de aceite 2** | CR2: O sistema deve fornecer opções claras e exclusivas para identificar moradores como "acamados" ou com "mobilidade reduzida". |
| **Critério de aceite 3** | CR3: Ao salvar o cadastro com um morador acamado ou com mobilidade reduzida, o sistema deve classificar automaticamente a residência com nível máximo de prioridade de evacuação. |
| **Critério INVEST** | **Independente:** O cálculo de prioridade e saúde é executado separadamente da coleta de dados demográficos básicos.<br><br>**Negociável:** As categorias de deficiências e patologias acompanhadas podem ser expandidas conforme o aprimoramento dos protocolos emergenciais.<br><br>**Valiosa:** A automação da classificação de risco elimina inconsistências de julgamento humano e acelera a triagem em desastres.<br><br>**Estimável:** A implementação abrange opções de interface simples acopladas a uma regra de negócio condicional de atualização no back-end.<br><br>**Pequena:** O desenvolvimento delimita-se à captura das restrições físicas e atualização imediata do status de prioridade.<br><br>**Testável:** A validação é comprovada pela alteração automática da "flag" de prioridade máxima no banco de dados ao salvar um paciente acamado. |

&nbsp;  
&nbsp;  
&nbsp;  

| Campo | Descrição |
|---|---|
| **Identificação** | **US04** |
| **Persona** | Nayara Macedo |
| **User Story** | Como gestora da Defesa Civil, quero visualizar os dados consolidados de todas as famílias cadastradas em uma única interface, para agilizar o cruzamento de informações e a tomada de decisão durante uma emergência. |
| **Critério de aceite 1** | CR1: O sistema deve exibir uma listagem unificada de todos os registros realizados pelos agentes em campo. |
| **Critério de aceite 2** | CR2: O sistema deve refletir os novos cadastros ou alterações sincronizadas pelos agentes sem a necessidade de intervenção manual da gestora. |
| **Critério de aceite 3** | CR3: O sistema deve permitir que a gestora aplique filtros nos dados consolidados (ex: por setor de risco ou nível de prioridade). |
| **Critério INVEST** | **Independente:** A listagem tabular é gerada sem a obrigatoriedade de conclusão do módulo de mapas espaciais ou relatórios.<br><br>**Negociável:** As colunas exibidas e a ordenação primária dos dados podem ser refinadas mediante o feedback operacional da gestão.<br><br>**Valiosa:** A centralização unificada de dados mitiga a fragmentação de processos e fornece inteligência situacional imediata para operações.<br><br>**Estimável:** O trabalho é mensurável, consistindo na renderização de uma interface conectada ao banco de dados centralizado.<br><br>**Pequena:** O foco da história reside apenas na apresentação tabular de informações já processadas e consolidadas.<br><br>**Testável:** A homologação é concluída ao certificar que um registro recém-criado em um tablet de campo é exibido corretamente na tela da gestão. |

&nbsp;  
&nbsp;  
&nbsp;  

| Campo | Descrição |
|---|---|
| **Identificação** | **US05** |
| **Persona** | Nayara Macedo |
| **User Story** | Como gestora da Defesa Civil, quero visualizar famílias cadastradas por setor de risco e bairro, para organizar ações preventivas e tomadas de decisão estratégicas. |
| **Critério de aceite 1** | CR1: O sistema deve permitir filtro por bairro e setor de risco. |
| **Critério de aceite 2** | CR2: O sistema deve exibir os resultados filtrados em visualização georreferenciada no mapa, agrupando residências e indicando áreas de vulnerabilidade. |
| **Critério de aceite 3** | CR3: A lista filtrada deve apresentar os responsáveis familiares cadastrados ( nome, bairro, quantidade de membros vulneráveis e nível de prioridade de evacuação). |
| **Critérios INVEST** | **Independente:** O consumo de dados geográficos para visualização no mapa não depende da exportação de relatórios em CSV.<br><br>**Negociável:** A escolha da API de mapas e as cores que representam as severidades de risco podem ser decididas em reuniões de design.<br><br>**Valiosa:** O mapeamento espacial traduz tabelas em inteligência territorial, essencial para a alocação de veículos de resgate e recursos físicos.<br><br>**Estimável:** A complexidade é previsível, exigindo consultas baseadas em filtros e integração com bibliotecas de renderização de mapas.<br><br>**Pequena:** O esforço é limitado à plotagem de coordenadas coletadas sobre uma interface gráfica existente.<br><br>**Testável:** É possível validar tecnicamente se os pinos plotados no mapa refletem exatamente as coordenadas lat/long vinculadas ao filtro selecionado. |

&nbsp;  
&nbsp;  
&nbsp;  

| Campo | Descrição |
|---|---|
| **Identificação** | **US06** |
| **Persona** | Nayara Macedo |
| **User Story** | Como gestora da Defesa Civil, quero filtrar moradores por perfil de vulnerabilidade, para priorizar atendimentos em situações críticas. |
| **Critério de aceite 1** | CR1: O sistema deve permitir filtro por idosos e crianças. |
| **Critério de aceite 2** | CR2: O sistema deve permitir filtro por pessoas com deficiência e gestantes. |
| **Critério de aceite 3** | CR3: Os resultados devem exibir nome, setor, tipo de vulnerabilidade, localização e nível de prioridade de evacuação calculado automaticamente, ordenados do maior para o menor risco. |
| **Critérios INVEST** | **Independente:** A filtragem de vulnerabilidades baseando-se apenas nos dados de entrada consolidados, sem depender das funções de geolocalização gráfica.<br><br>**Negociável:** O cruzamento de variáveis (ex: idosos vs. deficiências) e a ordenação dos resultados exibidos podem ser customizados ao longo das próximas iterações do sistema.<br><br>**Valiosa:** A segmentação focada de indivíduos vulneráveis maximiza a eficiência operacional das equipes zonas de desastre.<br><br>**Estimável:** A carga de trabalho técnica é clara, abrangendo o desenvolvimento de endpoints de busca estruturada e ordenação lógica no banco de dados já existente.<br><br>**Pequena:** A funcionalidade foca estritamente na exibição de dados filtrados e ordenados pelo critério de criticidade de evacuação.<br><br>**Testável:** É possível validar se o retorno da listagem apresenta apenas as famílias que contêm exatamente o perfil demográfico ou de saúde exigido nos critérios de pesquisa. |

&nbsp;  
&nbsp;  
&nbsp;  

| Campo | Descrição |
|---|---|
| **Identificação** | **US07** |
| **Persona** | Jorge Faria |
| **User Story** | Como agente de campo da Defesa Civil, quero anexar fotos da residência e do entorno, para melhorar a análise de risco e facilitar futuras consultas. |
| **Critério de aceite 1** | CR1: O sistema deve permitir upload de ao menos uma foto da fachada nos formatos JPG ou PNG. |
| **Critério de aceite 2** | CR2: O sistema deve permitir registrar junto às fotos os sinais de risco observados no local. |
| **Critério de aceite 3** | CR3: As imagens devem ficar vinculadas ao cadastro da família. |
| **Critérios INVEST** | **Independente:** O envio e processamento de arquivos de mídia ocorrem de forma independente do formulário textual, não interferindo na lógica de geolocalização ou nas regras de prioridade.<br><br>**Negociável:** A limitação do tamanho do arquivo, as extensões aceitas e a quantidade máxima de fotos armazenadas por residência podem ser redefinidas pela infraestrutura técnica.<br><br>**Valiosa:** O registro fotográfico agrega evidências visuais do nível de degradação da moradia e do entorno, facilitando a análise de risco remota.<br><br>**Estimável:** Consiste na integração com o sistema de arquivos do dispositivo móvel e no roteamento seguro para o servidor de armazenamento.<br><br>**Pequena:** A implementação restringe-se exclusivamente à ação de upload de arquivos, validação de formato e vínculo do ID da imagem ao respectivo núcleo familiar.<br><br>**Testável:** É possível constatar de maneira prática se um arquivo nos formatos JPG ou PNG é carregado adequadamente e fica associado ao cadastro correto para consultas posteriores. |

&nbsp;  
&nbsp;  
&nbsp;  

| Campo | Descrição |
|---|---|
| **Identificação** | **US08** |
| **Persona** | Jorge Faria |
| **User Story** | Como agente de campo da Defesa Civil, quero consultar rapidamente o histórico de uma família já cadastrada, para evitar retrabalho e melhorar a precisão das informações. |
| **Critério de aceite 1** | CR1: O sistema deve permitir busca por nome do chefe de família. |
| **Critério de aceite 2** | CR2: O sistema deve permitir busca por bairro, setor de risco e nível de prioridade. |
| **Critério de aceite 3** | CR3: O histórico deve exibir informações previamente registradas e o log de alterações com data, campo alterado e responsável pela edição. |
| **Critérios INVEST** | **Independente:** A funcionalidade de consulta e histórico pode ser implementada de forma independente, sem depender de exportações, dashboards ou módulo de mapa.<br><br>**Negociável:** Os campos exibidos no histórico e os critérios de busca disponíveis podem ser ajustados conforme a necessidade dos agentes de campo.<br><br>**Valiosa:** A disponibilidade do histórico de alterações evita retrabalho, reduz inconsistências nos dados e assegura rastreabilidade das informações registradas ao longo do tempo.<br><br>**Estimável:** Envolve funcionalidades de busca sobre registros existentes e exibição de log de alterações, ambos com escopo técnico definido.<br><br>**Pequena:** O escopo está limitado à consulta por nome, bairro, setor de risco e nível de prioridade, bem como à visualização do histórico de modificações do cadastro.<br><br>**Testável:** É possível verificar se a busca retorna os registros corretos e se o log exibe com precisão a data, o campo alterado e o responsável por cada modificação.|

&nbsp;  
&nbsp;  
&nbsp;  

| Campo | Descrição |
|---|---|
| **Identificação** | **US09** |
| **Persona** | Jorge Faria |
| **User Story** | Como agente de campo da Defesa Civil, quero registrar informações de animais domésticos e aves, para organizar o resgate e acolhimento em situações de evacuação. |
| **Critério de aceite 1** | CR1: O sistema deve permitir informar quantidade e especificação de espécie para logística de resgate. |
| **Critério de aceite 2** | CR2: Deve ser possível registrar observações sobre saúde ou necessidades específicas. |
| **Critério de aceite 3** | CR3: Essas informações devem ficar vinculadas ao cadastro familiar. |
| **Critérios INVEST** | **Independente:** O módulo de registro de animais pode ser desenvolvido e entregue de forma isolada, sem dependência de funcionalidades de mapa, relatórios ou controle de perfis de acesso.<br><br>**Negociável:** As espécies listadas para cadastro e os campos de observação podem ser ampliados ou ajustados conforme as diretrizes logísticas da Defesa Civil.<br><br>**Valiosa:** O registro estruturado de animais domésticos e aves viabiliza o planejamento logístico de resgates, evitando que moradores se recusem a evacuar por receio de deixar seus animais para trás.<br><br>**Estimável:** Envolve a adição de campos específicos no formulário de cadastro já existente, sem a necessidade de novos módulos estruturais.<br><br>**Pequena:** O escopo está restrito ao registro de espécie, quantidade e observações sobre os animais, vinculados ao cadastro familiar.<br><br>**Testável:** É possível verificar se as informações de espécie e quantidade são registradas corretamente e se ficam devidamente vinculadas ao cadastro da família correspondente.|

&nbsp;  
&nbsp;  
&nbsp;  

| Campo | Descrição |
|---|---|
| **Identificação** | **US10** |
| **Persona** | Nayara Macedo |
| **User Story** | Como gestora da Defesa Civil, quero gerar relatórios consolidados das famílias cadastradas, para apoiar decisões estratégicas e prestação de contas. |
| **Critério de aceite 1** | CR1: O sistema deve permitir a aplicação de filtros (como bairro, setor de risco e nível de prioridade) antes da geração do arquivo, exportando apenas o escopo de dados selecionado. |
| **Critério de aceite 2** | CR2: O sistema deve permitir exportação em CSV. |
| **Critério de aceite 3** | CR3: Os relatórios devem refletir o estado dos dados no momento da exportação, com data e hora de geração visíveis. |
| **Critérios INVEST** | **Independente:** A funcionalidade de exportação de relatórios pode ser desenvolvida sem dependência de novas funcionalidades de cadastro ou visualização em mapa, utilizando os dados já persistidos no sistema.<br><br>**Negociável:** Os formatos de exportação disponíveis, os filtros aplicáveis aos relatórios e os campos exibidos podem ser ajustados conforme as necessidades de prestação de contas da instituição.<br><br>**Valiosa:** A geração de relatórios consolidados subsidia decisões estratégicas da gestão e atende a requisitos de transparência e prestação de contas junto a órgãos superiores.<br><br>**Estimável:** O esforço de implementação é mensurável, pois envolve funcionalidades de exportação de dados em formatos padronizados (CSV) a partir de registros já estruturados no banco de dados.<br><br>**Pequena:** O escopo está limitado à exportação dos dados consolidados nos formatos definidos, com registro de data e hora de geração.<br><br>**Testável:** É possível verificar se os arquivos exportados refletem corretamente o estado dos dados no momento da geração e se a data e hora de exportação são exibidas com precisão.|

&nbsp;  
&nbsp;  
&nbsp;  

# <a name="c3"></a>3. Projeto da Aplicação Web 

## <a name="c3-1"></a> 3.1. Requisitos do Sistema 

&ensp;Esse projeto é uma aplicação web da Defesa Civil de Santo André para centralizar informações sobre populações em áreas de risco. O sistema opera em dois contextos: o campo, onde agentes cadastram famílias em regiões vulneráveis via dispositivos móveis, e o centro de operações, onde analistas e gestores consultam e exportam dados para apoiar decisões em emergências.
O sistema possui dois perfis de acesso. O cadastrador registra novas famílias, captura coordenadas GPS, anexa fotos e identifica vulnerabilidades, sem acesso a registros de outros agentes. O administrador tem controle total, podendo registrar, consultar, exportar e corrigir qualquer informação do sistema.
Os fluxos centrais envolvem o cadastro georreferenciado com identificação de perfis prioritários de evacuação, consulta e filtragem por setor de risco e vulnerabilidade, visualização espacial em mapa e exportação de dados para planejamento de contingência. O sistema deve funcionar offline, armazenando dados localmente e sincronizando quando a conexão for restabelecida.
As restrições do projeto incluem ausência de autenticação nesta versão, proibição de integração com APIs externas, obrigatoriedade de anonimização de dados pessoais conforme a LGPD e necessidade de funcionamento em dispositivos móveis com conectividade instável.

### <a name="c3-1-1"></a>3.1.1. Requisitos Funcionais 

&ensp;Os Requisitos Funcionais (RF) definem as funcionalidades que o sistema deve executar, descrevendo de forma objetiva as ações disponíveis aos usuários. Nesse projeto, incluem o cadastro georreferenciado de famílias, o registro de vulnerabilidades e as funcionalidades de consulta, filtragem e visualização de dados. Esses requisitos orientam o desenvolvimento, garantindo que o sistema atenda às necessidades da Defesa Civil de forma clara, verificável e testável.

| ID    | Descrição                                                                                                                                   | Prioridade | Status    |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- |
| RF001 | O sistema deve permitir o cadastro de famílias em áreas de risco . | Alta       | Implementado |
| RF002 | O sistema deve permitir salvar cadastros offline e sincronizar automaticamente quando houver conexão.                                       | Alta       | Implementado |
| RF003 | O sistema deve permitir o registro completo do núcleo familiar, incluindo dados do responsável e composição familiar.                       | Alta       | Implementado |
| RF004 | O sistema deve permitir identificar moradores com mobilidade reduzida ou acamados e classificá-los como prioridade máxima.                  | Alta       | Implementado |
| RF005 | O sistema deve calcular automaticamente a prioridade de evacuação com base em fatores de vulnerabilidade.                 | Alta       | Implementado|
| RF006 | O sistema deve permitir registrar CPF quando disponível, sem torná-lo obrigatório.                                                          | Alta       | Implementado |
| RF007 | O sistema deve gerenciar permissões de acesso e edição com base nos perfis de agente e gestor.                                    | Alta       | Implementado |
| RF008 | O sistema deve permitir identificar e registrar gestantes e lactantes, incluindo período.                                                   | Média      | Implementado |
| RF009 | O sistema deve permitir a consulta de registros cadastrados.                                                                                | Média    | Implementado |
| RF010 | O sistema deve permitir a busca e filtragem de registros por nome, setor de risco, vulnerabilidades e nível de prioridade.                  | Média     | Implementado |
| RF011 | O sistema deve permitir identificar a quantidade de pessoas e o perfil prioritário em cada território monitorado.                           | Média      | Implementado |
| RF012 | O sistema deve permitir anexar fotos da residência e do entorno.                                                                            | Média      | Implementado |
| RF013 | O sistema deve permitir registrar nome social e apelido de todos os membros da moradia.                                                              | Média      | Implementado |
| RF014 | O sistema deve permitir registrar tempo de residência no local.                                                                             | Média      | Implementado |
| RF015 | O sistema deve permitir registrar sinais de risco observados no local.                                                                      | Média      | Implementado |
| RF016 | O sistema deve permitir a edição de registros, mantendo o histórico de alterações para fins de auditoria                                    | Baixa      | Implementado |
| RF017 | O sistema deve permitir registrar a posse de animais domésticos.                                                              | Baixa      | Implementado |
| RF018 | O sistema deve permitir exportar dados em formato CSV.                                                                                    | Baixa      | Implementado |
| RF019 | O sistema deve permitir inativar registros mantendo histórico.                                                                              | Baixa     | Implementado |


### <a name="c3-1-2"></a>3.1.2. Regras de Negócio 

&ensp;As Regras de Negócio (RN) estabelecem as diretrizes, restrições e condições lógicas que governam o funcionamento do sistema, garantindo que as operações estejam alinhadas às políticas da Defesa Civil. Elas definem critérios de validação, como a obrigatoriedade de vínculos residenciais e a priorização automática de atendimentos com base em vulnerabilidades específicas. Ao padronizar o comportamento do software diante das decisões operacionais, essas regras asseguram a integridade dos dados e a consistência técnica necessária para o gerenciamento de riscos e a proteção dos cidadãos.

| ID   | Descrição | RF associado |
|------|-----------|--------------|
| RN01 | Um cadastro somente pode ser iniciado se o cidadão possuir uma moradia; moradores de rua não podem ser registrados. | RF001        |
| RN02 | As coordenadas GPS somente são enviadas ao sistema quando o dispositivo do agente possuir conexão ativa com a internet.| RF002     |
| RN03 | Os dados devem ser armazenados localmente se o dispositivo do agente estiver offline e sincroniza automaticamente quando a conexão for restabelecida.| RF002        |
| RN04 | Cada membro cadastrado pode estar vinculado a somente uma residência ativa por vez. | RF003 |
| RN05 | O nome social e apelido deve ser coletado para todos os membros da moradia.| RF013   |
| RN06 | Moradias com pelo menos um morador classificado como “acamado” ou “mobilidade reduzida” devem ser classificadas automaticamente com nível máximo de prioridade de evacuação. | RF004       |
| RN07 | Um cadastro somente pode ser inativado, nunca deve ser excluído permanentemente. | RF019     |
| RN08 | O histórico de todos os moradores que passaram por um imóvel deve ser mantido mesmo após a inativação do registro. | RF020       |
| RN09 | A geração de relatórios e exportação de dados somente está disponível para usuários com perfil de gestor. Agentes de campo não têm acesso a essa funcionalidade. | RF007, RF018     |
| RN10 | O registro de uma gestante ou lactante só é considerado completo se o período gestacional ou de amamentação também for informado. | RF008        |
| RN11 | O grau de parentesco de cada membro somente deve ser expresso em relação ao chefe da família.  | RF003  |
| RN12 | A contagem de moradores por faixa etária deve ser calculada automaticamente pelo sistema a partir da data de nascimento dos membros. | RF011| 
| RN13  |A inserção manual de localização é permitida apenas em caso de falha técnica ou baixa precisão do sinal de GPS. | RF001|
| RN14 | O cadastro de animais domésticos deve especificar a espécie para fins de planejamento de logística de resgate. |RF017 |

### <a name="c3-1-3"></a>3.1.3. Requisitos Não Funcionais — 8 Eixos ISO/IEC 25010 

&emsp;Os Requisitos Não Funcionais (RNF) definem os critérios de qualidade e as restrições que orientam o funcionamento do sistema, estabelecendo como as funcionalidades devem ser executadas. Eles contemplam aspectos como usabilidade, desempenho, confiabilidade, segurança, capacidade, suportabilidade, restrições de design e organizacionais, garantindo que o sistema seja eficiente no uso em campo, seguro no controle de acessos, estável em operações offline e capaz de suportar grandes volumes de dados sem degradação, de forma que atenda às necessidades da Defesa Civil.

| Eixo                     | Requisito | Métrica / Critério | Como atendido | RF associado |
|--------------------------|-----------|--------------------|---------------|--------------|
| USAB — Usabilidade        | O sistema deve permitir que um agente de campo realize o cadastro completo de uma família em até 10 minutos                      | ≥ 80% dos usuários concluem o cadastro em ≤ 10 min sem erros críticos        | Teste de usabilidade cronometrado com 5 agentes simulando uso em campo        | RF001, RF003, RF004, RF008, RF011, RF014 e RF016.|
| CONF — Confiabilidade     | O sistema deve garantir que nenhum cadastro seja perdido ou corrompido após perda de conexão (visto que o sinal de rede é altamente instável nas encostas mapeadas)           | 100% dos registros offline sincronizados corretamente após reconexão                | Teste de integração com 50 cadastros offline seguido de reconexão à rede                        | RF002 |
| DES — Desempenho          | O sistema deve concluir a exportação de até 1.000 registros completos em formato CSV, incluindo todos os campos cadastrais, em no máximo 30 segundos (garantindo agilidade na extração de relatórios pela gestão durante a ativação de planos de contingência)      | 100% das execuções concluídas em ≤ 30 s                                             | Teste funcional cronometrado com base de dados populada                                         | RF018 |
| SUP — Suportabilidade     | O sistema deve funcionar no navegador Chrome (versões dos últimos 18 meses) em múltiplos sistemas operacionais | Zero falhas críticas nas combinações de navegador e dispositivo testadas | Testes de compatibilidade executados nas combinações definidas de navegadores e dispositivos     | RF001 a RF019. |
| SEG — Segurança           | O controle de acesso por perfil deve ser rigoroso, sem possibilidade de bypass  (protegendo dados socioeconômicos sensíveis de populações vulneráveis contra acessos não autorizados)                      | 100% das tentativas de acesso indevido resultam em resposta HTTP 403                | Testes de autorização aplicados a todos os endpoints com acesso restrito                        | RF007 |
| CAP — Capacidade          | O sistema deve suportar até 10.000 registros sem degradação de desempenho (teto dimensionado com base no volume histórico estimado de moradias localizadas em setores de risco no município)                             | Métricas de desempenho mantidas dentro dos limites definidos no requisito DES        | Teste de carga realizado com base de dados populada ao limite definido                          | RF009 |
| REST — Restrições de Design | O sistema deve ser desenvolvido utilizando exclusivamente tecnologias, bibliotecas e serviços de código aberto, sem dependência de APIs externas pagas        | Zero dependências que exijam chave de API paga                                      | Revisão automatizada de dependências via arquivo package.json                                   | RF001 a RF019. |
| ORG — Organizacionais     | O sistema deve ser entregue acompanhado de manuais de uso destinados ao agente de campo e ao gestor   | 100% dos requisitos funcionais cobertos na documentação dos manuais                 | Revisão do conteúdo dos manuais e aprovação formal pelo parceiro                                | RF001 a RF019 |

&emsp;Durante esta sprint, os Requisitos Não Funcionais deixaram de ser apenas critérios conceituais do Artefato 1 e passaram a orientar decisões técnicas concretas na primeira versão funcional do backend. A WebAPI foi estruturada em TypeScript com Express, com separação em camadas de controllers, services, repositories, DTOs, models, routes, types, middlewares e configurações. A persistência foi alinhada ao Supabase, enquanto as rotas receberam validações, retornos HTTP padronizados, controle básico por perfil e testes automatizados. Assim, os RNFs passaram a aparecer diretamente nas escolhas de arquitetura, nos contratos dos endpoints e no modo como o backend pode ser executado e validado por outros integrantes do grupo.

&emsp;Os Requisitos Não Funcionais (RNF) indicam os atributos de qualidade esperados para o GeoRisco. Nesta atualização, a evolução dos RNFs foi reorganizada de acordo com as oito características da ISO/IEC 25010: adequação funcional, eficiência de desempenho, compatibilidade, usabilidade, confiabilidade, segurança, manutenibilidade e portabilidade. A tabela diferencia o que já possui evidência técnica nesta sprint do que ainda depende de validação futura, evitando tratar como concluídos testes de usabilidade, carga ou autenticação real que ainda não foram executados.

| Eixo ISO/IEC 25010 | Evolução do RNF para decisão técnica nesta sprint | Evidência atual | Limite / próxima evolução |
|--------------------|---------------------------------------------------|----------------|---------------------------|
| Adequação funcional | A cobertura funcional foi materializada em endpoints de cadastro, sincronização, saúde, mapa, busca, fotos, animais, sinais de risco, relatórios, histórico e inativação, com DTOs e services concentrando validações e regras de negócio. | RF001 a RF019 possuem rota ou fluxo de API rastreado nas seções 3.1.4 e 3.9. | Validar os contratos com o frontend e manter a documentação sincronizada quando novas rotas forem alteradas. |
| Eficiência de desempenho | As consultas foram separadas em listagem, busca filtrada, mapa, resumo territorial e exportação CSV, evitando concentrar todos os dados em uma única resposta. Essa estratégia garante que a extração de até 1.000 registros pela gestão ocorra em no máximo 30 segundos, permitindo agilidade no acesso a dados consolidados durante situações de emergência.| Testes automatizados validam filtros, paginação básica e serialização CSV. | Ainda não há teste de carga para 1.000 ou 10.000 registros; essa medição precisa ser feita com base populada no Supabase. |
| Compatibilidade | A API usa JSON, CORS, status HTTP padronizados e rotas testáveis por Postman/Insomnia, reduzindo dependência de um cliente específico. | Rotas sem banco verificam contratos HTTP e o README registra exemplos básicos de requisição. | Completar coleção Postman/Insomnia e validar a integração real com o frontend. |
| Usabilidade | As respostas da API passaram a auxiliar o preenchimento correto do cadastro, com mensagens objetivas para erros de payload e regras condicionais. A validação rígida serve para garantir que o agente conclua a ficha sem erros em até 10 minutos, minimizando o tempo de permanência e exposição das equipes em áreas de risco iminente. | Testes de DTO e rotas sem banco verificam retornos `400` para endereço incompleto, período gestacional ausente, URL de foto ausente, espécie ausente e grau de risco inválido. | O teste com agentes em até 10 minutos ainda não foi executado; deve ser registrado na seção de testes de usabilidade. |
| Confiabilidade | O risco de perda de dados offline foi tratado no backend pela rota `POST /familias/sincronizar`, que recebe lotes, valida cada cadastro e retorna sucessos e falhas por item. | Testes automatizados validam formato do lote e falhas antes da persistência. | O armazenamento local offline depende do frontend/cliente; testes contra Supabase real exigem `RUN_SUPABASE_TESTS=true`. |
| Segurança | O controle por perfil foi implementado em nível de protótipo, com middleware e services bloqueando operações como edição, inativação, histórico, remoção de fotos e exportação. Este rigor visa blindar dados socioeconômicos sensíveis de populações vulneráveis em conformidade com as exigências da LGPD. | Testes sem banco verificam respostas `403` para perfis não autorizados. | A autenticação ainda é simulada via header/query (`x-user-profile`/`perfil`); falta autenticação real com usuário logado e sessão/token. |
| Manutenibilidade | O backend foi organizado em TypeScript e Express, separando responsabilidades entre controllers, services, repositories, DTOs, routes, middlewares, types e config. | `npm run build` compila com `tsc`; testes unitários cobrem DTOs, utilitários, permissões e regras de família. | Manter o padrão nas próximas entregas e reduzir divergências entre WAD, README e código. |
| Portabilidade | A execução local foi padronizada com scripts `npm`, `.env.example`, configuração centralizada de Supabase e health check de infraestrutura. | `GET /health` informa provider/configuração; `npm install`, `npm run build` e `npm test` são comandos padronizados. | Validar execução em mais de uma máquina e documentar claramente variáveis obrigatórias do Supabase. |

### <a name="c3-1-4"></a>3.1.4. Matriz RF → RN → Endpoint 

&ensp;Essa seção consolida a rastreabilidade técnica do sistema, conectando cada requisito funcional às suas regras de negócio associadas e ao endpoint da API responsável por implementá-lo. Quando um requisito não possui regra de negócio vinculada, significa que aquela operação não apresenta restrição adicional além do próprio requisito, o que é esperado e não representa ausência de planejamento. Essa visão integrada garante que cada rota da aplicação tenha uma justificativa funcional clara e que nenhum requisito seja desenvolvido de forma isolada. No contexto desse projeto, onde decisões de sistema impactam diretamente a priorização de resgates e a integridade dos dados de famílias vulneráveis, esse rastreamento  é de grande responsibilidade do projeto.


| RF    | RN associadas | Endpoint(s) e método(s) | Status na implementação | Observação |
| ----- | ------------- | ----------------------- | ----------------------- | ---------- |
| RF001 | RN01, RN13 | `POST /familias` | Implementado | Endpoint principal de cadastro familiar com moradia, endereço e coordenadas. Permite inserção manual em caso de falha do sinal de GPS. |
| RF002 | RN02, RN03 | `POST /familias/sincronizar` | Implementado | Recebe lote de cadastros offline armazenados localmente e retorna relatório de sincronização. |
| RF003 | RN04, RN11 | `POST /familias` | Implementado | Registro do núcleo familiar ocorre no payload de cadastro. Parentesco expresso em relação ao chefe. |
| RF004 | RN06 | `POST /familias`; `POST /familias/{id}/saude` | Implementado | Morador acamado ou com mobilidade reduzida eleva automaticamente o domicílio para prioridade máxima. |
| RF005 | RN06 | `POST /familias/prioridade`; `POST /familias`; `POST /familias/{id}/saude` | Implementado | Módulo de automação algorítmica para cálculo da prioridade de evacuação com base nos fatores de vulnerabilidade. |
| RF006 | — | `POST /familias` | Implementado | CPF é aceito de forma opcional dentro dos dados dos membros e do responsável.|
| RF007 | RN09 | `GET /usuarios/permissoes` | Implementado | Gerencia e restringe permissões de acesso e visualização com base nos perfis operacionais. |
| RF008 | RN10 | `POST /familias/{id}/saude` | Implementado | Valida obrigatoriedade do preenchimento do período gestacional ou de amamentação. |
| RF009 | — | `GET /familias`; `GET /familias/{id}` | Implementado | Lista cadastros ativos com paginação simples e permite consulta detalhada das moradias por identificador. |
| RF010 | — | `GET /familias/busca` | Implementado | Filtros compostos para busca de registros por nome, setor de risco, vulnerabilidade e prioridade. |
| RF011 | RN12 | `GET /territorios/{id}/resumo`; `GET /familias/busca` | Implementado | O resumo territorial calcula a quantidade de pessoas e perfis baseado no cálculo dinâmico da data de nascimento. |
| RF012 | — | `POST /familias/{id}/fotos`; `DELETE /familias/{id}/fotos/{fotoId}` | Implementado | Permite anexar fotos da residência e do entorno geográfico para auditoria visual. |
| RF013 | RN05 | `POST /familias`; `PUT /familias/{id}/responsavel` | Implementado |Permite o registro de nome social e apelido para todos os membros residentes na moradia. |
| RF014 | — | `POST /familias`; `PUT /familias/{id}/residencia` | Implementado | Registra o tempo de residência declarado da família no local afetado. |
| RF015 | — | `POST /imoveis/{id}/sinais-risco`; `POST /familias`; `PUT /familias/{id}/residencia` | Implementado | Registra os sinais físicos e anomalias estruturais observados no local da vistoria. |
| RF016 | RN08 | `PUT /familias/{id}`; `GET /familias/{id}/historico`; `POST /familias/{id}/transferir-moradores` | Implementado | Permite a edição de registros ativos mantendo o log de alterações histórico de auditoria das vistorias.|
| RF017 | RN14 | `POST /familias/{id}/animais` | Implementado | Registra animais vinculados à moradia com obrigatoriedade da especificação da espécie para fins de resgate. |
| RF018 | RN09 | `GET /relatorios/exportar` | Implementado | Exporta base consolidada de vistorias em formato CSV, restrito exclusivamente ao perfil de gestor.|
| RF019 | RN07, RN08 | `PUT /familias/{id}/inativar` | Implementado | Inativa logicamente o cadastro sem exclusão física do banco, mantendo o histórico de moradores preservado. |



## <a name="c3-2"></a>3.2. Arquitetura 

### <a name="c3-2-1"></a>3.2.1. Diagrama de Arquitetura 

&ensp;A arquitetura do sistema foi desenvolvida seguindo o padrão de Arquitetura em Camadas (Layered Architecture), utilizando TypeScript no ambiente Node.js. Essa abordagem garante a separação de responsabilidades, facilitando a manutenção do código, a criação de testes automatizados e a escalabilidade do projeto.

<p align="center"><sub>Figura 7 - Arquitetura em Camadas</sub></p>

<p align="center">
  <img src="./assets/arquiteturaEmCamadas.png" alt="Arquitetura em Camadas" width="100%">
</p>
<p align="center">Fonte: Equipe 5, Faculdade Inteli 2026</p>

Abaixo são descritas as responsabilidades de cada uma das camadas principais que compõem a solução:

* **Frontend / Interface Web:** Camada externa composta por telas HTML, CSS e JavaScript (formulários de campo, mapas e dashboards). Comunica-se com o backend exclusivamente por meio de requisições HTTP, trafegando dados no formato JSON.
* **Camada Controller (`src/controllers`):** Ponto de entrada das requisições na API. Sua única responsabilidade é receber os dados da interface, validar o formato básico da requisição e encaminhar a demanda para a camada de negócio, retornando a resposta adequada (status HTTP e dados) para o cliente. 
  * *Exemplos:* `usuario.controller.ts`, `familia.controller.ts`, `territorio.controller.ts`, `saude.controller.ts`, `relatorio.controller.ts`.
* **Camada Service (`src/services`):** Onde ficam isoladas todas as regras de negócio e validações complexas. É nesta camada que ocorrem as lógicas de consistência de dados, o cruzamento de vínculos de dependentes em relação ao chefe de família e a triagem de indicadores operacionais.
  * *Exemplos:* `familia.service.ts`, `relatorio.service.ts`.
* **Camada Model (`src/models`):** Responsável pela tipagem e representação lógica das entidades do sistema. Centralizada no arquivo `georisco.model.ts`, ela espelha fielmente a estrutura do banco de dados (como as interfaces `MoradiaModel`, `PessoaModel` e `VulnerabilidadeModel`), garantindo consistência e tipagem forte em todo o fluxo de dados.
* **Camada Repository (`src/repositories`):** Camada de prevenção e abstração de dados encarregada de realizar a comunicação direta com o provedor de banco de dados. Ela isola as consultas, inserções e atualizações, permitindo que as regras de negócio não dependam de detalhes de infraestrutura.
  * *Exemplos:* `usuario.repository.ts`, `familia.repository.ts`, `territorio.repository.ts`, `relatorio.repository.ts`.
* **Persistência (Supabase / PostgreSQL):** Camada final de armazenamento físico, estruturada através de tabelas relacionais em caixa alta (como `MORADIA`, `PESSOA`, `VULNERABILIDADE`), garantindo a integridade referencial dos cadastros sociohabitacionais e georreferenciados coletados em campo.


### <a name="c3-2-2"></a>3.2.2. Diagrama de Casos de Uso 

O diagrama de casos de uso a seguir ilustra as principais interações entre os atores e o Módulo de Mapeamento Socioestrutural Georreferenciado (Campo) do sistema GeoRisco Santo André. Ele mapeia visualmente as funcionalidades de ponta a ponta, demonstrando como o Agente de Campo realiza a coleta de dados e registros em campo via dispositivo móvel, como o Sistema GPS interage automaticamente para fornecer a geolocalização, e como o Gestor da Defesa Civil acessa essas informações no painel para aplicar filtros operacionais, visualizar mapas e gerar relatórios, definindo assim o escopo estrutural desta sprint.

<div align="center">
<sub>Figura 8 - casos de uso - Defesa cívil</sub>
<img src="./assets/casosdeUso.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

---
 
## Atores
 
| Ator | Tipo | Descrição |
|------|------|-----------|
| Agente de Campo | Primário | Profissional da Defesa Civil que realiza vistorias e cadastra famílias em áreas de risco. *(Persona: Jorge Faria)* |
| Gestor da Defesa Civil | Primário | Coordenador responsável por análise estratégica, relatórios e tomada de decisão. *(Persona: Nayara Macedo)* |
| Sistema GPS | Secundário | Fornece coordenadas de latitude e longitude automaticamente no momento do cadastro. |
 
---

## Casos de Uso
 
### CSU01 — Cadastrar Família em Área de Risco
**Ator:** Agente de Campo + Sistema GPS
 
Registra uma nova família em área de risco com geolocalização automática. **Inclui obrigatoriamente** CSU02, CSU03 e CSU06.
 
| | |
|---|---|
| **Pré-condições** | Agente autenticado · GPS ativado · Cidadão com endereço residencial (RN01) |
| **Pós-condições** | Registro salvo com coordenadas · Prioridade de evacuação calculada automaticamente (RF005) |
| **Regras de negócio** | RN01, RN02, RN03, RN04, RN05, RN06, RN07 |
| **RFs associados** | RF001, RF002, RF003, RF004, RF005, RF007, RF014, RF015, RF016 |
 
**Fluxo principal**
1. Agente acessa novo cadastro → GPS captura latitude/longitude automaticamente.
2. Agente preenche dados do responsável e composição familiar.
3. Sistema exige preenchimento dos módulos CSU02, CSU03 e CSU06.
4. Sistema valida, salva e calcula prioridade de evacuação.
> **FA01 – Offline:** Dados armazenados localmente (RN03) e sincronizados ao reconectar.  
> **FE01 – GPS indisponível:** Sistema alerta e permite inserção manual de coordenadas.
 
---
 
### CSU02 — Registrar Perfil de Vulnerabilidade dos Moradores
**Ator:** Agente de Campo · *Incluído em CSU01*
 
Registra vulnerabilidades dos moradores: idosos, crianças, gestantes, PCDs, acamados.
 
| | |
|---|---|
| **Pré-condições** | CSU01 em execução |
| **Pós-condições** | Perfis vinculados ao cadastro e prioridade de evacuação recalculada automaticamente (RF005, RN06, RN07) |
| **Regras de negócio** | RN06, RN07, RN12|
| **RFs associados** |RF004, RF005, RF009|
 
**Fluxo principal**
1. Agente registra moradores por faixa etária e identifica gestantes, PCDs, acamados e doenças crônicas.
2. Sistema valida e acopla ao cadastro principal.
> **FA01 – Sem vulnerabilidades:** Agente indica ausência; sistema avança sem prioridades adicionais.  
> **FE01 – Gestante sem período:** Sistema exige preenchimento do período gestacional (RN12).
 
---
 
### CSU03 — Anexar Registro Fotográfico da Residência
**Ator:** Agente de Campo · *Incluído em CSU01*
 
Captura e vincula fotografias da fachada e entorno ao cadastro da família.
 
| | |
|---|---|
| **Pré-condições** | CSU01 em execução · Dispositivo com câmera funcional |
| **Pós-condições** | Fotos vinculadas ao registro no banco de dados |
| **Regras de negócio** | RN03 |
| **RFs associados** | RF013 |
 
**Fluxo principal**
1. Agente captura ou seleciona ao menos uma foto da fachada.
2. Sistema vincula as imagens ao cadastro.
> **FE01 – Nenhuma foto:** Sistema impede o salvamento final do cadastro (RN11).
 
---
 
### CSU04 — Consultar Histórico de Família Cadastrada
**Ator:** Agente de Campo / Gestor da Defesa Civil
 
Busca e exibe dados completos de uma família cadastrada. Ponto de partida para **CSU07** (editar) e **CSU11** (inativar).
 
| | |
|---|---|
| **Pré-condições** | Usuário autenticado · Ao menos um cadastro existente |
| **Pós-condições** | Dados completos e histórico de alterações exibidos |
| **Regras de negócio** | RN09, RN10 |
| **RFs associados** | RF010, RF011 |
 
**Fluxo principal**
1. Usuário informa critério de busca → Sistema retorna resultados.
2. Usuário seleciona registro → Sistema exibe dados completos.
> **FA01 – Ações estendidas:** A partir da visualização, usuário pode acionar "Editar" (CSU07) ou "Inativar" (CSU11).
 
---
 
### CSU05 — Registrar Dados de Animais Domésticos
**Ator:** Agente de Campo · *Estende CSU01 (opcional)*
 
Registra animais de estimação da família para planejamento de resgate.
 
| | |
|---|---|
| **Pré-condições** | CSU01 em execução · Família possui animais |
| **Pós-condições** | Dados dos animais vinculados ao cadastro |
| **Regras de negócio** | RN16|
| **RFs associados** | RF018 |
 
**Fluxo principal**
1. Agente acessa opção de animais, informa quantidade, tipo e necessidades especiais.
2. Sistema acopla as informações ao cadastro principal.
---
 
### CSU06 — Registrar Caracterização do Imóvel e Sinais de Risco
**Ator:** Agente de Campo · *Incluído em CSU01*
 
Registra dados do imóvel e classifica o grau de risco (R1–R4).
 
| | |
|---|---|
| **Pré-condições** | CSU01 em execução |
| **Pós-condições** | Grau de risco registrado e integrado ao cálculo de prioridade (RN07) |
| **Regras de negócio** | RN01, RN07 |
| **RFs associados** | RF005, RF016|
 
**Fluxo principal**
1. Agente informa tipo de construção e número de pavimentos.
2. Seleciona setor e grau de risco → Sistema valida e acopla ao cadastro.
> **FE01 – Setor vazio:** Campo destacado como obrigatório; avanço bloqueado.
 
---
 
### CSU07 — Editar Cadastro Existente
**Ator:** Gestor da Defesa Civil · *Estende CSU04*
 
Atualiza dados de um cadastro ativo com registro de auditoria.
 
| | |
|---|---|
| **Pré-condições** | Cadastro localizado via CSU04 · Usuário com permissão de edição (RF017, RN09) |
| **Pós-condições** | Dados atualizados · Histórico registrado com data, hora e responsável (RF020) |
| **Regras de negócio** | RN08, RN09, RN10 |
| **RFs associados** | RF017 |
 
**Fluxo principal**
1. Usuário aciona edição na tela de consulta, altera os campos e salva.
2. Sistema registra a alteração no histórico.
> **FE01 – Cadastro inativo:** Opção de edição fica desabilitada.
 
---
 
### CSU08 — Filtrar Cadastros por Critérios Operacionais
**Ator:** Gestor da Defesa Civil
 
Cruza critérios (bairro, risco, vulnerabilidade) para gerar listas operacionais. **Base obrigatória para CSU10**; pode ser estendido por **CSU09**.
 
| | |
|---|---|
| **Pré-condições** | Gestor autenticado · Cadastros existentes |
| **Pós-condições** | Lista filtrada exibida(RF011), liberando ações de mapa e relatório |
| **Regras de negócio** | RN10 |
| **RFs associados** |RF011, RF012|
 
**Fluxo principal**
1. Gestor define parâmetros no painel de filtros → Sistema processa e exibe lista.
2. Gestor refina ou aciona ações conectadas (CSU09 ou CSU10).
> **FA01 – Sem resultados:** Sistema informa e sugere ampliar critérios.
 
---
 
### CSU09 — Visualizar Dados Georreferenciados em Mapa
**Ator:** Gestor da Defesa Civil · *Estende CSU08 (opcional)*
 
Plota a lista filtrada em mapa interativo com mapa de calor de vulnerabilidade.
 
| | |
|---|---|
| **Pré-condições** | Filtro válido aplicado (CSU08) com registros contendo coordenadas GPS |
| **Pós-condições** | Mapa carregado com pontos da lista filtrada |
| **Regras de negócio** | RN15 |
| **RFs associados** | RF006 |
 
**Fluxo principal**
1. Gestor aciona visualização em mapa → Sistema renderiza pontos com mapa de calor.
2. Gestor interage com os pontos para ver detalhes.
> **FE01 – Sem coordenadas:** Cadastros sem GPS são listados como alertas laterais.
 
---
 
### CSU10 — Gerar Relatório Consolidado
**Ator:** Gestor da Defesa Civil · *Inclui CSU08*
 
Exporta dados quantitativos consolidados a partir de um filtro previamente aplicado.
 
| | |
|---|---|
| **Pré-condições** | Filtro operacional aplicado (CSU08) |
| **Pós-condições** | Arquivo gerado e disponível para download |
| **Regras de negócio** | RN10 |
| **RFs associados** | RF019 |
 
**Fluxo principal**
1. Gestor aciona geração de relatório após aplicar filtros (CSU08).
2. Escolhe o formato (PDF, CSV ou Excel) → Sistema conclui a exportação.
---
 
### CSU11 — Inativar Cadastro
**Ator:** Gestor da Defesa Civil · *Estende CSU04*
 
Altera o status de um cadastro para inativo, preservando o histórico completo.
 
| | |
|---|---|
| **Pré-condições** | Cadastro ativo localizado via CSU04 |
| **Pós-condições** | Cadastro inativo (oculto em buscas padrão, preservado no banco) (RN09) |
| **Regras de negócio** | RN08, RN09, RN10 |
| **RFs associados** | RF021 |
 
**Fluxo principal**
1. Gestor aciona inativação na tela de consulta (CSU04).
2. Sistema exige confirmação → Status alterado com data e auditoria.
---
 
## Relações Lógicas do Diagrama
 
### `<<include>>` — Etapas obrigatórias
 
| Caso de Uso Base | Inclui | Motivo |
|---|---|---|
| CSU01 — Cadastrar Família | CSU02, CSU03, CSU06 | Vulnerabilidades, fotos e caracterização do imóvel são etapas obrigatórias do cadastro |
| CSU10 — Gerar Relatório | CSU08 | Relatórios exigem obrigatoriamente um filtro prévio; não são gerados em branco |
 
### `<<extend>>` — Etapas opcionais
 
| Extensão | Estende | Motivo |
|---|---|---|
| CSU05 — Registrar Animais | CSU01 | Registro de pets é opcional; ocorre apenas se a família possuir animais |
| CSU07 — Editar Cadastro | CSU04 | Edição parte opcionalmente da tela de consulta |
| CSU11 — Inativar Cadastro | CSU04 | Inativação parte opcionalmente da tela de consulta |
| CSU09 — Visualizar em Mapa | CSU08 | Plotagem em mapa é opcional após obter lista filtrada |
 

### <a name="c3-2-3"></a>3.2.3. Diagrama de Classes do Domínio 

&ensp;O diagrama UML de classes representa a estrutura estática do sistema, mostrando suas principais entidades, atributos, métodos e relacionamentos. Em outras palavras, ele funciona como um “desenho” do sistema antes da programação, ajudando a entender como tudo está organizado e como as partes se conectam.

&ensp;No sistema da Defesa Civil, esse diagrama foi utilizado para modelar o cadastro de moradias, moradores, vulnerabilidades, avaliações de risco e o histórico de alterações realizadas por agentes. Isso significa que ele organiza, de forma visual, todas as informações importantes relacionadas às casas e às pessoas envolvidas no sistema.
A modelagem utiliza conceitos da UML como associação, agregação, composição, herança e multiplicidades. Esses conceitos ajudam a definir como as entidades se relacionam, por exemplo, se uma informação depende de outra ou se pode existir de forma independente.
O objetivo dessa modelagem é estruturar o domínio do sistema de forma clara e consistente, garantindo alinhamento com os requisitos funcionais e servindo como base tanto para a implementação quanto para a criação do banco de dados. Ou seja, ele evita confusões futuras e facilita o desenvolvimento do sistema.






```mermaid

classDiagram

direction TB



class Sexo {

  <<enumeration>>

  masculino

  feminino

  nao_informado

}



class StatusVida {

  <<enumeration>>

  ativo

  falecido



  desaparecido

}



class SituacaoOperacional {

  <<enumeration>>

  presente

  evacuado

  desaparecido

  hospitalizado

  falecido

  transferido

}



class TipoFoto {

  <<enumeration>>

  fachada

  entorno

  interior

  sinal_risco

  outro

}
 



class TipoConstrucao {

  <<enumeration>>

  alvenaria

  madeira

  misto

  metalica

  outro

}



class UsoImovel {

  <<enumeration>>

  residencial

  comercial

  misto

  abandonado

}



class CondicaoOcupacao {

  <<enumeration>>

  proprio

  alugado

  cedido

  irregular

  invasao

}



class TipoMobilidade {

  <<enumeration>>

  normal

  reduzida

  acamado

}



class TipoDeficiencia {

  <<enumeration>>

  motora

  visual

  auditiva

  intelectual

  multipla

  nenhuma

}



class EspecieAnimal {

  <<enumeration>>

  cao

  gato

  ave

  roedor

  reptil

  outro

}



class PorteAnimal {

  <<enumeration>>

  pequeno

  medio

  grande

  nao_aplicavel

}



class PrioridadeEvacuacao {

  <<enumeration>>

  baixa

  media

  alta

  maxima

}



class PerfilUsuario {

  <<enumeration>>

  agente_campo

  analista

  gestor

}



class StatusVinculo {

  <<enumeration>>

  ativo

  inativo

  transferido

  historico

}



class Profissional {

  +id : BigInt

  +cpf : String

  +nomeCompleto : String

  +cargo : PerfilUsuario

  +criadoEm : Timestamp

  +cadastrarMoradia() void

  +editarCadastro() void

  +registrarAlteracao() void

  +consultarHistorico() void

}



class Moradia {

  +id : BigInt

  +status : String

  +destinoEvacuacao : String

  +meioRecebimentoAlerta : String

  +dataCriacao : Timestamp

  +dataAtualizacao : Timestamp

  +dataUltimaConfirmacao : Timestamp

  +offlineId : String

  +sincronizadoEm : Timestamp

  +registrarMoradia() void

  +atualizarSituacao() void

  +inativar() void

}



class Endereco {

  +id : BigInt

  +rua : String

  +numero : String

  +bairro : String

  +complemento : String

  +cidade : String

  +cep : String

  +referencia : String

  +coordenadas : Point

  +estado : String

  +validarLocalizacao() void

  +atualizarEndereco() void

}



class InformacoesConstrucao {

  +id : BigInt

  +numeroPavimentos : String

  +tipoConstrucao : TipoConstrucao

  +usoImovel : UsoImovel

  +condicaoOcupacao : CondicaoOcupacao

  +tempoResidencia : String
 

  +atualizarCaracteristicas() void

}



class AvaliacaoRisco {

  +id : BigInt

  +observacoes : String

  +historicoOcorrencias : String

  +areaRisco : String

  +registrarOcorrencia() void

  +atualizarClassificacao() void

}



class Pessoa {

  +id : BigInt

  +nomeCompleto : String

  +dataNascimento : Date

  +sexo : Sexo

  +renda : Decimal

  +escolaridade : String

  +statusVida : StatusVida

  +parentesco : String

  +situacaoOperacional : SituacaoOperacional

  +criadoEm : Timestamp

}



class ChefeDeFamilia {

  +id : BigInt

  +nomeSocial : String

  +cpf : String

  +telefone : String

  +email : String

  +nis : String

  +corRaca : String

  +estadoCivil : String

  +nomePai : String

  +nomeMae : String

  +profissao : String

  +tempoResidencia : String

  +telefoneEmergencia : String

  +definirResponsavel() void

}



class Vulnerabilidade {

  +id : BigInt

  +tipoMobilidade : TipoMobilidade

  +tipoDeficiencia : TipoDeficiencia

  +observacao : String

  +necessitaMedicacao : Boolean

  +medicacao : String

  +gestante : Boolean

  +periodoGestacao : String

  +lactante : Boolean

  +periodoAmamentacao : String

  +calcularPrioridade() PrioridadeEvacuacao

  +registrarCondicao() void

}



class VinculoMoradiaPessoa {

  +id : BigInt

  +entidadeAlterada : String

  +campoAlterado : String

  +valorAnterior : String

  +valorNovo : String

  +motivoAlteracao : String

  +dataAlteracao : Timestamp

  +statusVinculo : StatusVinculo

  +dataInicio : Timestamp

  +dataFim : Timestamp

  +registrarVinculo() void

  +registrarHistorico() void

  +transferirMorador() void

}



class Foto {

  +id : BigInt

  +tipo : TipoFoto

  +url : String

}



class Animal {

  +id : BigInt

  +especie : EspecieAnimal

  +porte : PorteAnimal

  +quantidade : Integer

  +observacoes : String

  +registrarAnimal() void

}



Pessoa <|-- ChefeDeFamilia : extends



Profissional "1" --> "0..*" Moradia : cadastra

Moradia "1" *-- "1" Endereco : possui

Moradia "1" *-- "1" InformacoesConstrucao : descreve

Moradia "1" *-- "1" AvaliacaoRisco : avalia

Moradia "1" o-- "1..*" Pessoa : abriga

Moradia "1" *-- "1" ChefeDeFamilia : tem responsavel

Moradia "1" o-- "0..*" Animal : acomoda

Endereco "1" *-- "0..*" Foto : exibe



Pessoa "1" *-- "0..1" Vulnerabilidade : apresenta

Pessoa "1" --> "0..*" VinculoMoradiaPessoa : registra historico

Moradia "1" --> "0..*" VinculoMoradiaPessoa : possui log

Profissional "1" --> "0..*" VinculoMoradiaPessoa : realiza

```

## Decisões de Modelagem

&emsp;A classe Pessoa centraliza os atributos compartilhados por todos os indivíduos cadastrados com nome completo, data de nascimento, sexo, renda, escolaridade e status de vida. ChefeDeFamilia estende Pessoa por herança, acrescentando os campos exclusivos do responsável formal pela unidade familiar: CPF, contatos, estado civil e filiação. Os demais moradores são representados pela própria Pessoa, que passou a carregar os atributos parentesco e situacaoOperacional diretamente, eliminando a necessidade de uma entidade Membro separada. Essa decisão reduz a quantidade de tabelas e simplifica as consultas de composição familiar sem perda semântica.

&emsp;Moradia funciona como agregado raiz do sistema. Todas as informações estruturais e contextuais de um domicílio pendem dela: Endereco, InformacoesConstrucao, AvaliacaoRisco, pessoas, animais e fotos são entidades próprias vinculadas por chave estrangeira. A separação em entidades distintas foi escolhida porque cada grupo de atributos tem ciclo de vida e frequência de atualização diferentes,o endereço muda raramente, enquanto a avaliação de risco pode ser revisada a cada vistoria.

&emsp;Vulnerabilidade foi modelada com relação 1:1 em relação a Pessoa e usa operação de upsert no repositório. A decisão reflete o fato de que o perfil de vulnerabilidade de um morador é atualizado continuamente ao longo do tempo, e não acumulado como registros separados. Os campos gestante e periodoGestacao, por exemplo, são verificados em conjunto por constraint no banco, garantindo consistência sem depender da camada de aplicação.

&emsp;Animal foi associado diretamente a Moradia, e não a Pessoa, porque o vínculo operacional relevante para a Defesa Civil é com o domicílio. Durante uma evacuação, o que determina a logística de resgate animal é a localização do imóvel, não quem é o responsável declarado. Isso também garante que a troca de chefe de família não afete o registro dos animais.

&emsp;VinculoMoradiaPessoa acumula duas responsabilidades intencionais: registra o vínculo ativo entre morador e moradia e também funciona como log de auditoria para todas as alterações no cadastro. Cada operação de edição, transferência ou inativação gera um ou mais registros nessa tabela com os campos entidadeAlterada, campoAlterado, valorAnterior e valorNovo. Essa decisão consolida em uma única tabela o rastreamento de histórico exigido pelas regras de negócio RN08 e RN09, evitando a manutenção de uma tabela de histórico separada.

&emsp;As multiplicidades do diagrama refletem restrições reais do domínio: uma moradia tem exatamente um endereço, uma construção e uma avaliação de risco (1:1 com UNIQUE FK no banco), mas pode ter múltiplos moradores, fotos e animais. O campo offlineId em Moradia suporta a sincronização de cadastros feitos sem conexão, garantindo idempotência quando o mesmo registro chega mais de uma vez após a reconexão do agente de campo.

### <a name="c3-2-3-1"></a>3.2.3.1 Diagrama de Classes Arquitetural


&emsp;O Diagrama de Arquitetura representa a estrutura do sistema GeoRisco Santo André em quatro camadas: **Controller**, **Service**, **Repository** e **Model**. Cada camada possui responsabilidades específicas e se comunica apenas com a camada adjacente, garantindo separação de responsabilidades e baixo acoplamento.

&emsp;A camada **Model** contém as 12 entidades de domínio com seus métodos de negócio (atributos e enumerações detalhados na seção 3.2.3). A camada **Repository** define as interfaces de acesso a dados (padrão Repository, seção 3.2.7). A camada **Service** implementa as regras de negócio RN01–RN17. A camada **Controller** expõe os endpoints REST conforme a Matriz RF → RN → Endpoint (seção 3.1.4).

&emsp;As dependências seguem direção única: `Controller → Service → Repository → Model`. As setas pontilhadas representam injeção de dependência entre camadas.


<div align="center">
<sub>Figura 9 - Diagrama de Arquitetura em Camadas — GeoRisco Defesa Civil</sub>
</div>

```mermaid
classDiagram
direction TB

%% ══════════════════════════════════
%% CONTROLLER
%% ══════════════════════════════════
namespace Controller {
    class MoradiaController {
        +cadastrar(req) Response
        +listar(req) Response
        +atualizarStatus(id, req) Response
        +inativar(id) Response
    }
    class ChefeFamiliaController {
        +definir(idMoradia, req) Response
        +atualizar(idMoradia, req) Response
    }
    class MembroController {
        +vincular(idChefe, req) Response
        +desvincular(idChefe, idMembro) Response
    }
    class VulnerabilidadeController {
        +registrar(idPessoa, req) Response
        +atualizar(idPessoa, req) Response
    }
    class FotoController {
        +anexar(idEndereco, req) Response
        +remover(id) Response
    }
    class AnimalController {
        +registrar(idMoradia, req) Response
        +atualizar(id, req) Response
        +remover(id) Response
    }
    class AvalRiscoController {
        +registrar(idMoradia, req) Response
        +atualizar(id, req) Response
    }
    class InfConstrucaoController {
        +registrar(idMoradia, req) Response
        +atualizar(idMoradia, req) Response
    }
    class ProfissionalController {
        +buscarPorId(id) Response
        +atualizar(id, req) Response
    }
    class HistoricoController {
        +listarPorMoradia(id) Response
        +listarPorProfissional(id) Response
    }
    class RelatorioController {
        +exportar(filtros) Response
        +visualizarMapa(filtros) Response
    }
}

%% ══════════════════════════════════
%% SERVICE
%% ══════════════════════════════════
namespace Service {
    class MoradiaService {
        +registrarMoradia(dados) Moradia
        +atualizarSituacao(id, dados) Moradia
        +inativarMoradia(id) void
        +buscarPorFiltros(filtros) List
    }
    class ChefeFamiliaService {
        +definirResponsavel(id, dados) ChefeDeFamilia
        +vincularMembro(idChefe, dados) Membro
        +desvincularMembro(idChefe, idMembro) void
    }
    class PessoaService {
        +atualizarComposicaoFamiliar(id, dados) void
        +consultarResponsavel(id) ChefeDeFamilia
    }
    class ProfissionalService {
        +cadastrarMoradia(dados) Moradia
        +editarCadastro(id, dados) Moradia
        +registrarAlteracao(dados) HistoricoAlteracao
    }
    class EnderecoService {
        +validarLocalizacao(dados) Boolean
        +atualizarEndereco(id, dados) Endereco
    }
    class FotoService {
        +anexarFoto(idEndereco, dados) Foto
        +removerFoto(id) void
    }
    class AvalRiscoService {
        +registrarOcorrencia(id, dados) AvaliacaoRisco
        +atualizarClassificacao(id, dados) AvaliacaoRisco
    }
    class InfConstrucaoService {
        +atualizarCaracteristicas(id, dados) InformacoesConstrucao
    }
    class VulnerabilidadeService {
        +registrarCondicao(idPessoa, dados) Vulnerabilidade
        +atualizarCondicao(id, dados) Vulnerabilidade
    }
    class AnimalService {
        +registrarAnimal(idMoradia, dados) Animal
        +atualizarAnimal(id, dados) Animal
        +removerAnimal(id) void
    }
    class HistoricoService {
        +registrarAlteracao(dados) HistoricoAlteracao
        +consultarHistorico(filtros) List
    }
    class RelatorioService {
        +gerarRelatorio(filtros) Arquivo
        +exportarCSV(filtros) Arquivo
    }
}

%% ══════════════════════════════════
%% REPOSITORY
%% ══════════════════════════════════
namespace Repository {
    class MoradiaRepository {
        <>
        +findById(id) Moradia
        +findAll() List
        +findByStatus(status) List
        +save(moradia) Moradia
    }
    class PessoaRepository {
        <>
        +findByMoradia(id) List
        +save(pessoa) Pessoa
    }
    class ChefeFamiliaRepository {
        <>
        +findByMoradia(id) ChefeDeFamilia
        +findByCpf(cpf) ChefeDeFamilia
        +save(chefe) ChefeDeFamilia
    }
    class MembroRepository {
        <>
        +findByChefe(id) List
        +save(membro) Membro
        +delete(id) void
    }
    class ProfissionalRepository {
        <>
        +findById(id) Profissional
        +findByCpf(cpf) Profissional
        +save(prof) Profissional
    }
    class EnderecoRepository {
        <>
        +findByMoradia(id) Endereco
        +save(endereco) Endereco
    }
    class FotoRepository {
        <>
        +findByEndereco(id) List
        +save(foto) Foto
        +delete(id) void
    }
    class AvalRiscoRepository {
        <>
        +findByMoradia(id) List
        +save(aval) AvaliacaoRisco
    }
    class InfConstrucaoRepository {
        <>
        +findByMoradia(id) InformacoesConstrucao
        +save(info) InformacoesConstrucao
    }
    class VulnerabilidadeRepository {
        <>
        +findByPessoa(id) Vulnerabilidade
        +save(vuln) Vulnerabilidade
    }
    class AnimalRepository {
        <>
        +findByMoradia(id) List
        +save(animal) Animal
        +delete(id) void
    }
    class HistoricoRepository {
        <>
        +findByMoradia(id) List
        +findByProfissional(id) List
        +save(hist) HistoricoAlteracao
    }
}

%% ══════════════════════════════════
%% MODEL
%% ══════════════════════════════════
namespace Model {
    class Pessoa {
        <>
        +atualizarComposicaoFamiliar()
        +consultarResponsavelFamiliar()
    }
    class ChefeDeFamilia {
        +definirResponsavelFamiliar()
        +vincularMembroFamiliar()
        +desvincularMembroFamiliar()
    }
    class Membro
    class Moradia {
        +registrarMoradia()
        +atualizarSituacaoMoradia()
        +consultarAlteracoes()
    }
    class Profissional {
        +cadastrarMoradia()
        +editarCadastro()
        +registrarAlteracao()
    }
    class Endereco {
        +validarLocalizacao()
        +atualizarEnderecoMoradia()
    }
    class Foto
    class AvaliacaoRisco {
        +registrarOcorrenciaRisco()
        +atualizarClassificacaoRisco()
    }
    class InformacoesConstrucao {
        +atualizarCaracteristicasConstrucao()
    }
    class Vulnerabilidade {
        +registrarCondicaoVulnerabilidade()
        +atualizarCondicaoVulnerabilidade()
    }
    class Animal {
        +registrarAnimalMoradia()
        +atualizarInformacoesAnimal()
    }
    class HistoricoAlteracao {
        +registrarAlteracaoSistema()
        +consultarHistoricoAlteracoes()
    }
}

%% ══════════════════════════════════
%% FLUXO ENTRE CAMADAS
%% ══════════════════════════════════
MoradiaController ..> MoradiaService
MoradiaController ..> ProfissionalService
ChefeFamiliaController ..> ChefeFamiliaService
MembroController ..> ChefeFamiliaService
VulnerabilidadeController ..> VulnerabilidadeService
FotoController ..> FotoService
AnimalController ..> AnimalService
AvalRiscoController ..> AvalRiscoService
InfConstrucaoController ..> InfConstrucaoService
ProfissionalController ..> ProfissionalService
HistoricoController ..> HistoricoService
RelatorioController ..> RelatorioService
RelatorioController ..> MoradiaService

MoradiaService ..> MoradiaRepository
MoradiaService ..> HistoricoRepository
PessoaService ..> PessoaRepository
ChefeFamiliaService ..> ChefeFamiliaRepository
ChefeFamiliaService ..> MembroRepository
ProfissionalService ..> ProfissionalRepository
EnderecoService ..> EnderecoRepository
FotoService ..> FotoRepository
AvalRiscoService ..> AvalRiscoRepository
InfConstrucaoService ..> InfConstrucaoRepository
VulnerabilidadeService ..> VulnerabilidadeRepository
AnimalService ..> AnimalRepository
HistoricoService ..> HistoricoRepository
RelatorioService ..> MoradiaRepository

MoradiaRepository ..> Moradia
PessoaRepository ..> Pessoa
ChefeFamiliaRepository ..> ChefeDeFamilia
MembroRepository ..> Membro
ProfissionalRepository ..> Profissional
EnderecoRepository ..> Endereco
FotoRepository ..> Foto
AvalRiscoRepository ..> AvaliacaoRisco
InfConstrucaoRepository ..> InformacoesConstrucao
VulnerabilidadeRepository ..> Vulnerabilidade
AnimalRepository ..> Animal
HistoricoRepository ..> HistoricoAlteracao

%% ══════════════════════════════════
%% RELACIONAMENTOS DE DOMÍNIO
%% ══════════════════════════════════
Pessoa <|-- ChefeDeFamilia
Pessoa <|-- Membro
Moradia "1" o-- "1..*" Pessoa : abriga
Moradia "1" o-- "1" ChefeDeFamilia : contem
Moradia "1" *-- "1" Endereco : utiliza
Moradia "1" o-- "1..*" AvaliacaoRisco : recebe
Moradia "1" *-- "1" InformacoesConstrucao : tem
Moradia "1" *-- "0..*" HistoricoAlteracao : possui
Moradia "1" o-- "0..*" Animal : acomoda
ChefeDeFamilia "1" --> "0..*" Membro : representa
Pessoa "1" *-- "0..*" Vulnerabilidade : apresenta
Endereco "1" *-- "0..*" Foto : exibe
Profissional "1" --> "0..*" Moradia : cadastra
Profissional "1" --> "0..*" HistoricoAlteracao : realiza

```

<div align="center">
<sup>Fonte: Grupo 5, Faculdade Inteli 2026</sup>
</div>

&emsp;A leitura do diagrama flui da esquerda para a direita. As quatro classes centrais — `CONTROLLER`, `SERVICE`, `REPOSITORY` e `MODEL` — funcionam como títulos de cada camada, agrupando visualmente os componentes que pertencem a ela. As setas pontilhadas entre as classes-título mostram o fluxo geral `delega → persiste → mapeia`, enquanto as setas pontilhadas entre componentes individuais detalham cada dependência específica.

&emsp;Na camada Model, os relacionamentos UML reproduzem fielmente a seção 3.2.3: herança de `Pessoa` para `ChefeDeFamilia` e `Membro`; composições de `Moradia` com `Endereco`, `InformacoesConstrucao` e `HistoricoAlteracao`; agregações com `Pessoa`, `AvaliacaoRisco` e `Animal`. Atributos completos e 13 enumerações na seção 3.2.3.

---

#### Rastreabilidade Camada × Requisito

| Controller | Service | Repository | Model | CSU | RF | RN |
|---|---|---|---|---|---|---|
| `FamilyController` | `FamilyService` | `FamilyRepository` | `Moradia` | CSU01, CSU04, CSU07, CSU08, CSU09, CSU11 | RF001, RF002, RF006, RF010, RF011, RF017, RF021 | RN01, RN03, RN08, RN09, RN10, RN15 |
| `ChefeFamiliaController` | `ChefeFamiliaService` | `ChefeFamiliaRepository` | `ChefeDeFamilia` | CSU01, CSU07 | RF003, RF007, RF014 | RN04, RN05 |
| `MembroController` | `ChefeFamiliaService` | `MembroRepository` | `Membro` | CSU01, CSU07 | RF003 | RN12 |
| `FamilyController` | `FamilyService` | `FamilyRepository` | `Vulnerabilidade` | CSU02 | RF004, RF005, RF009 | RN06, RN07, RN11 |
| `FamilyController` | `FamilyService` | `FamilyRepository` | `Foto` | CSU03 | RF013 | RN03 |
| `FamilyController` | `FamilyService` | `FamilyRepository` | `Animal` | CSU05 | RF018 | RN16 |
| `FamilyController` | `FamilyService` | `FamilyRepository` | `AvaliacaoRisco` | CSU06 | RF005, RF016 | RN07 |
| `FamilyController` | `FamilyService` | `FamilyRepository` | `InformacoesConstrucao` | CSU06 | RF016 | RN01, RN07 |
| `UsuarioController` | `UsuarioService` | `UsuarioRepository` | `Profissional` | CSU07, CSU10, CSU11 | RF008, RF017, RF019 | RN10 |
| `FamilyController` | `FamilyService` | `FamilyRepository` | `HistoricoAlteracao` | CSU04, CSU07, CSU11 | RF017, RF020, RF021 | RN08, RN09, RN17 |
| `RelatorioController` | `RelatorioService` | `RelatorioRepository` | `Moradia`, `Vulnerabilidade` | CSU10 | RF019 | RN10 |


### <a name="c3-2-4"></a>3.2.4. Diagrama de Sequência UML

&emsp;O Diagrama de Sequência UML é um diagrama comportamental utilizado para representar a interação entre os componentes de um sistema durante a execução de um fluxo específico. Ele demonstra, de forma cronológica, a troca de mensagens entre atores e camadas da aplicação, permitindo visualizar como as informações percorrem a arquitetura do sistema.
&emsp;No projeto, os diagramas foram utilizados para representar a comunicação entre as camadas Frontend, Controller, Service, Repository e Banco de Dados, evidenciando o funcionamento dos fluxos principais da aplicação e a aplicação das regras de negócio definidas no WAD.

#### <a name="c3-2-4-1"></a>3.2.4.1 Fluxo 1 - Cadastro de Família em Área de Risco
&emsp;O primeiro fluxo modelado corresponde ao CSU01 - Cadastro de Família em Área de Risco, associado ao endpoint POST /familias. Esse fluxo foi priorizado por representar uma das funcionalidades centrais do sistema GeoRisco, sendo responsável pelo registro das famílias atendidas pela Defesa Civil em campo.
&emsp;A modelagem desse fluxo permite representar o funcionamento principal da arquitetura da aplicação, incluindo o envio das informações pelo Frontend, o processamento das regras de negócio na camada Service, a persistência dos dados no Banco de Dados e o retorno da operação ao usuário.
&emsp;Além do fluxo principal, também foram considerados cenários alternativos importantes para o contexto operacional do projeto, como funcionamento offline e indisponibilidade do GPS, garantindo aderência às necessidades da Defesa Civil em situações de campo.

##### Exceções previstas

&emsp;Caso o payload do cadastro esteja incompleto, o Controller retorna `HTTP 400`. Se a localização for inserida manualmente sem justificativa, a validação aplica a RN14 e bloqueia o cadastro. Quando o agente está offline, o Frontend salva localmente e sincroniza posteriormente pelo endpoint `POST /familias/sincronizar`, que retorna um resumo assíncrono com cadastros aceitos e rejeitados.

```mermaid
sequenceDiagram

    actor Agente as Agente de Campo
    participant Frontend as Frontend aplicacao web
    participant Controller as FamilyController
    participant Service as FamilyService
    participant Repository as FamilyRepository
    participant DB as Banco de dados

    Agente->>Frontend: 1. Preencher formulário da família

    alt GPS disponível
        Frontend->>Frontend: Obter coordenadas automaticamente
    else GPS indisponível
        Frontend-->>Agente: Solicita localização manual
        Agente->>Frontend: Informar coordenadas manualmente
    end

    alt Online com conexão
        Frontend->>Controller: 2. POST /familias<br/>dados da família, membros, endereço, coordenadas e fotos
        Controller->>Service: 3. validarEProcessarCadastro(dados)<br/>RN01, RN04

        Service->>Service: Include CSU02<br/>Registra perfil de vulnerabilidade
        Service->>Service: Include CSU06<br/>Registra caracterização do imóvel e grau de risco
        Service->>Service: calcularPrioridade()<br/>RN06, RN07

        Service->>Repository: 4. salvar(familia)
        Repository->>DB: Include CSU03<br/>salvarFotos(fotos)
        Repository->>DB: 5. INSERT/UPDATE<br/>família, membros, endereço, localização, prioridade, risco e status

        DB-->>Repository: 6. Retorno<br/>id da família
        Repository-->>Service: 7. Retorno<br/>id da família
        Service-->>Controller: 8. Retorno<br/>id da família
        Controller-->>Frontend: 9. 201 Created<br/>id da família e mensagem de sucesso
        Frontend-->>Agente: 10. Exibe confirmação de cadastro

    else Offline sem conexão
        Frontend->>Frontend: 11. salvarLocal(familia)<br/>RN03 - persiste localmente
        Frontend-->>Agente: Confirmação do salvamento local
    end

    opt Conexão restabelecida - sincronização assíncrona
        Frontend->>Controller: 12. POST /familias/sincronizar<br/>cadastros pendentes
        Controller->>Service: 13. syncOfflineFamilies(cadastros)
        loop para cada cadastro
            Service->>Service: 14. validarCadastroOffline()
            Service->>Repository: 15. salvar(familia)
            Repository->>DB: 16. INSERT/UPDATE
            DB-->>Repository: 17. retorno persistencia
            Repository-->>Service: 18. retorno assincrono item
        end
        Service-->>Controller: 19. resumoSincronizacao
        Controller-->>Frontend: 20. HTTP 200 OK<br/>sucessos e falhas
        Frontend-->>Agente: 21. Sincronização concluída
    end
```

<div align="center">
<sup>Fonte: Grupo 5, Faculdade Inteli 2026</sup>
</div>

#### <a name="c3-2-4-2"></a>3.2.4.2 Fluxo 2 - Registrar Perfil de Vulnerabilidade dos Moradores 

&emsp;O CSU02 - Registrar Perfil de Vulnerabilidade dos Moradores é o caso de uso responsável por coletar e validar as informações sociais e de saúde dos moradores vinculados a uma família em área de risco. Esse fluxo é incluído obrigatoriamente no CSU01, pois os dados de vulnerabilidade alimentam o cálculo automático de prioridade de evacuação e permitem identificar perfis como idosos, crianças, gestantes, pessoas com deficiência, acamados e moradores com doenças crônicas.

&emsp;O fluxo se inicia quando o Agente de Campo acessa a etapa de vulnerabilidades durante o cadastro da família e informa os dados de saúde e vulnerabilidade de um morador. O Frontend envia essas informações ao endpoint `POST /familias/{id}/saude`, implementado no `FamilyController`. O Controller valida o formato básico do payload por meio do DTO, delega a regra de negócio ao `FamilyService` e aguarda o retorno assíncrono da persistência. O Service verifica se a pessoa pertence à família, aplica as regras RN06, RN07 e RN11, persiste ou atualiza o perfil de vulnerabilidade no Repository e devolve a família atualizada com a prioridade recalculada.

##### Exceções previstas

&emsp;Caso o payload esteja incompleto ou inválido, o Controller retorna `HTTP 400`. Caso o morador informado não pertença à família, o Service retorna `HTTP 404`. Quando gestante ou lactante são marcadas sem o período correspondente, a validação bloqueia o salvamento conforme RN11.

```mermaid
sequenceDiagram

    actor Agente as Agente de Campo
    participant Frontend as Frontend
    participant Controller as FamilyController
    participant Service as FamilyService
    participant Repository as FamilyRepository
    participant DB as Banco de dados

    Agente->>Frontend: 1. Preencher dados de saude e vulnerabilidade
    Frontend->>Controller: 2. POST /familias/{id}/saude
    Controller->>Controller: 3. validateHealthDto()

    alt payload invalido
        Controller-->>Frontend: 4a. HTTP 400 Bad Request
        Frontend-->>Agente: 5a. Exibir campos pendentes
    else payload valido
        Controller->>Service: 4. registerResidentHealth(idFamilia, dto)
        Service->>Repository: 5. findPersonInFamily(idFamilia, pessoaId)
        Repository->>DB: 6. SELECT pessoa vinculada a familia
        DB-->>Repository: 7. pessoaEncontrada
        Repository-->>Service: 8. retorno assíncrono pessoaEncontrada

        alt pessoa nao encontrada
            Service-->>Controller: 9a. HTTP 404 Pessoa nao encontrada
            Controller-->>Frontend: 10a. HTTP 404 Not Found
            Frontend-->>Agente: 11a. Exibir erro de vinculo
        else pessoa encontrada
            Service->>Service: 9. validarVulnerabilidadeInterna() - RN06 RN07 RN11

            alt gestante ou lactante sem periodo - RN11
                Service-->>Controller: 10a. HTTP 400 dados incompletos
                Controller-->>Frontend: 11a. HTTP 400 Bad Request
                Frontend-->>Agente: 12a. Solicitar periodo obrigatorio
            else dados de saude validos
                Service->>Repository: 10. upsertVulnerability(pessoaId, dto)
                Repository->>DB: 11. INSERT/UPDATE vulnerabilidade
                DB-->>Repository: 12. vulnerabilidadeRegistrada
                Repository-->>Service: 13. retorno assíncrono vulnerabilidade
                Service->>Service: 14. recalcularPrioridadeEvacuacao()
                Service->>Repository: 15. findFamilyAggregateById(idFamilia)
                Repository->>DB: 16. SELECT agregado familiar atualizado
                DB-->>Repository: 17. familiaAtualizada
                Repository-->>Service: 18. retorno assíncrono familia
                Service-->>Controller: 19. vulnerabilidade prioridade familia
                Controller-->>Frontend: 20. HTTP 201 Created
                Frontend-->>Agente: 21. Exibir confirmacao
            end
        end
    end
```

<div align="center">
<sup>Fonte: Grupo 5, Faculdade Inteli 2026</sup>
</div>



#### <a name="c3-2-4-3"></a>3.2.4.3 Fluxo 3 - Anexar Registro Fotográfico da Residência

&emsp;O CSU03 - Anexar Registro Fotográfico da Residência é o caso de uso responsável por registrar evidências visuais da fachada, do entorno e das condições aparentes da moradia durante o cadastro de uma família em área de risco. Esse fluxo é incluído obrigatoriamente no CSU01, pois as imagens complementam os dados socioestruturais, auxiliam a validação posterior pela Defesa Civil e fortalecem o histórico do imóvel para consultas, auditorias e priorização operacional.

&emsp;O fluxo se inicia quando o Agente de Campo acessa a etapa de registro fotográfico durante o cadastro da família. O Frontend permite capturar fotos pela câmera do dispositivo ou selecionar imagens já disponíveis, associando cada arquivo ao cadastro em andamento. Em seguida, o sistema valida se ao menos uma foto foi anexada, prepara os metadados do registro, como identificação da família, data, origem e status de sincronização, e envia as imagens ao `FamilyController`. O Controller delega o processamento ao `FamilyService`, que aplica as regras de negócio relacionadas ao vínculo das fotos e ao funcionamento offline. O Repository persiste os arquivos e seus metadados no banco de dados, garantindo que as fotos fiquem associadas ao cadastro principal da residência.

&emsp;Em campo, o fluxo também considera a possibilidade de ausência de conexão. Nessa situação, conforme RN03, o Frontend armazena localmente as fotos junto ao cadastro completo e marca o registro como pendente. Quando a conexão é restabelecida, a sincronização ocorre pelo endpoint `POST /familias/sincronizar`, que recebe o lote de cadastros pendentes, processa cada item de forma assíncrona e retorna um resumo de sucessos e falhas. Para fotos anexadas a uma família já sincronizada, o endpoint utilizado é `POST /familias/{id}/fotos`.

##### Fluxo alternativo FE01 - nenhuma foto anexada

&emsp;Caso o Agente tente avançar ou salvar o cadastro sem anexar nenhuma foto, o Frontend identifica a ausência do registro fotográfico e bloqueia a conclusão da etapa. O sistema exibe uma mensagem solicitando a captura ou seleção de ao menos uma imagem da residência, mantendo o cadastro em edição até que a pendência seja resolvida. Esse comportamento garante que o CSU03 cumpra sua função dentro do CSU01 e evita a criação de cadastros sem evidência visual obrigatória.

##### Exceções previstas

&emsp;Caso o payload da foto esteja sem `tipo` válido ou sem `url`, o Controller retorna `HTTP 400`. Caso o cadastro informado não possua endereço associado, o Service retorna `HTTP 404`. Na sincronização offline, falhas em um item não cancelam o lote inteiro: o backend retorna `HTTP 200` com o detalhamento de cadastros sincronizados e cadastros rejeitados.

```mermaid
sequenceDiagram

    actor Agente as Agente de Campo
    participant Frontend as Frontend
    participant Controller as FamilyController
    participant Service as FamilyService
    participant Repository as FamilyRepository
    participant DB as Banco de dados

    Agente->>Frontend: 1. Acessar etapa de fotos da residencia
    Frontend-->>Agente: 2. Exibir opcoes de captura ou selecao
    Agente->>Frontend: 3. Anexar fotos da fachada e entorno
    Frontend->>Frontend: 4. validarQuantidadeFotos()

    alt nenhuma foto anexada - FE01
        Frontend-->>Agente: 5a. Bloquear avanco e solicitar ao menos uma foto
    else fotos anexadas
        Frontend->>Frontend: 5. prepararArquivosEMetadados()
    end

    alt online com conexao
        Frontend->>Controller: 6. POST /familias/{id}/fotos
        Controller->>Service: 7. anexarRegistroFotografico(idFamilia, fotos)
        Service->>Service: 8. validarVinculoCadastro()
        Service->>Repository: 9. salvarFotos(idFamilia, fotos)
        Repository->>DB: 10. INSERT fotos vinculadas a familia
        DB-->>Repository: 11. fotosRegistradas
        Repository-->>Service: 12. retornoFotosSalvas
        Service-->>Controller: 13. registroFotograficoVinculado
        Controller-->>Frontend: 14. HTTP 201 Created
        Frontend-->>Agente: 15. Exibir confirmacao de vinculo
    else offline sem conexao - RN03
        Frontend->>Frontend: 6a. salvarLocal(fotos, metadados)
        Frontend-->>Agente: 7a. Informar sincronizacao pendente
    end

    opt conexao restabelecida - sincronizacao assíncrona
        Frontend->>Controller: 16. POST /familias/sincronizar
        Controller->>Controller: 17. validateSyncFamiliesDto()
        Controller->>Service: 18. syncOfflineFamilies(cadastros)
        loop para cada cadastro pendente
            Service->>Service: 19. validarCadastroOffline()
            Service->>Repository: 20. createFamilyAggregate(cadastro com fotos)
            Repository->>DB: 21. INSERT agregado e fotos
            DB-->>Repository: 22. cadastroSincronizado
            Repository-->>Service: 23. retorno assíncrono item
        end
        Service-->>Controller: 24. resumoSincronizacao
        Controller-->>Frontend: 25. HTTP 200 OK com sucessos e falhas
        Frontend->>Frontend: 26. atualizarStatusLocal()
        Frontend-->>Agente: 27. Exibir sincronizacao concluida
    end
```
<div align="center">
<sup>Fonte: Grupo 5, Faculdade Inteli 2026</sup>
</div>



#### <a name="c3-2-4-4"></a>3.2.4.4 Fluxo 4 - Consultar Histórico de Família Cadastrada

&emsp;O CSU04 - Consultar Histórico de Família Cadastrada é o caso de uso responsável por permitir que o Agente de Campo, Analista ou Gestor consulte um cadastro já registrado no sistema e visualize seus dados completos. Esse fluxo é importante para a operação da Defesa Civil porque concentra as informações da família, dos moradores, da residência, das fotos, da localização, das vulnerabilidades e do histórico de alterações realizadas ao longo do tempo.

&emsp;O fluxo se inicia quando o usuário informa um critério de busca, como nome do responsável familiar, bairro, setor de risco, vulnerabilidade ou prioridade. O Frontend envia a solicitação ao endpoint `GET /familias/busca`, que retorna uma lista resumida de cadastros compatíveis. Após o usuário selecionar um registro, o Frontend consulta `GET /familias/{id}` para carregar os dados completos e, em seguida, `GET /familias/{id}/historico` para exibir as alterações registradas. A consulta de histórico passa pela validação de perfil prevista na RN10 e a exibição preserva a rastreabilidade definida pela RN09.

&emsp;Após localizar a família, o Service recupera o agregado familiar e solicita o histórico ao Repository. Os retornos das consultas são assíncronos: primeiro a lista filtrada, depois o detalhe completo e, por fim, a linha do tempo de alterações. O Frontend organiza essas respostas em uma tela de detalhe, exibindo dados cadastrais, moradores, vulnerabilidades, fotos, animais, situação da moradia e histórico.

##### Fluxo alternativo FA01 - ações a partir da consulta

&emsp;A partir da visualização do histórico, o usuário com permissão adequada pode acionar ações estendidas. Caso selecione a opção de edição, o sistema direciona para o CSU07 - Editar Cadastro Existente, respeitando as permissões definidas pela RN10. Caso selecione a opção de inativação, o sistema direciona para o CSU11 - Inativar Cadastro, preservando os dados e o histórico conforme RN09. Se o perfil do usuário não possuir autorização para a ação escolhida, o Frontend bloqueia a opção ou o backend retorna acesso negado.

##### Exceções previstas

&emsp;Caso a busca não encontre resultados, o endpoint retorna `HTTP 200` com lista vazia. Caso o identificador selecionado não exista, `GET /familias/{id}` ou `GET /familias/{id}/historico` retornam `HTTP 404`. Caso o perfil não tenha permissão para consultar histórico, o backend retorna `HTTP 403`.

```mermaid
sequenceDiagram
    actor Usuario as Usuario
    participant Frontend as Frontend
    participant Controller as FamilyController
    participant Service as FamilyService
    participant Repository as FamilyRepository
    participant DB as Banco de dados

    Usuario->>Frontend: 1. Informar criterio de busca
    Frontend->>Controller: 2. GET /familias/busca
    Controller->>Service: 3. searchFamilies(filtros, perfil)
    Service->>Repository: 4. searchFamilyAggregates(filtros)
    Repository->>DB: 5. SELECT familias com filtros
    DB-->>Repository: 6. listaFiltrada
    Repository-->>Service: 7. retorno assíncrono lista
    Service->>Service: 8. ordenarPorPrioridade()
    Service-->>Controller: 9. resultadoBusca
    Controller-->>Frontend: 10. HTTP 200 OK

    alt lista vazia
        Frontend-->>Usuario: 11a. Exibir ausencia de resultados
    else usuario seleciona cadastro
        Usuario->>Frontend: 11. Selecionar cadastro
        Frontend->>Controller: 12. GET /familias/{id}
        Controller->>Service: 13. getFamilyDetails(id)
        Service->>Repository: 14. findFamilyAggregateById(id)
        Repository->>DB: 15. SELECT agregado familiar
        DB-->>Repository: 16. dadosCompletos
        Repository-->>Service: 17. retorno assíncrono agregado

        alt cadastro nao encontrado
            Service-->>Controller: 18a. HTTP 404 Familia nao encontrada
            Controller-->>Frontend: 19a. HTTP 404 Not Found
            Frontend-->>Usuario: 20a. Exibir cadastro inexistente
        else cadastro encontrado
            Service-->>Controller: 18. familia
            Controller-->>Frontend: 19. HTTP 200 OK

            Frontend->>Controller: 20. GET /familias/{id}/historico
            Controller->>Service: 21. getFamilyHistory(id, perfil)
            Service->>Service: 22. assertCanEdit() - RN10

            alt acesso negado ao historico
                Service-->>Controller: 23a. HTTP 403 Forbidden
                Controller-->>Frontend: 24a. HTTP 403 Forbidden
                Frontend-->>Usuario: 25a. Exibir restricao de acesso
            else acesso permitido
                Service->>Repository: 23. findHistoryByFamilyId(id)
                Repository->>DB: 24. SELECT historico_alteracao
                DB-->>Repository: 25. historicoAlteracoes
                Repository-->>Service: 26. retorno assíncrono historico
                Service->>Service: 27. prepararLinhaDoTempo() - RN09
                Service-->>Controller: 28. historicoAlteracao
                Controller-->>Frontend: 29. HTTP 200 OK
                Frontend->>Frontend: 30. renderizarDetalhesEHistorico()
                Frontend-->>Usuario: 31. Exibir dados completos e historico
            end
        end
    end

    opt FA01 - acionar edicao CSU07
        Usuario->>Frontend: 32. Selecionar editar cadastro
        Frontend-->>Usuario: 33. Abrir fluxo CSU07
    end

    opt FA01 - acionar inativacao CSU11
        Usuario->>Frontend: 34. Selecionar inativar cadastro
        Frontend-->>Usuario: 35. Abrir fluxo CSU11
    end
```
<div align="center">
<sup>Fonte: Grupo 5, Faculdade Inteli 2026</sup>
</div>


#### <a name="c3-2-4-5"></a>3.2.4.5 Fluxo 5 - Registrar Dados de Animais Domésticos

&emsp;O CSU05 - Registrar Dados de Animais Domésticos é o caso de uso responsável por registrar os animais existentes na residência durante o cadastro da família. Esse fluxo estende o CSU01 de forma opcional, sendo acionado quando a família informa possuir animais domésticos. As informações coletadas apoiam o planejamento de resgate e acolhimento em situações de evacuação, permitindo que a Defesa Civil saiba previamente a espécie, a quantidade e observações relevantes sobre os animais vinculados à moradia.

&emsp;O fluxo principal se inicia quando o Agente de Campo acessa a etapa de animais no cadastro e informa a espécie, a quantidade e eventuais observações, como necessidade de transporte específico, animal de grande porte, animal agressivo ou condição especial de cuidado. O Frontend envia os dados ao `FamilyController`, que delega a validação ao `FamilyService`. A camada Service aplica a RN16, verificando se a espécie foi especificada antes de permitir a persistência do registro. Em seguida, o `FamilyRepository` grava os dados no banco de dados, vinculando os animais ao cadastro da família e à moradia correspondente.

&emsp;Caso o Agente informe quantidade ou observações, mas não especifique a espécie do animal, o sistema bloqueia o salvamento e solicita o preenchimento do campo obrigatório. Dessa forma, o registro permanece incompleto até que a espécie seja indicada, garantindo que os dados tenham utilidade operacional para a logística de resgate.

##### Exceções previstas

&emsp;Caso o corpo da requisição não envie `animais` como array, o Controller retorna `HTTP 400`. Caso algum item não informe `especie`, o Service retorna `HTTP 400` conforme RN16. Caso o cadastro esteja inativo, o Service retorna `HTTP 403`, impedindo novos vínculos.

```mermaid
sequenceDiagram
    actor Agente as Agente de Campo
    participant Frontend as Frontend
    participant Controller as FamilyController
    participant Service as FamilyService
    participant Repository as FamilyRepository
    participant DB as Banco de dados

    Agente->>Frontend: 1. Acessar etapa de animais
    Frontend-->>Agente: 2. Exibir formulario de animais
    Agente->>Frontend: 3. Informar especie quantidade e observacoes
    Frontend->>Controller: 4. POST /familias/{id}/animais
    Controller->>Service: 5. registrarAnimais(idFamilia, dados)
    Service->>Service: 6. validarEspecieObrigatoria()

    alt especie nao informada - RN16
        Service-->>Controller: 7a. especieObrigatoria
        Controller-->>Frontend: 8a. HTTP 400 Bad Request
        Frontend-->>Agente: 9a. Solicitar preenchimento da especie
    else especie informada - RN16
        Service->>Service: 7. validarQuantidadeEObservacoes()
        Service->>Repository: 8. salvarAnimais(idFamilia, animais)
        Repository->>DB: 9. INSERT animais vinculados a familia
        DB-->>Repository: 10. animaisRegistrados
        Repository-->>Service: 11. retornoAnimaisSalvos
        Service-->>Controller: 12. animaisVinculadosAoCadastro
        Controller-->>Frontend: 13. HTTP 201 Created
        Frontend-->>Agente: 14. Exibir confirmacao de registro
    end

    opt cadastro inativo
        Service-->>Controller: 15a. HTTP 403 cadastro inativo
        Controller-->>Frontend: 16a. HTTP 403 Forbidden
        Frontend-->>Agente: 17a. Informar bloqueio de animais
    end
```
<div align="center">
<sup>Fonte: Grupo 5, Faculdade Inteli 2026</sup>
</div>

#### <a name="c3-2-4-6"></a>3.2.4.6 Fluxo 6 - Registrar Caracterização do Imóvel e Sinais de Risco

O CSU06 - Registrar Caracterização do Imóvel e Sinais de Risco permite que o Agente de Campo registre informações estruturais do imóvel e classifique o grau de risco entre R1 e R4. O caso de uso está incluído no CSU01 (Cadastrar Família) e possui como pré-condição a execução do cadastro familiar. Como pós-condição, o sistema registra o grau de risco e integra essas informações ao cálculo de priorização operacional, conforme a RN07.

 O fluxo inicia quando o agente informa sinais observados no imóvel, setor ou área de risco, grau de risco e, opcionalmente, foto do sinal identificado. O FrontEnd envia `POST /imoveis/{id}/sinais-risco` ao `FamilyController`, endpoint implementado no backend para RF016. O Controller delega ao `FamilyService` por meio de `registerRiskSigns(id, dados)`. O Service atualiza a avaliação de risco no Repository e, quando houver foto, reutiliza internamente a rotina `addPhoto()` para salvar a imagem como `sinal_risco`. Os retornos de atualização da avaliação e de gravação da foto são assíncronos e, ao final, o Service devolve a família atualizada.

##### Fluxo alternativo setor não informado (FE01)

 Caso o setor ou área de risco não seja informado, o Frontend bloqueia o avanço antes do envio ou o backend retorna `HTTP 400` quando o payload estiver inválido. Caso o identificador do imóvel/família não exista, o Service retorna `HTTP 404`. Se a foto opcional estiver sem `tipo` ou `url`, a validação do DTO de foto também retorna `HTTP 400`.

```mermaid
sequenceDiagram
    autonumber

    actor A as Agente de Campo

    participant FE as Frontend aplicacao web
    participant FC as FamilyController
    participant FS as FamilyService
    participant FR as FamilyRepository
    participant DB as Banco de Dados

    Note over A,DB: include CSU01 - Cadastro de familia em execucao

    A->>FE: 1. informar sinais de risco observados
    A->>FE: 2. selecionar setor area e grau de risco R1-R4

    alt FE01 - setor nao preenchido
        A->>FE: tentar avancar sem preencher setor
        activate FE

        FE->>FE: validar campo obrigatorio()

        FE-->>A: destacar campo e bloquear avanco

        deactivate FE

        A->>FE: informar setor e retomar fluxo principal
    end

    activate FE
    FE->>FC: 3. POST /imoveis/{id}/sinais-risco
    activate FC

    FC->>FS: 4. registerRiskSigns(id, dados)
    activate FS

    FS->>FS: validarPayloadSinaisRisco()

    FS->>FS: integrarGrauRiscoNaPrioridade() - RN07

    FS->>FR: 5. upsertRiskAssessment(id, avaliacaoRisco)
    activate FR

    FR->>DB: INSERT/UPDATE avaliacao_risco
    activate DB

    DB-->>FR: confirmacao persistencia
    deactivate DB

    FR-->>FS: retorno assincrono avaliacao
    deactivate FR

    opt foto de sinal de risco enviada
        FS->>FS: addPhoto(id, foto sinal_risco)
        FS->>FR: insertPhoto(enderecoId, foto)
        FR->>DB: INSERT foto sinal_risco
        DB-->>FR: fotoRegistrada
        FR-->>FS: retorno assincrono foto
    end

    FS->>FR: 6. findFamilyAggregateById(id)
    FR->>DB: SELECT familia atualizada
    DB-->>FR: familiaAtualizada
    FR-->>FS: retorno assincrono familia
    FS-->>FC: familiaAtualizada
    deactivate FS

    FC-->>FE: 7. HTTP 201 Created
    deactivate FC

    FE-->>A: 8. exibir confirmacao de sinais de risco
    deactivate FE

    Note over A,DB: Pos-condicoes: grau de risco registrado e integrado a prioridade

```

O CSU06 demonstra a integração entre avaliação estrutural do imóvel e priorização operacional das famílias em situação de risco. O fluxo evidencia a arquitetura em camadas do sistema — Frontend → Controller → Service → Repository → Banco de Dados — garantindo separação de responsabilidades e centralização das regras de negócio na camada de serviço.



#### <a name="c3-2-4-7"></a>3.2.4.7 Fluxo 7 - Editar Cadastro Existente

&emsp;O CSU07 - Editar Cadastro Existente é o caso de uso responsável por permitir que o Gestor da Defesa Civil atualize os dados de um cadastro de família já registrado no sistema. Ele foi escolhido por ser essencial para manter a integridade e a atualidade das informações operacionais, garantindo que decisões de evacuação e priorização sejam tomadas com base em dados verídicos. O caso de uso estende o CSU04 (consulta de cadastros) e exige como pré-condições que o cadastro tenha sido previamente localizado e que o usuário possua permissão de edição (RN10). Como pós-condição, produz um registro do histórico de alterações para fins de auditoria, com data, hora e responsável (RF017).

&emsp;O fluxo se inicia quando o usuário aciona a edição e altera os campos. O FrontEnd dispara `PUT /familias/{id}` ao `FamilyController` com os dados atualizados. O Controller delega ao `FamilyService` via `validarPermissãoEdicao(id)`, aplicando a RN10 (controle de acesso por perfil). O Service consulta o `FamilyRepository` via `consultarStatusCadastro(id)`, que executa `SELECT status` no banco. O banco retorna `statusCadastro` ao Repository, que devolve `cadastroEncontrado` ao Service. O Service executa a auto-chamada `validarAlteracoes()` aplicando RN08 e RN09, e em seguida chama `atualizarFamilia(dados)` no Repository, que executa o `UPDATE familia` no banco. Após a `confirmacaoAtualizacao`, o Repository retorna `dadosAtualizados` ao Service, que executa a auto-chamada `registrarHistorico()` e dispara o `INSERT historico_edicao` (RF017) com data, hora e responsável. O banco confirma com `historicoRegistrado`, o Service responde `auditoriaConcluida` ao Controller, que devolve `cadastroAtualizado` ao FrontEnd com `HTTP 200 OK`. O usuário visualiza a confirmação da atualização.

##### Fluxo alternativo cadastro inativo (FE01)

&emsp;Caso o cadastro consultado esteja inativo, o `FamilyService` sinaliza `edicaoNaoPermitida` ao Controller, que responde ao FrontEnd com `HTTP 403` indicando edição bloqueada. O FrontEnd desabilita a opção de edição para o usuário, conforme FE01 do CSU07.

##### Exceções previstas

&emsp;Caso o usuário não possua permissão de edição, o Service retorna `HTTP 403`. Caso o cadastro não exista, retorna `HTTP 404`. Caso a alteração precise registrar histórico e não seja informado `idProfissional`, o Service retorna `HTTP 400`, pois a auditoria depende da identificação do responsável.

<div align="center">
<sup>Fonte: Grupo 5, Faculdade Inteli 2026</sup>
</div>

```mermaid
sequenceDiagram

    actor Gestor as Gestor
    participant Frontend as Frontend
    participant Controller as FamilyController
    participant Service as FamilyService
    participant Repository as FamilyRepository
    participant DB as Banco de dados


    Gestor->>Frontend: 1. Editar cadastro
    Frontend->>Controller: 2. PUT /familias/{id}<br/>dados atualizados
    Controller->>Service: 3. validarPermissaoEdicao(id)


    Note over Controller,Service: RN10 - Validar permissão de edição


    Service->>Service: 4. assertCanEdit() - RN10
    Service->>Repository: 5. consultarStatusCadastro(id)
    Repository->>DB: 6. SELECT status
    DB-->>Repository: 7. statusCadastro
    Repository-->>Service: 8. retorno assincrono status


    alt cadastro ativo
        Service->>Service: 9. validarAlteracoes()
        Service->>Repository: 10. atualizarFamilia(dados)
        Repository->>DB: 11. UPDATE familia
        DB-->>Repository: 12. confirmacaoAtualizacao
        Repository-->>Service: 13. retorno assincrono dadosAtualizados


        Service->>Service: 14. montarHistoricoAlteracoes() - RN08 RN09
        Service->>Repository: 15. INSERT historico_edicao
        Repository-->>Service: 16. retorno assincrono historico


        Service-->>Controller: 17. cadastroAtualizado e historico
        Controller-->>Frontend: 18. HTTP 200 OK
        Frontend-->>Gestor: 19. Exibir confirmação de atualização


    else cadastro inativo
        Service-->>Controller: 9a. edicaoNaoPermitida
        Controller-->>Frontend: 10a. HTTP 403 - edição bloqueada
        Frontend-->>Gestor: 11a. Opção de edição desabilitada
    end
```



&emsp;Os três fluxos modelados nesta seção: Fluxo 1 (Cadastrar Família), Fluxo 2 (Filtrar Famílias por Vulnerabilidade e Prioridade) e Fluxo 3 (Editar Cadastro Existente) cobrem o ciclo completo de vida dos dados cadastrais no GeoRisco: criação, consulta e manutenção.

&emsp;Em conjunto, os diagramas evidenciam a aplicação consistente da arquitetura em camadas adotada pelo projeto — Frontend → Controller → Service → Repository → Banco de Dados com clara separação de responsabilidades e aplicação das regras de negócio na camada apropriada. A modelagem serviu não apenas como artefato de documentação, mas como ferramenta de validação arquitetural, permitindo alinhar a equipe quanto ao comportamento esperado do sistema antes da implementação.

<div align="center">
<sup>Fonte: Grupo 5, Faculdade Inteli 2026</sup>
</div>


#### <a name="c3-2-4-8"></a>3.2.4.8 Fluxo 8 - Filtrar Cadastros por Critérios Operacionais

&emsp;O CSU08 é o caso de uso responsável por permitir que o Gestor da Defesa Civil filtre os cadastros de famílias registrados no sistema com base em critérios operacionais: área geográfica, nível de risco, vulnerabilidade e prioridade. Ele foi escolhido por ser a base obrigatória para o CSU10 e ponto de extensão do CSU09, sendo central para a tomada de decisão operacional da Defesa Civil.
&emsp;O fluxo se inicia quando o Gestor define os critérios no painel de filtros. O FrontEnd dispara `GET /familias/busca` ao `FamilyController`, que repassa ao `FamilyService` via `buscarFamilia(filtros)`. O Service delega ao `FamilyRepository` via `consultarFamilia(filtros)`, que executa o `SELECT` no banco e devolve a lista encontrada. De volta ao Service, é executada a auto-chamada `aplicarRN15()`, agrupando os registros por residência e calculando moradores e perfis prioritários por ponto. O resultado sobe pela cadeia, o FrontEnd recebe `HTTP 200 OK` e executa `renderizarMapa(resultado)` internamente. O Gestor visualiza o mapa agrupado com os resultados prioritários.

##### Extensão opcional CSU09 (Visualizar Dados Georreferenciados no Mapa)

&emsp;O Gestor aciona a visualização. O FrontEnd dispara `GET /familias/mapa`, o Controller delega ao Service via `buscarPontosGeo()`, que consulta o Repository com `SELECT coords`. As coordenadas retornam pela cadeia. Repository devolve retorno coords ao Service, que repassa ao Controller via retorno coords, que responde ao FrontEnd com `HTTP 200 OK`. Cadastros sem GPS são sinalizados como alertas laterais (FE01).

##### Extensão opcional CSU10 (Gerar Relatório Consolidado)

&emsp;O Gestor aciona a exportação. O FrontEnd dispara `GET /relatorios/exportar`, o `RelatorioController` delega ao `RelatorioService` via `generateReportCsv(filtros, perfil)`, que valida RN10 e consulta o `RelatorioRepository`. O banco retorna os dados, o Repository devolve ao Service de forma assíncrona, o Service gera o CSV e repassa ao Controller. O FrontEnd recebe `HTTP 200 OK` com o arquivo e apresenta o download.

##### Fluxo alternativo sem resultados (FA01)

&emsp;O banco retorna lista vazia. O Service sinaliza `nenhumResultado()`, o Controller responde com `consultaVazia()` e devolve `HTTP 200` com lista vazia. O FrontEnd exibe ao Gestor a mensagem de ausência de resultado com sugestão de ampliar os critérios de busca.

##### Exceções previstas

&emsp;A busca operacional retorna `HTTP 200` mesmo sem resultados, com lista vazia. A extensão de relatório usa `GET /relatorios/exportar` e pode retornar `HTTP 403` caso o perfil não seja gestor ou analista, conforme RN10. A extensão de mapa mantém registros sem coordenadas como alertas, sem interromper a resposta.


```mermaid
sequenceDiagram

    actor Gestor as Gestor
    participant Frontend as FrontEnd
    participant Controller as FamilyController
    participant Service as FamilyService
    participant Repository as FamilyRepository
    participant ReportController as RelatorioController
    participant ReportService as RelatorioService
    participant ReportRepository as RelatorioRepository
    participant DB as Banco de dados

    Gestor->>Frontend: 1. Selecionar filtros<br/>área, risco, vulnerabilidade, prioridade etc.
    Frontend->>Controller: 2. GET /familias/busca<br/>filtros
    Controller->>Service: 3. buscarFamilia(filtros)
    Service->>Repository: 4. consultarFamilia(filtros)
    Repository->>DB: 5. SELECT familias<br/>com filtros
    DB-->>Repository: 6. lista de familias
    Repository-->>Service: 7. dadosFiltrados

    Service->>Service: 8. aplicar RN15
    Service-->>Controller: 9. resultadoBusca(familias + prioridade)
    Controller-->>Frontend: 10. HTTP 200 OK<br/>dados filtrados
    Frontend->>Frontend: 11. renderizarMapa(resultado)
    Frontend-->>Gestor: 12. Exibe mapa agrupado<br/>e resultados prioritários

    rect rgb(230, 245, 230)
        Note over Gestor,DB: CSU10 - Gerar relatorio consolidado

        Gestor->>Frontend: 13. Acionar exportação de relatório
        Frontend->>ReportController: 14. GET /relatorios/exportar
        ReportController->>ReportService: 15. generateReportCsv(filtros, perfil)
        ReportService->>ReportService: 16. assertCanExport() - RN10
        ReportService->>ReportRepository: 17. consultarDadosRelatorio(filtros)
        ReportRepository->>DB: 18. SELECT dados com filtros
        DB-->>ReportRepository: 19. dados
        ReportRepository-->>ReportService: 20. retorno assincrono dados
        ReportService->>ReportService: 21. gerarCsv()
        ReportService-->>ReportController: 22. arquivo CSV
        ReportController-->>Frontend: 23. HTTP 200 OK
        Frontend-->>Gestor: 24. Exibe download do relatorio
    end

    alt sem resultados
        Gestor->>Frontend: 23. Selecionar filtros restritivos
        Frontend->>Controller: 24. GET /familias/busca<br/>filtros restritivos
        Controller->>Service: 25. buscarFamilia(filtros)
        Service->>Repository: 26. consultarFamilias(filtros)
        Repository->>DB: 27. SELECT familias<br/>com filtros
        DB-->>Repository: 28. lista vazia
        Repository-->>Service: 29. nenhumResultado
        Service-->>Controller: 30. consultaVazia
        Controller-->>Frontend: 31. HTTP 200 OK + lista vazia
        Frontend-->>Gestor: 32. Informar ausência de resultado<br/>e sugerir ajuste nos filtros
    end
```


#### <a name="c3-2-4-9"></a>3.2.4.9 Fluxo 9 - Gerar Relatório Consolidado

&emsp;O CSU09 - Visualizar Dados Georreferenciados em Mapa permite que o Gestor visualize os cadastros filtrados em um mapa operacional. O endpoint implementado para esse fluxo é `GET /familias/mapa`, exposto pelo `FamilyController`. O Service consulta os pontos georreferenciados, agrupa os dados por residência conforme RN15 e devolve também uma lista de alertas para cadastros sem coordenadas.

##### Exceções previstas

&emsp;Cadastros sem coordenadas não impedem a renderização do mapa. Eles são retornados em `alertas.semCoordenadas` para revisão posterior. Caso nenhum ponto possua coordenada, o endpoint ainda retorna `HTTP 200`, com `totalPontos` igual a zero e a lista de alertas preenchida.

```mermaid
sequenceDiagram
    actor Gestor as Gestor
    participant Frontend as Frontend
    participant Controller as FamilyController
    participant Service as FamilyService
    participant Repository as FamilyRepository
    participant DB as Banco de dados

    Gestor->>Frontend: 1. Acionar visualizacao em mapa
    Frontend->>Controller: 2. GET /familias/mapa
    Controller->>Service: 3. getGroupedMapPoints(filtros)
    Service->>Repository: 4. findMapPoints(filtros)
    Repository->>DB: 5. SELECT familias com coordenadas e filtros
    DB-->>Repository: 6. registrosMapa
    Repository-->>Service: 7. retorno assincrono registros
    Service->>Service: 8. agruparMarcadoresPorResidencia() - RN15
    Service->>Service: 9. separarAlertasSemCoordenadas()
    Service-->>Controller: 10. pontos e alertas
    Controller-->>Frontend: 11. HTTP 200 OK

    alt existem pontos com coordenadas
        Frontend->>Frontend: 12. renderizarMapa(pontos)
        Frontend-->>Gestor: 13. Exibir mapa e pontos agrupados
    else nenhum ponto com coordenada
        Frontend-->>Gestor: 12a. Exibir alertas sem coordenadas
    end
```


#### <a name="c3-2-4-10"></a>3.2.4.10 Fluxo 10 - Gerar Relatório Consolidado

&emsp;O CSU10 - Gerar Relatório Consolidado permite que o Gestor ou Analista exporte dados quantitativos consolidados em CSV a partir dos filtros operacionais. O endpoint implementado é `GET /relatorios/exportar`, exposto pelo `RelatorioController`. O Service aplica a RN10 por meio da validação de perfil, consulta os dados filtrados no Repository e gera o conteúdo CSV de forma assíncrona antes de devolver o arquivo na resposta HTTP.

##### Exceções previstas

&emsp;Caso o perfil seja `agente_campo`, o Service retorna `HTTP 403`, pois a exportação é restrita a gestores e analistas. Como a implementação atual exporta CSV, não há seleção de formato no endpoint; filtros inválidos ou ausentes são tratados como filtros vazios, mantendo a resposta em CSV.

```mermaid
sequenceDiagram
    actor Usuario as Gestor ou Analista
    participant Frontend as Frontend
    participant Controller as RelatorioController
    participant Service as RelatorioService
    participant Repository as RelatorioRepository
    participant DB as Banco de dados

    Usuario->>Frontend: 1. Acionar exportacao CSV
    Frontend->>Controller: 2. GET /relatorios/exportar
    Controller->>Service: 3. generateReportCsv(filtros, perfil)
    Service->>Service: 4. assertCanExport() - RN10

    alt perfil sem permissao
        Service-->>Controller: 5a. HTTP 403 Forbidden
        Controller-->>Frontend: 6a. HTTP 403 Forbidden
        Frontend-->>Usuario: 7a. Exibir acesso negado
    else perfil autorizado
        Service->>Repository: 5. consultarDadosRelatorio(filtros)
        Repository->>DB: 6. SELECT familias filtradas
        DB-->>Repository: 7. dadosRelatorio
        Repository-->>Service: 8. retorno assincrono dados
        Service->>Service: 9. gerarArquivoCsv()
        Service-->>Controller: 10. csv
        Controller-->>Frontend: 11. HTTP 200 OK text/csv
        Frontend-->>Usuario: 12. Disponibilizar download
    end
```


#### <a name="c3-2-4-11"></a>3.2.4.11 Fluxo 11 - Inativar Cadastro

 O CSU11 - Inativar Cadastro permite que o Gestor da Defesa Civil altere o status de um cadastro para inativo, preservando todo o histórico da família no sistema. O caso de uso estende o CSU04 (Consultar Cadastro) e possui como pré-condição a localização de um cadastro ativo. Como pós-condição, o cadastro torna-se oculto nas buscas padrão, permanecendo armazenado no banco de dados conforme a RN09.

 O fluxo inicia quando o gestor aciona a opção de inativação na tela de consulta. O FrontEnd solicita confirmação da operação e, após a confirmação do usuário, envia `PUT /familias/{id}/inativar` ao `FamilyController`, endpoint implementado no backend. O Controller delega a requisição ao `FamilyService` por meio de `inactivateFamily(id, actor, motivo)`, aplicando a RN10 relacionada ao controle de acesso. O Service consulta o status do cadastro, valida se ainda está ativo, atualiza a moradia para `inativo` e registra o histórico da inativação. O retorno da atualização e do registro de histórico é assíncrono, e a resposta final devolve a família atualizada e o histórico gerado.



```mermaid
sequenceDiagram
    autonumber

    actor G as Gestor da Defesa Civil

    participant FE as Frontend aplicacao web
    participant FC as FamilyController
    participant FS as FamilyService
    participant FR as FamilyRepository
    participant DB as Banco de Dados

    Note over G,DB: extend CSU04 - Cadastro ativo localizado

    G->>FE: 1. acionar inativacao do cadastro

    FE-->>G: 2. solicitar confirmacao da operacao

    G->>FE: 3. confirmar inativacao

    FE->>FC: 4. PUT /familias/{id}/inativar

    FC->>FS: 5. inactivateFamily(id, actor, motivo) - RN10

    FS->>FR: 6. consultarStatusCadastro(id)

    FR->>DB: SELECT status FROM familia

    DB-->>FR: statusCadastro

    FR-->>FS: cadastroAtivo

    alt perfil sem permissao
        FS-->>FC: 7a. HTTP 403 Forbidden
        FC-->>FE: 8a. HTTP 403 Forbidden
        FE-->>G: 9a. Exibir acesso negado
    else cadastro ja inativo
        FS-->>FC: 7b. HTTP 409 Conflict
        FC-->>FE: 8b. HTTP 409 Conflict
        FE-->>G: 9b. Informar cadastro ja inativo
    else cadastro ativo
        FS->>FS: validarInativacao() - RN08 / RN09

        FS->>FR: 7. updateMoradiaStatus(id, inativo)

        FR->>DB: UPDATE moradia SET status='inativo'

        DB-->>FR: confirmacaoAtualizacao

        FR-->>FS: retorno assincrono cadastroInativado

        FS->>FR: 8. insertHistory(inativacao)

        FR->>DB: INSERT historico_alteracao

        DB-->>FR: historicoRegistrado

        FR-->>FS: retorno assincrono auditoria

        FS->>FR: 9. findFamilyAggregateById(id)
        FR->>DB: SELECT familia atualizada
        DB-->>FR: familiaAtualizada
        FR-->>FS: retorno assincrono familia
        FS-->>FC: familia e historicoAlteracao

        FC-->>FE: 10. HTTP 200 OK

        FE-->>G: 11. exibir confirmacao de inativacao
    end

    Note over G,DB: Pos-condicoes: cadastro inativo e historico preservado

```

Fluxo alternativo cadastro já inativo (FE01)

 Caso o cadastro selecionado já esteja inativo, o FamilyService retorna cadastroInativo ao Controller durante a validação da operação. O Controller responde ao FrontEnd com HTTP 409 Conflict, e o sistema exibe uma mensagem informando que o cadastro já se encontra inativo.
 O CSU11 complementa o controle operacional do GeoRisco ao permitir a desativação lógica de cadastros sem perda de histórico, garantindo rastreabilidade e integridade das informações. O diagrama evidencia a arquitetura em camadas do sistema — Frontend → Controller → Service → Repository → Banco de Dados — com separação clara de responsabilidades e centralização das regras de negócio na camada de serviço.

### <a name="c3-2-5"></a>3.2.5. Padrões de Projeto Aplicados 

No desenvolvimento do backend do GeoRisco, foram adotados padrões de projeto com o objetivo de organizar a estrutura da aplicação, separar responsabilidades e facilitar a manutenção do código. A API foi construída em Node.js com TypeScript e Express, seguindo uma arquitetura em camadas composta por `routes`, `controllers`, `services`, `repositories`, `dtos`, `middlewares`, `config` e `database`.

O principal padrão adotado foi a **Arquitetura em Camadas**, que separa o fluxo da aplicação de acordo com a responsabilidade de cada parte do sistema. As requisições entram pelas rotas, são encaminhadas aos controllers, processadas pelos services e, quando necessário, acessam o banco de dados por meio dos repositories. Essa organização foi necessária porque o GeoRisco possui regras de negócio relevantes, como cálculo de prioridade de evacuação, controle de permissões, sincronização offline, validação de cadastros familiares e registro de histórico de alterações.

O **Controller Pattern** foi aplicado na camada de controllers, responsável por receber as requisições HTTP, validar entradas iniciais, chamar os serviços adequados e retornar respostas em JSON. Esse padrão evita que regras de negócio fiquem misturadas com detalhes de requisição e resposta. No contexto do GeoRisco, sua adoção se justifica pela necessidade de manter endpoints como cadastro de famílias, consulta de mapa, atualização de moradores e exportação de relatórios mais simples, organizados e fáceis de manter.

A camada de serviços aplica o padrão **Service Layer**, concentrando as regras de negócio da aplicação. No projeto, essa camada é responsável por operações como validação de permissões por perfil, bloqueio de edição de cadastros inativos, cálculo da prioridade de evacuação, sincronização de cadastros offline e geração de histórico de alterações. A adoção desse padrão se justifica pela necessidade de centralizar regras operacionais da Defesa Civil em uma camada reutilizável e independente da interface HTTP e da persistência no banco.

O **Repository Pattern** foi utilizado para isolar o acesso ao banco de dados Supabase/PostgreSQL. Os repositories concentram operações de leitura, escrita, atualização e busca em tabelas como moradia, endereço, pessoa, vulnerabilidade, fotos e animais. Esse padrão foi adotado porque o sistema possui um modelo relacional com várias entidades conectadas. Centralizar o acesso ao banco reduz o acoplamento, facilita manutenção e evita que consultas ou detalhes do Supabase fiquem espalhados pelos controllers e services.

O padrão **DTO (Data Transfer Object)** foi aplicado para validar, normalizar e transformar os dados recebidos do frontend antes que eles sejam processados pelos services. No GeoRisco, esse padrão é importante porque os cadastros familiares possuem payloads complexos, envolvendo responsável, moradores, endereço, construção, vulnerabilidades, fotos e animais. Os DTOs garantem que essas informações cheguem ao backend em um formato padronizado, reduzindo erros de preenchimento e inconsistências entre frontend e backend.

Também foi utilizado o padrão **Middleware**, comum em aplicações Express, para tratar responsabilidades transversais da API. No projeto, os middlewares são usados para identificação do perfil do usuário, tratamento padronizado de erros, captura de erros assíncronos e resposta para rotas inexistentes. Esse padrão foi necessário para evitar repetição de código e garantir comportamento consistente em todos os endpoints, especialmente em relação à autorização e ao tratamento de falhas.

O projeto utiliza ainda **Factory Functions**, como funções responsáveis por criar a aplicação Express e os grupos de rotas. Essas funções centralizam a montagem da API, tornando a inicialização da aplicação mais organizada e previsível. A adoção desse padrão se justifica pela necessidade de agrupar rotas por domínio, como famílias, relatórios, usuários, território e saúde, sem deixar toda a configuração concentrada em um único arquivo.

Outro padrão identificado é o **Singleton com inicialização tardia**, aplicado na configuração do client do Supabase. A conexão é criada apenas quando necessária e reutilizada nas chamadas seguintes. Essa abordagem evita múltiplas instâncias desnecessárias do client, reduz consumo de recursos e centraliza a configuração de acesso ao banco de dados.

Por fim, há uso de **Data Mapper**, por meio de funções que convertem dados do banco para objetos utilizados pela aplicação e também transformam objetos do domínio em registros compatíveis com as tabelas. Esse padrão é necessário porque o banco segue uma estrutura relacional, enquanto a API trabalha com objetos de domínio, como família, responsável, membros, endereço, vulnerabilidade e prioridade de evacuação.

Em relação aos princípios **SOLID**, o projeto aplica principalmente o **Single Responsibility Principle**, pois cada camada possui uma responsabilidade bem definida: controllers lidam com HTTP, services com regras de negócio, repositories com persistência, DTOs com validação e transformação de dados, e middlewares com comportamentos transversais.

Também há aplicação do **Open/Closed Principle**, já que a estrutura em camadas permite adicionar novos endpoints, filtros ou regras sem alterar profundamente o funcionamento existente. Além disso, o projeto aplica parcialmente o **Dependency Inversion Principle**, pois os controllers dependem dos services e os services dependem dos repositories, evitando acesso direto dos controllers ao banco de dados.

Dessa forma, os padrões adotados contribuem para um backend mais organizado, coeso e preparado para evolução. Essa estrutura atende às necessidades reais do GeoRisco, especialmente por se tratar de um sistema com cadastros complexos, regras de prioridade, controle de perfis, auditoria, sincronização offline e integração com Supabase/PostgreSQL.


## <a name="c3-3"></a>3.3 Wireframes


Nesta subseção, são apresentados os wireframes elaborados para representar a concepção inicial da interface da aplicação. Esses wireframes consistem em representações visuais simplificadas da interface que auxiliam no planejamento da estrutura do sistema, na organização dos elementos em tela e na definição do fluxo de navegação entre as páginas, antes do início do desenvolvimento definitivo. Seu propósito é evidenciar as principais funcionalidades da solução e a forma como as informações estão organizadas visualmente.

A organização visual das interfaces foi concebida com base em um grid responsivo, garantindo consistência entre as versões desktop e mobile, melhor hierarquia das informações e menor sobrecarga cognitiva em cenários de uso crítico. A disposição estratégica de elementos como barra de busca, filtros, listagens, botões de ação e blocos de detalhamento prioriza a escaneabilidade e a eficiência operacional. Os conjuntos de telas apresentados a seguir foram organizados de acordo com as User Stories que implementam, evidenciando como a interface proposta materializa os requisitos funcionais definidos anteriormente.

A seguir, são apresentados os principais fluxos de navegação do sistema, ilustrados por meio dos wireframes desenvolvidos, acompanhadas de suas respectivas descrições nas versões desktop e mobile. Para visualizar o conjunto completo de telas, acesse: [wireframes](https://www.figma.com/design/GA3Uq6pswzdLWKpfna9QvL/WireFrames?node-id=10-12&t=Dnmkv3M7etUqteuz-1).

**Tela de acesso:**
Interface simples e objetiva, desenvolvida para permitir autenticação rápida por meio de código de identificação.

<p align="center"><em>Figura 10 - WireFrame tela de acesso</em></p>

<p align="center">
  <img src="../assets/wireframeAcessoGeral.png" alt="Wireframe Tela de Acesso">
</p>

<p align="center"><sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup></p>


```mermaid
sequenceDiagram
    actor Gestor as Gestor
    participant Frontend as Frontend
    participant Controller as FamilyController
    participant Service as FamilyService
    participant Repository as FamilyRepository
    participant DB as Banco de dados


    Gestor->>Frontend: 1. Editar cadastro
    Frontend->>Controller: 2. PUT /familias/{id}<br/>dados atualizados
    Controller->>Service: 3. validarPermissaoEdicao(id)


    Note over Controller,Service: RN10 - Validar permissão de edição


    Service->>Repository: 4. consultarStatusCadastro(id)
    Repository->>DB: 5. SELECT status
    DB-->>Repository: 6. statusCadastro
    Repository-->>Service: 7. cadastroEncontrado


    alt cadastro ativo
        Service->>Service: 8. validarAlteracoes()
        Service->>Repository: 9. atualizarFamilia(dados)
        Repository->>DB: 10. UPDATE familia
        DB-->>Repository: 11. confirmacaoAtualizacao
        Repository-->>Service: 12. dadosAtualizados


        Service->>Service: 13. registrarHistorico()
        Service->>Repository: 14. INSERT historico_edicao
        Repository-->>Service: 15. historicoRegistrado


        Service-->>Controller: 16. auditoriaConcluida
        Controller-->>Frontend: 17. cadastroAtualizado
        Frontend-->>Gestor: 18. HTTP 200 OK
        Frontend-->>Gestor: 19. Exibir confirmação de atualização


    else cadastro inativo
        Service-->>Controller: 8a. edicaoNaoPermitida
        Controller-->>Frontend: 9a. HTTP 403 - edição bloqueada
        Frontend-->>Gestor: 10a. Opção de edição desabilitada
    end
```




O fluxo principal de navegação foi estruturado para garantir agilidade tanto no uso em campo quanto no ambiente administrativo. O processo se inicia na Tela de Acesso, onde o gestor realiza sua autenticação por meio do código funcional. Após a validação, o usuário é direcionado ao Painel do Gestor ou ao Painel de Cadastro do Agente de campo.

**Painel do Gestor:**

A partir deste painel, o gestor pode utilizar o campo de busca para localizar registros específicos ou acionar o ícone de filtros, que abre um pop-up com opções de filtragem avançada. Ao selecionar um dos cadastros listados, o usuário é direcionado à tela de Detalhes do Cadastro, onde pode visualizar informações completas do núcleo familiar, como foto, etiquetas de prioridade e demais dados associados. Nessa tela, também é possível executar ações administrativas, como editar, arquivar e exportar o registro. Ao retornar ao painel principal, o usuário pode continuar a navegação aplicando novas buscas ou filtros conforme a necessidade.

<p align="center"><em>Figura 11 - WireFrame Painel do Gestor</em></p>


<p align="center">
  <img src="../assets/wireframesGestor.png" alt="Wireframe Painel do Gestor">
</p>

<p align="center"><sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup></p>


**Painel de Controle do Gestor (US04):** Reúne, em uma única visualização, todos os registros coletados em campo. Conta com barra de pesquisa e recursos de filtragem ágil, favorecendo a tomada de decisões em cenários que exigem rapidez.

**Filtros Avançados (US06 e US10):** Ambiente dedicado à segmentação detalhada dos cadastros, possibilitando a aplicação de filtros por perfis de vulnerabilidade (como idosos, gestantes e PCDs) e por áreas classificadas como de risco, servindo também como base para a geração de relatórios operacionais.

**Detalhes do Cadastro:** Tela destinada à visualização completa das informações de cada núcleo familiar, permitindo ações administrativas como edição, exclusão e exportação individual de dados para utilização em planos de contingência.

**Painel de Cadastro Do Agente de Campo:**
A partir deste painel, o agente pode iniciar rapidamente um novo cadastro de família, buscar registros já existentes ou acessar seus cadastros recentes, priorizando agilidade no uso em campo. Diferentemente do painel do gestor, este ambiente é orientado à coleta de dados em campo, priorizando ações rápidas de cadastro e consulta com o mínimo de interação possível.

Ao selecionar a opção de novo cadastro, o agente é conduzido a um formulário em etapas que orienta o preenchimento das informações de localização, composição familiar e registro visual dos riscos observados. Caso opte pela busca ou pelos registros recentes, o usuário é direcionado à tela de Detalhes do Cadastro, onde pode visualizar todas as informações consolidadas da família e, se necessário, realizar edições. Ao retornar ao painel principal, o agente pode continuar a navegação iniciando novos registros ou consultando outros cadastros conforme a demanda da operação.

<p align="center"><em>Figura 12 - WireFrame Painel do Agente</em></p>

<p align="center">
  <img src="../assets/wireframesAgente.png" alt="Wireframe Painel do Agente">
</p>

<p align="center"><sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup></p>


**Painel Principal do Agente (US01):** Reúne, em uma única visualização, as ações essenciais para atuação em campo. Conta com acesso direto ao novo cadastro de família, campo de busca simplificado e listagem de cadastros recentes, favorecendo rapidez na coleta e consulta de dados durante as vistorias.

**Cadastro de Família em Etapas (US02, US03 e US04):** Fluxo guiado em três etapas que orienta o agente no registro completo das informações da residência. Inicia-se pela captura da localização via GPS e dados do responsável, segue para o cadastro da composição familiar e identificação de vulnerabilidades, e finaliza com o registro fotográfico da residência, dos animais e dos sinais de risco observados. Esse modelo progressivo reduz erros de preenchimento e garante padronização na coleta dos dados.

**Detalhes do Cadastro (US05):** Tela destinada à visualização completa das informações do núcleo familiar registrado, apresentando dados da residência, perfil familiar, fotos, histórico de alterações e análise de riscos. Permite ao agente revisar informações coletadas em campo e realizar edições quando necessário, mantendo a rastreabilidade das ações executadas.

O conjunto dessas telas demonstra como o sistema atende simultaneamente às necessidades operacionais do agente em campo e às necessidades analíticas do gestor, garantindo coerência entre coleta, consulta e tomada de decisão.


## <a name="c3-4"></a>3.4. Guia de estilos 

&ensp;Um guia de estilos é um documento fundamental para padronizar os elementos visuais de uma aplicação, funcionando como uma referência compartilhada entre designers, desenvolvedores e demais membros do time. No processo de prototipação e desenvolvimento, essa documentação elimina retrabalhos e ambiguidades, permitindo que a equipe de design parta de decisões preestabelecidas em vez de recriá-las a cada tela, o que assegura a consistência visual ao longo de todo o projeto. Da mesma forma, a equipe de desenvolvimento recebe especificações exatas com valores de cores, espaçamentos e tipografias já definidos, otimizando o tempo de implementação do front-end sem a necessidade de interpretações subjetivas do layout.

&ensp;Como representação prática desse alinhamento, a Figura 21 ilustra o guia de estilos oficial desenvolvido para a plataforma GeoRisco. Este documento reúne de forma estruturada todos os componentes visuais da interface, detalhando as especificações técnicas da aplicação. Nele, estão determinados os códigos hexadecimais das cores primárias e secundárias para estados e feedbacks, a hierarquia de tamanhos da tipografia Inter, as variantes e comportamentos do sistema de botões, além das regras de espaçamento interno (padding), border radius, iconografia funcional e as versões oficiais do logotipo do projeto.

<div align="center">
<sub>Figura 13 - Guia De Estilos GeoRisco</sub>

![Guia de estilos](../assets/guiaDeEstilos.png)
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>


## <a name="c3-5"></a>3.5 Protótipo de alta fidelidade 
&ensp;Nessa seção são apresentadas algumas imagens demonstrativas do protótipo de alta fidelidade desenvolvido, utilizando o Figma para representar visualmente a interface final do sistema. O protótipo contempla telas com identidade visual definida, componentes interativos, navegação entre páginas e organização das funcionalidades principais da plataforma.
&ensp;A seguir, estão algumas imagens demonstrativas do protótipo desenvolvido:

<div align="center">
<sub>Figura 14 - Protótipo Telas de Acesso</sub>

![Tela Acesso](../assets/paginaDeAcesso.png)
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

<div align="center">
<sub>Figura 15 - Protótipo Telas do perfil Gestor</sub>

![Tela Gestor](../assets/protótipoGestor.png)
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

<div align="center">
<sub>Figura 16 - Protótipo Telas do perfil Agente de Campo</sub>

![Tela Agente](../assets/protótipoAgente.png)
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

Link para acesso ao protótipo completo no Figma:
[Protótipo no Figma](https://www.figma.com/design/0AfIjKfGizglP6NoqU8X6N/prot%C3%B3tipo?node-id=0-1&t=QLLYgwGQQwc7zupv-1)

## <a name="c3-6"></a>3.6. Modelagem do banco de dados 

### <a name="c3-6-1"></a>3.6.1. Modelo Entidade-Relacionamento (ER) 

### <a name="c3-6-1-1"></a>3.6.1.1. Introdução da Modelagem
O Modelo Entidade-Relacionamento (MER) estabelece a arquitetura de persistência da aplicação da Defesa Civil. Sua finalidade é mapear os Requisitos Funcionais (RF) e Regras de Negócio (RN) em um esquema relacional íntegro e escalável. O modelo suporta funcionalidades críticas como o georreferenciamento, a sincronização de dados offline e o processamento de algoritmos para priorização de evacuação.



<div align="center">
<sub>Figura 17 - Modelo de Entidade - Relacionamento (MER)</sub>
<img src="./assets/mer1.png"  width="700">

<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

<div align="center">
<sub>Figura 18 - Modelo de Entidade - Relacionamento (MER)</sub>
<img src="./assets/mer2.png"  width="700">

<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

<div align="center">
<sub>Figura 19 - Modelo de Entidade - Relacionamento (MER)</sub>
<img src="./assets/mer3.png"  width="700">

<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>


<div align="center">
<sub>Figura 20 - Modelo de Entidade - Relacionamento (MER)</sub>
<img src="./assets/mer4.png"  width="700">

<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>


&ensp;Para uma análise detalhada e em alta resolução deste fluxo, acesse o link: [Visualizar MER](https://drive.google.com/file/d/13JNqNTljgVF5_48cK5pVcwawP4rNzWYV/view?usp=sharing)


### <a name="c3-6-1-2"></a>3.6.1.2. Estrutura das Entidades
As entidades foram modeladas para garantir alta coesão e 
isolamento de domínios:


**Moradia**: Entidade centralizadora. Justifica-se pela 
RN01, que define o domicílio como unidade base operacional.


**Pessoa, Chefe de Família e Membro**: Utilizam arquitetura 
de herança. Pessoa retém dados comuns (superclasse), 
evitando valores nulos (NULLs) para dependentes, enquanto 
Chefe de Família armazena dados de governança específicos 
(NIS, nome social).


**Endereço e Informações da Construção**: Segregam atributos 
espaciais e físicos da moradia para otimização do banco.


**Vulnerabilidade e Avaliação de Risco**: Isolam as 
condições limitantes de saúde e os registros de ocorrências 
para viabilizar o cálculo de risco.


**Profissional e Histórico de Alteração**: Garantem o 
controle de acesso e a auditoria de modificações lógicas 
(RN08 e RN09).


### <a name="c3-6-1-3"></a>3.6.1.3. Atributos das Entidades
Os atributos focam na utilidade algorítmica e na 
conformidade com a LGPD:


Data de nascimento (Pessoa): Substitui a idade estática, 
permitindo o cálculo dinâmico de faixas etárias (RN13).


Coordenadas (Endereço): Viabiliza a renderização de mapas 
georreferenciados (RF006).


CPF e Nome Social: Atributos opcionais para garantir 
flexibilidade no cadastro de campo (RF007 e RF014).


Tipo de mobilidade / Gestante (Vulnerabilidade): Atuam como 
gatilhos lógicos (booleanos ou categóricos) para elevar o 
nível de prioridade (RN06).


### <a name="c3-6-1-4"></a>3.6.1.4. Chaves Primárias 
Chaves Primárias (PK): O uso de identificadores artificiais 
(atributo id) garante a unicidade em um sistema distribuído, 
evitando colisões durante a sincronização de dados gerados 
offline (RF002).


### <a name="c3-6-1-5"></a>3.6.1.5. Relacionamentos
1:N (Um-para-Muitos): Moradia abriga múltiplas instâncias de 
Pessoa, cumprindo a restrição de que um cidadão só tem uma 
residência ativa (RN04). Um Profissional cadastra múltiplas 
moradias (rastreabilidade). Uma Pessoa apresenta múltiplas 
Vulnerabilidades.


1:1 (Um-para-Um): Uma Moradia possui um Endereço, uma 
Informação da Construção e um Chefe de Família. Essa 
cardinalidade garante a estrutura hierárquica e unívoca do 
imóvel.


### <a name="c3-6-1-6"></a>3.6.1.6. Normalização e Organização dos Dados
O modelo alcança a Terceira Forma Normal (3FN). A segregação 
de dados estruturais em Informações da Construção e Endereço 
elimina dependências transitivas que inflariam a tabela 
Moradia. O isolamento do Histórico de Alteração otimiza a 
performance (I/O) das consultas de leitura (SELECTs) na 
tabela principal, suportando o volume de até 10.000 
registros sem degradação, conforme o requisito de Capacidade 
(CAP).


### <a name="c3-6-1-7"></a>3.6.1.7. Integração com o Sistema
A estrutura mapeia de forma direta para a camada de 
persistência orientada a objetos (via ORM). O isolamento de 
sub-entidades facilita a construção de payloads JSON para 
armazenamento local (IndexedDB/SQLite) e posterior 
sincronização via API (RN02). Em nível de banco, junções 
(JOINs) eficientes entre Moradia, Construção e 
Vulnerabilidade alimentarão a lógica de backend responsável 
por calcular o nível de alerta do RF005.


### <a name="c3-6-1-8"></a>3.6.1.8. Conclusão Técnica
O MER apresenta um banco de dados altamente normalizado, 
livre de anomalias de atualização ou exclusão. A modelagem 
provê a base estrutural exata para suportar os desafios 
técnicos do sistema: consistência referencial estrita, 
auditoria transparente e arquitetura de dados otimizada para 
processamento offline.



### <a name="c3-6-2"></a>3.6.2. Diagrama Entidade-Relacionamento (DER) 

&emsp;O DER (Diagrama Entidade-Relacionamento) é uma representação visual utilizada na modelagem de bancos de dados para organizar e estruturar informações de um sistema. Ele mostra quais são as entidades do projeto, seus atributos e como elas se relacionam entre si. O objetivo principal do DER é facilitar o planejamento do banco de dados antes da implementação, garantindo maior organização, consistência e integridade das informações.

```mermaid
erDiagram
    PROFISSIONAL {
        BIGSERIAL id PK
        VARCHAR_14 cpf UK
        VARCHAR_255 nome_completo
        VARCHAR_100 cargo
        TIMESTAMP criado_em
    }
<div align="center">
<sub>Figura 21 - Diagrama entidade-relacionamento - Defesa Civil</sub>
<img src="./assets/DER-Diagrama-ER.png">
<sup>Fonte: Grupo 5, Faculdade Inteli 2026</sup>
</div>

    MORADIA {
        BIGSERIAL id PK
        BIGINT id_profissional
        VARCHAR_255 operador_cadastro_nome
        VARCHAR_30 operador_cadastro_cpf
        VARCHAR_255 operador_atualizacao_nome
        VARCHAR_30 operador_atualizacao_cpf
        TEXT destino_evacuacao
        TIMESTAMP data_criacao
        VARCHAR_100 meio_recebimento_alerta
        VARCHAR_20 status
        VARCHAR_100 offline_id UK
        TIMESTAMP sincronizado_em
        TIMESTAMP data_ultima_confirmacao
        TIMESTAMP data_atualizacao
        INTEGER versao
        VARCHAR_100 ultima_mutacao_cliente
        BOOLEAN possui_veiculo
    }

    ENDERECO {
        BIGSERIAL id PK
        BIGINT id_moradia FK
        VARCHAR_255 rua
        VARCHAR_20 numero
        VARCHAR_150 bairro
        TEXT complemento
        VARCHAR_150 cidade
        VARCHAR_9 cep
        VARCHAR_80 pais
        TEXT referencia
        POINT coordenadas
        VARCHAR_2 estado
        BOOLEAN localizacao_manual
        TEXT justificativa_localizacao_manual
        NUMERIC_12_4 gps_accuracy
        VARCHAR_30 gps_origem
        TIMESTAMP gps_capturado_em
    }

    INFORMACOES_CONSTRUCAO {
        BIGSERIAL id PK
        BIGINT id_moradia FK
        VARCHAR_10 numero_pavimentos
        VARCHAR_100 tipo_construcao
        VARCHAR_255 tipo_construcao_outro
        VARCHAR_100 uso_imovel
        VARCHAR_100 condicao_ocupacao
        VARCHAR_50 tempo_residencia
        VARCHAR_2 grau_risco
    }

    AVALIACAO_RISCO {
        BIGSERIAL id PK
        BIGINT id_moradia FK
        TEXT observacoes
        TEXT historico_ocorrencias
        VARCHAR_150 area_risco
    }

    PESSOA {
        BIGSERIAL id PK
        BIGINT id_moradia FK
        VARCHAR_255 nome_completo
        VARCHAR_255 nome_social
        VARCHAR_100 apelido
        VARCHAR_14 cpf
        DATE data_nascimento
        VARCHAR_20 sexo
        NUMERIC_12_2 renda
        VARCHAR_100 escolaridade
        VARCHAR_30 status_vida
        VARCHAR_100 parentesco
        VARCHAR_255 parentesco_outro
        VARCHAR_50 situacao_operacional
        TIMESTAMP criado_em
    }

    CHEFE_FAMILIA {
        BIGSERIAL id PK
        BIGINT id_moradia FK
        BIGINT id_pessoa FK
        VARCHAR_255 nome_social
        VARCHAR_100 apelido
        VARCHAR_14 cpf
        VARCHAR_30 rg
        VARCHAR_20 telefone
        VARCHAR_20 telefone_emergencia
        VARCHAR_255 email
        VARCHAR_20 nis
        VARCHAR_50 cor_raca
        VARCHAR_30 estado_civil
        VARCHAR_255 nome_pai
        VARCHAR_255 nome_mae
        VARCHAR_150 profissao
        VARCHAR_50 tempo_residencia
    }

    VULNERABILIDADE {
        BIGSERIAL id PK
        BIGINT id_pessoa FK
        TEXT tipo_deficiencia
        TEXT observacao
        VARCHAR_50 tipo_mobilidade
        BOOLEAN necessita_medicacao
        TEXT medicacao
        BOOLEAN gestante
        BOOLEAN lactante
        VARCHAR_50 periodo_gestacao
        VARCHAR_50 periodo_amamentacao
    }

    PESSOA_DEFICIENCIA {
        BIGSERIAL id PK
        BIGINT id_pessoa FK
        VARCHAR_50 tipo_deficiencia
        TIMESTAMP criado_em
    }

    ANIMAL {
        BIGSERIAL id PK
        BIGINT id_moradia FK
        VARCHAR_20 porte
        VARCHAR_100 especie
        INTEGER quantidade
        TEXT observacoes
        JSONB fotos
        TIMESTAMP cadastrado_em
        TIMESTAMP atualizado_em
    }

    FOTO {
        BIGSERIAL id PK
        BIGINT id_endereco FK
        VARCHAR_50 tipo
        TEXT url
        TEXT nome_arquivo
        TIMESTAMP anexada_em
    }

    VINCULO_MORADIA_PESSOA {
        BIGSERIAL id PK
        BIGINT id_moradia FK
        BIGINT id_profissional
        VARCHAR_255 operador_nome
        VARCHAR_30 operador_cpf
        BIGINT id_pessoa FK
        VARCHAR_100 entidade_alterada
        VARCHAR_100 campo_alterado
        TEXT valor_anterior
        TEXT valor_novo
        TEXT motivo_alteracao
        TIMESTAMP data_alteracao
        VARCHAR_50 status_vinculo
        TIMESTAMP data_inicio
        TIMESTAMP data_fim
    }

    MORADIA ||--o| ENDERECO : possui
    MORADIA ||--o| INFORMACOES_CONSTRUCAO : caracteriza
    MORADIA ||--o| AVALIACAO_RISCO : recebe
    MORADIA ||--o{ PESSOA : abriga
    MORADIA ||--o| CHEFE_FAMILIA : possui
    MORADIA ||--o{ ANIMAL : acomoda
    MORADIA ||--o{ VINCULO_MORADIA_PESSOA : mantem
    ENDERECO ||--o{ FOTO : possui
    PESSOA ||--o| CHEFE_FAMILIA : pode_ser
    PESSOA ||--o| VULNERABILIDADE : apresenta
    PESSOA ||--o{ PESSOA_DEFICIENCIA : possui
    PESSOA o|--o{ VINCULO_MORADIA_PESSOA : participa
```

&emsp;O DER foi refeito a partir da migration da branch `chore/refatoracao-backend`. MORADIA é a entidade central do domínio: ela registra os metadados do cadastro e da sincronização offline e concentra as relações com endereço, dados construtivos, avaliação de risco, moradores, responsável familiar, animais e histórico de vínculos. As fotos da residência pertencem ao respectivo endereço.

&emsp;PESSOA representa todos os moradores do domicílio. CHEFE_FAMILIA complementa apenas o papel de responsável pelo núcleo familiar e possui relação um para um opcional com PESSOA e MORADIA. Assim, não há uma entidade MEMBRO separada: parentesco, parentesco_outro e situação operacional são atributos da própria PESSOA.

&emsp;VULNERABILIDADE reúne mobilidade, medicação, gestação e lactação. PESSOA_DEFICIENCIA é a estrutura normalizada para os tipos de deficiência e permite que uma pessoa possua mais de um registro; o campo tipo_deficiencia em VULNERABILIDADE é mantido pela migration por compatibilidade com dados legados. INFORMACOES_CONSTRUCAO e AVALIACAO_RISCO armazenam as características físicas e o risco associado ao imóvel, enquanto ENDERECO inclui a geolocalização, a alternativa de localização manual e os metadados de captura do GPS.

&emsp;VINCULO_MORADIA_PESSOA mantém os vínculos residenciais, transferências e alterações realizadas. Embora MORADIA e VINCULO_MORADIA_PESSOA contenham id_profissional, a migration de referência não estabelece chave estrangeira para PROFISSIONAL; por isso, essas associações não aparecem como relações no DER. PROFISSIONAL permanece uma tabela independente no modelo físico representado. A tabela USUARIOS não é exibida porque não é utilizada pela aplicação no fluxo atual.

### <a name="c3-6-3"></a>3.6.3. Modelo Relacional e Modelo Físico 
Esta seção apresenta o modelo relacional completo do sistema GeoRisco Santo André, seguido das migrations DDL numeradas e reproduzíveis prontas para execução no Supabase (PostgreSQL). As tabelas foram criadas em ordem de dependência (tabelas referenciadas antes das que as referenciam), com constraints NOT NULL, UNIQUE, FOREIGN KEY e CHECK refletindo as Regras de Negócio levantadas na seção 3.1.2.

#### <a name="c3-6-3-1"></a>3.6.3.1. Modelo Relacional - Esquema de Tabelas e Relações
 
O modelo é composto por 11 tabelas organizadas em torno da entidade central MORADIA. Cada tabela tem responsabilidade única e as relações entre elas são explicitadas a seguir.
 
##### <a name="c3-6-1-1"></a>3.6.3.1.1 Diagrama de Relações
 
| Tabela Origem | Tabela Destino | Cardinalidade | Constraint / Regra |
| ----- | ----- | :---: | ----- |
| **profissional** | **moradia** | 1 : N | Um profissional cadastra várias moradias. FK id\_profissional. |
| **moradia** | **endereco** | 1 : 1 | Uma moradia tem exatamente um endereço (UNIQUE FK). |
| **moradia** | **informacoes\_construcao** | 1 : 1 | Uma moradia tem exatamente um registro construtivo (UNIQUE FK). |
| **moradia** | **avaliacao\_risco** | 1 : 1 | Uma moradia tem exatamente uma avaliação de risco (UNIQUE FK). |
| **moradia** | **pessoa** | 1 : N | Uma moradia abriga vários moradores (RN04). |
| **moradia** | **chefe\_familia** | 1 : 1 | Cada moradia tem somente um chefe (UNIQUE FK id\_moradia). |
| **moradia** | **animal** | 1 : N | Uma moradia pode ter vários animais (RN16). |
| **moradia** | **vinculo\_moradia\_pessoa** | 1 : N | Todas as alterações e vínculos de uma moradia são auditados (RN08, RN09). |
| **pessoa** | **chefe\_familia** | 1 : 1 | Uma pessoa pode ser chefe de somente um núcleo (UNIQUE FK id\_pessoa). |
| **pessoa** | **vulnerabilidade** | 1 : 1 | Cada pessoa tem no máximo um registro de vulnerabilidade (UNIQUE FK). |
| **pessoa** | **vinculo\_moradia\_pessoa** | 1 : N | Cada registro de vínculo referencia uma pessoa. |
| **profissional** | **vinculo\_moradia\_pessoa** | 1 : N | Todo registro de vínculo/auditoria registra o profissional responsável. |
| **endereco** | **foto** | 1 : N | Um endereço pode ter várias fotos (RF013). |
 
<br>

###### <a name="c3-6-3"></a>3.6.3.1.2 Esquema Detalhado por Tabela
 
<div align="center">
<sub>Figura 22 - Modelo Relacional - Defesa Civil</sub>
<img src="./assets/modelo_relacional.png">
<sup>Fonte: Equipe 5 
Faculdade Inteli 2026</sup>
</div>

###### Tabela: profissional - Migration 01**
 
De modo geral, a tabela profissional armazena os dados dos usuários operadores do sistema da Defesa Civil, categorizando-os pelos cargos de agente de campo, analista ou gestor. Além do cargo, menciona-se o id (chave primária), cpf e nome_completo, que são essenciais para a identificação da equipe. Esta tabela se relaciona diretamente com as tabelas moradia e vinculo_moradia_pessoa. Dessa forma, esses relacionamentos garantem a rastreabilidade, permitindo auditar qual profissional foi responsável por criar ou editar os dados de uma família em área de risco.
 
| Coluna | Tipo | Constraints | Descrição / Regra de Negócio |
| ----- | ----- | ----- | ----- |
| id | BIGSERIAL | PRIMARY KEY | Identificador sequencial único. |
| cpf | VARCHAR(14) | NOT NULL, UNIQUE, CHECK (regex) | CPF no formato XXX.XXX.XXX-XX. |
| nome\_completo | VARCHAR(255) | NOT NULL, CHECK (len >= 2) | Nome completo do profissional. |
| cargo | VARCHAR(100) | NOT NULL, CHECK (enum) | agente\_campo \| analista \| gestor (RN10). |
| criado\_em | TIMESTAMP | NOT NULL, DEFAULT NOW() | Data/hora de criação do registro. |
 
<br>

###### Tabela: moradia - Migration 02
 
A tabela moradia atua como a entidade central do sistema, representando o núcleo familiar e seu respectivo imóvel cadastrado. Ela possui atributos como o id, destino_evacuacao e o status (garantindo que registros não sejam apagados, apenas inativados). Inclui também campos de suporte à operação offline (offline_id e sincronizado_em), que permitem o cadastro em campo sem conectividade. Por ser o eixo principal, relaciona-se com quase todas as outras tabelas: profissional, endereco, informacoes_construcao, avaliacao_risco, pessoa, animal e vinculo_moradia_pessoa. O papel dessa tabela é centralizar todas as informações de um domicílio, servindo de base para cruzar vulnerabilidades e planejar as prioridades de evacuação no território.
 
| Coluna | Tipo | Constraints | Descrição / Regra de Negócio |
| ----- | ----- | ----- | ----- |
| id | BIGSERIAL | PRIMARY KEY | Identificador único da moradia. |
| id\_profissional | BIGINT | NOT NULL, FK → profissional.id | Profissional que cadastrou (RESTRICT delete). |
| destino\_evacuacao | TEXT | — | Abrigo ou destino de evacuação planejado. |
| data\_criacao | TIMESTAMP | NOT NULL, DEFAULT NOW() | Data/hora de criação do registro. |
| meio\_recebimento\_alerta | VARCHAR(100) | — | Canal de alerta da família. |
| status | VARCHAR(20) | NOT NULL, DEFAULT 'ativo', CHECK (enum) | ativo \| inativo. Nunca deletar (RN08). |
| offline\_id | VARCHAR(100) | UNIQUE | Identificador gerado offline para sincronização posterior. |
| sincronizado\_em | TIMESTAMP | — | Data/hora em que o registro offline foi sincronizado. |
| data\_ultima\_confirmacao | TIMESTAMP | NOT NULL, DEFAULT NOW() | Última confirmação de dados pela equipe de campo. |
| data\_atualizacao | TIMESTAMP | NOT NULL, DEFAULT NOW() | Data/hora da última atualização do registro. |
 
<br>

##### Tabela: endereco - Migration 03
 
A tabela endereco armazena a localização geográfica precisa e os dados postais das moradias em áreas de risco. Destacam-se campos como rua, bairro e, fundamentalmente, as coordenadas geográficas (latitude e longitude). Relaciona-se de forma exclusiva com uma moradia (1:1) e serve de base para as fotos do local. Em nível de negócio, essa tabela é o que viabiliza o mapeamento georreferenciado e o funcionamento dos painéis de filtros da Defesa Civil, agilizando o resgate com base no mapa do município.
 
| Coluna | Tipo | Constraints | Descrição / Regra de Negócio |
| ----- | ----- | ----- | ----- |
| id | BIGSERIAL | PRIMARY KEY | Identificador. |
| id\_moradia | BIGINT | NOT NULL, UNIQUE, FK → moradia.id | Relação 1:1 com moradia (CASCADE delete). |
| rua | VARCHAR(255) | NOT NULL, CHECK (len >= 2) | Logradouro. |
| numero | VARCHAR(20) | NOT NULL | Número do imóvel. |
| bairro | VARCHAR(150) | NOT NULL, CHECK (len >= 2) | Bairro — filtro RF011, RF005. |
| complemento | TEXT | — | Complemento opcional. |
| cidade | VARCHAR(150) | NOT NULL, DEFAULT 'Santo André' | Cidade. |
| cep | VARCHAR(9) | CHECK (regex ou NULL) | Formato XXXXX-XXX. |
| referencia | TEXT | — | Ponto de referência local. |
| coordenadas | POINT | — (índice GIST) | GPS (long, lat). NULL quando indisponível (RN14). |
| estado | VARCHAR(2) | NOT NULL, DEFAULT 'SP', CHECK regex | Sigla UF. |
 
<br>
**Tabela: informacoes\_construcao - Migration 04**
 
Esta tabela armazena os dados físicos e estruturais do imóvel onde a família reside. Ela registra o tipo_construcao, numero_pavimentos, uso_imovel e o crucial grau_risco (R1 a R4). Possui uma relação de dependência direta com a moradia. O objetivo dessa entidade é fornecer aos analistas e gestores um panorama da fragilidade física do local, compondo, junto com os dados sociais, o cálculo automático de prioridade de atendimento.
 
| Coluna | Tipo | Constraints | Descrição / Regra de Negócio |
| ----- | ----- | ----- | ----- |
| id | BIGSERIAL | PRIMARY KEY | Identificador. |
| id\_moradia | BIGINT | NOT NULL, UNIQUE, FK → moradia.id | Relação 1:1 com moradia. |
| numero\_pavimentos | VARCHAR(10) | NOT NULL, CHECK (enum) | 1 \| 2 \| 3 \| 4 \| 5 \| 6+. |
| tipo\_construcao | VARCHAR(100) | NOT NULL, CHECK (enum) | alvenaria \| madeira \| misto \| metalica \| outro. |
| uso\_imovel | VARCHAR(100) | NOT NULL, CHECK (enum) | residencial \| comercial \| misto \| abandonado. |
| condicao\_ocupacao | VARCHAR(100) | NOT NULL, CHECK (enum) | proprio \| alugado \| cedido \| irregular \| invasao. |
| tempo\_residencia | VARCHAR(50) | — | Tempo de residência declarado. |
| grau\_risco | VARCHAR(2) | NOT NULL, CHECK (R1\|R2\|R3\|R4) | Grau de risco: R1–R4. Obrigatório (RN07). |
 
<br>
**Tabela: avaliacao\_risco - Migration 05**
 
A avaliacao_risco guarda o parecer técnico qualitativo sobre a região afetada associada ao imóvel. Contém informações como a descrição da area_risco, observacoes técnicas e o historico_ocorrencias. Vinculada a uma moradia, esta tabela resgata o conhecimento contínuo sobre o terreno (como histórico de deslizamentos ou alagamentos prévios), auxiliando na tomada de decisão rápida e na construção de um histórico para o Plano de Contingência.
 
| Coluna | Tipo | Constraints | Descrição / Regra de Negócio |
| ----- | ----- | ----- | ----- |
| id | BIGSERIAL | PRIMARY KEY | Identificador. |
| id\_moradia | BIGINT | NOT NULL, UNIQUE, FK → moradia.id | Relação 1:1 com moradia. |
| observacoes | TEXT | — | Observações técnicas da avaliação. |
| historico\_ocorrencias | TEXT | — | Ocorrências anteriores no local. |
| area\_risco | VARCHAR(150) | NOT NULL | Nome da área de risco (ex: 'Encosta Norte'). |
 
<br>
**Tabela: pessoa - Migration 06**
 
A tabela pessoa registra individualmente cada habitante do imóvel, independentemente do seu papel na família. Seus atributos principais são nome_completo, data_nascimento (essencial para o cálculo automático de faixas etárias como crianças e idosos) e o status_vida (evacuado, desaparecido, etc.). Com o DER atualizado, a tabela passou a incorporar também os campos parentesco e situacao_operacional, que antes existiam na extinta tabela membro. Ela é dependente de uma moradia e conecta-se a vulnerabilidade, chefe_familia e vinculo_moradia_pessoa. No sistema, isso permite quantificar a população afetada e identificar rapidamente os indivíduos que requerem atenção prioritária.
 
| Coluna | Tipo | Constraints | Descrição / Regra de Negócio |
| ----- | ----- | ----- | ----- |
| id | BIGSERIAL | PRIMARY KEY | Identificador. |
| id\_moradia | BIGINT | NOT NULL, FK → moradia.id | Moradia atual (uma por vez — RN04). RESTRICT delete. |
| nome\_completo | VARCHAR(255) | NOT NULL, CHECK (len >= 2) | Nome do morador. |
| data\_nascimento | DATE | NOT NULL, CHECK (<= hoje) | Base p/ cálculo de faixa etária (RN13). |
| sexo | VARCHAR(20) | NOT NULL, CHECK (enum) | masculino \| feminino \| nao\_informado. |
| renda | NUMERIC(10,2) | CHECK (>= 0 ou NULL) | Renda mensal declarada. |
| escolaridade | VARCHAR(100) | — | Nível de escolaridade. |
| status\_vida | VARCHAR(20) | NOT NULL, DEFAULT 'ativo', CHECK (enum) | ativo \| falecido \| evacuado \| desaparecido. |
| parentesco | VARCHAR(100) | CHECK (enum ou NULL) | Grau de parentesco em relação ao chefe. NULL para o próprio chefe (RN12). |
| situacao\_operacional | VARCHAR(50) | NOT NULL, DEFAULT 'presente', CHECK (enum) | presente \| evacuado \| desaparecido \| hospitalizado \| falecido \| transferido. |
| criado\_em | TIMESTAMP | NOT NULL, DEFAULT NOW() | Data/hora de criação do registro. |
 
<br>
**Tabela: chefe\_familia - Migration 07**
 
Esta tabela isola os dados do responsável legal ou principal pelo domicílio. Ela estende a tabela pessoa com dados focados em contato e identificação como cpf, nis, telefone e informações secundárias como nome dos pais (importantes para evitar duplicidade de cadastros). Vincula-se unicamente a uma moradia e a uma pessoa. O objetivo é estabelecer um ponto de contato focal para comunicados de emergência e gestão de assistência humanitária (como entrega de cestas e direcionamento a abrigos).
 
| Coluna | Tipo | Constraints | Descrição / Regra de Negócio |
| ----- | ----- | ----- | ----- |
| id | BIGSERIAL | PRIMARY KEY | Identificador. |
| id\_moradia | BIGINT | NOT NULL, UNIQUE, FK → moradia.id | Somente um chefe por moradia. RESTRICT delete. |
| id\_pessoa | BIGINT | NOT NULL, UNIQUE, FK → pessoa.id | Uma pessoa só pode ser chefe em um núcleo. RESTRICT delete. |
| nome\_social | VARCHAR(255) | — | Somente coletado para o chefe (RN05). |
| cpf | VARCHAR(14) | UNIQUE, CHECK (regex ou NULL) | Opcional (RF007). Único quando preenchido. |
| telefone | VARCHAR(20) | — | Contato principal. |
| email | VARCHAR(255) | — | E-mail do responsável. |
| nis | VARCHAR(11) | CHECK (11 dígitos ou NULL) | NIS/PIS do responsável. |
| cor\_raca | VARCHAR(50) | CHECK (enum ou NULL) | branca \| preta \| parda \| amarela \| indigena \| nao\_informado. |
| estado\_civil | VARCHAR(30) | CHECK (enum ou NULL) | solteiro \| casado \| divorciado \| viuvo \| uniao\_estavel \| outro. |
| nome\_pai | VARCHAR(255) | — | Nome do pai (identificação secundária). |
| nome\_mae | VARCHAR(255) | — | Nome da mãe (identificação secundária). |
| profissao | VARCHAR(150) | — | Profissão declarada. |
| tempo\_residencia | VARCHAR(50) | — | Tempo no endereço (RF015). |
| telefone\_emergencia | VARCHAR(20) | — | Contato alternativo de emergência. |
 
<br>
**Tabela: vulnerabilidade - Migration 08**
 
A tabela vulnerabilidade armazena as condições críticas de saúde e mobilidade de um indivíduo, que são fundamentais para o sucesso das ações do GeoRisco. Seus atributos englobam tipo_mobilidade (como "acamado"), tipo_deficiencia, necessita_medicacao, gestante e lactante. Possui uma relação 1:1 estrita com a tabela pessoa. Sua principal finalidade é alimentar o algoritmo de priorização, permitindo que o sistema identifique imediatamente os indivíduos que requerem suporte logístico especializado para evacuação.
 
| Coluna | Tipo | Constraints | Descrição / Regra de Negócio |
| ----- | ----- | ----- | ----- |
| id | BIGSERIAL | PRIMARY KEY | Identificador. |
| id\_pessoa | BIGINT | NOT NULL, UNIQUE, FK → pessoa.id | Relação 1:1. CASCADE delete. |
| tipo\_deficiencia | VARCHAR(50) | NOT NULL, DEFAULT 'nenhuma', CHECK (enum) | motora \| visual \| auditiva \| intelectual \| multipla \| nenhuma. |
| observacao | TEXT | — | Observações adicionais. |
| tipo\_mobilidade | VARCHAR(50) | NOT NULL, DEFAULT 'normal', CHECK (enum) | normal \| reduzida \| acamado → prioridade máx (RN06). |
| necessita\_medicacao | BOOLEAN | NOT NULL, DEFAULT FALSE | Indica uso de medicação contínua. |
| medicacao | TEXT | CHECK (NULL se não necessita) | Nomes dos medicamentos. |
| gestante | BOOLEAN | NOT NULL, DEFAULT FALSE | Indica gestação em curso. |
| periodo\_gestacao | VARCHAR(50) | CHECK (NOT NULL se gestante = TRUE) | Obrigatório quando gestante (RN11). |
| lactante | BOOLEAN | NOT NULL, DEFAULT FALSE | Indica amamentação em curso. |
| periodo\_amamentacao | VARCHAR(50) | CHECK (NOT NULL se lactante = TRUE) | Obrigatório quando lactante (RN11). |
 
<br>
**Tabela: animal - Migration 09**
 
A entidade animal mapeia os animais de estimação pertencentes a uma família cadastrada. A tabela registra especie, porte e quantidade. Relaciona-se com a moradia à qual o pet pertence. Do ponto de vista da Defesa Civil, esse registro é vital, pois muitas pessoas em áreas de risco se recusam a abandonar suas casas durante emergências caso não haja logística e abrigo previstos para seus animais de estimação.
 
| Coluna | Tipo | Constraints | Descrição / Regra de Negócio |
| ----- | ----- | ----- | ----- |
| id | BIGSERIAL | PRIMARY KEY | Identificador. |
| id\_moradia | BIGINT | NOT NULL, FK → moradia.id | Moradia proprietária. CASCADE delete. |
| especie | VARCHAR(100) | NOT NULL, CHECK (enum) | cao \| gato \| ave \| roedor \| reptil \| outro (RN16). |
| porte | VARCHAR(20) | CHECK (enum ou NULL) | pequeno \| medio \| grande \| nao\_aplicavel. |
| quantidade | INTEGER | NOT NULL, DEFAULT 1, CHECK > 0 | Quantidade de animais desta espécie. |
| observacoes | TEXT | — | Necessidades especiais do animal. |
 
<br>
**Tabela: foto - Migration 10**
 
A tabela foto gerencia os registros visuais coletados pelos agentes em campo. Armazena a url do arquivo e classifica o conteúdo através do campo tipo (fachada, entorno, sinal de risco, etc.). Por estar vinculada ao endereco, permite que analistas e gestores, mesmo remotamente via painel web, tenham uma noção real e visual das condições do terreno e da gravidade da situação, reduzindo a necessidade de novas vistorias presenciais para triagem.
 
| Coluna | Tipo | Constraints | Descrição / Regra de Negócio |
| ----- | ----- | ----- | ----- |
| id | BIGSERIAL | PRIMARY KEY | Identificador. |
| id\_endereco | BIGINT | NOT NULL, FK → endereco.id | Endereço ao qual a foto está vinculada. CASCADE. |
| tipo | VARCHAR(50) | NOT NULL, CHECK (enum) | fachada \| entorno \| interior \| sinal\_risco \| outro. |
| url | TEXT | NOT NULL, CHECK (len > 0) | URL do arquivo no Supabase Storage. |
 
<br>
**Tabela: vinculo\_moradia\_pessoa - Migration 11**
 
A tabela vinculo_moradia_pessoa substitui e unifica as antigas tabelas membro e historico_alteracao, conforme o DER atualizado. Ela cumpre dois papéis simultâneos: (1) registra o vínculo ativo entre uma pessoa e sua moradia, incluindo o profissional responsável pelo registro e os campos status_vinculo, data_inicio e data_fim para controle de histórico de transferências; e (2) funciona como log de auditoria do sistema, salvando entidade_alterada, campo_alterado e os valores anterior e novo de qualquer modificação. Essa unificação reduz redundância e mantém a rastreabilidade total exigida pelas RN08 e RN09.
 
| Coluna | Tipo | Constraints | Descrição / Regra de Negócio |
| ----- | ----- | ----- | ----- |
| id | BIGSERIAL | PRIMARY KEY | Identificador. |
| id\_moradia | BIGINT | NOT NULL, FK → moradia.id | Moradia à qual o vínculo/auditoria se refere. CASCADE delete. |
| id\_profissional | BIGINT | FK → profissional.id | Profissional que realizou a ação. SET NULL se removido. |
| id\_pessoa | BIGINT | FK → pessoa.id | Pessoa vinculada. SET NULL se removida. |
| entidade\_alterada | VARCHAR(100) | — | Nome da tabela modificada (uso de auditoria). |
| campo\_alterado | VARCHAR(100) | — | Nome do campo modificado (uso de auditoria). |
| valor\_anterior | TEXT | — | Valor antes da edição. |
| valor\_novo | TEXT | — | Valor após a edição. |
| motivo\_alteracao | TEXT | — | Justificativa opcional para a mudança. |
| data\_alteracao | TIMESTAMP | NOT NULL, DEFAULT NOW() | Data e hora da alteração ou criação do vínculo. |
| status\_vinculo | VARCHAR(50) | NOT NULL, DEFAULT 'ativo', CHECK (enum) | ativo \| inativo \| transferido \| historico. |
| data\_inicio | TIMESTAMP | NOT NULL, DEFAULT NOW() | Início do vínculo entre pessoa e moradia. |
| data\_fim | TIMESTAMP | CHECK (>= data\_inicio ou NULL) | Fim do vínculo. NULL = vínculo ativo. |
 
<br>

### <a name="c3-6-3-2"></a>3.6.3.2. Modelo Físico
 
As migrations estão numeradas com prefixo sequencial (01 a 11) e devem ser executadas nesta ordem no Supabase SQL Editor ou via ferramenta de migração (ex: Flyway, Knex migrations). O arquivo completo migration.sql acompanha este documento.
 
  [clique aqui para acessar o arquivo](../src/migration/migration.sql)
 
**Migration 01 - profissional**
 
<div align="center">
<sub>Figura 23 - Migration 1 - Defesa Civil</sub>
<img src="./assets/migration_profissional.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

```sql
CREATE TABLE IF NOT EXISTS "PROFISSIONAL" (
    id            BIGSERIAL     PRIMARY KEY,
    cpf           VARCHAR(14)   NOT NULL UNIQUE,
    nome_completo VARCHAR(255)  NOT NULL,
    cargo         VARCHAR(100)  NOT NULL,
    criado_em     TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_profissional_cpf
        CHECK (cpf ~ '^\d{3}\.\d{3}\.\d{3}-\d{2}$'),
    CONSTRAINT chk_profissional_cargo
        CHECK (cargo IN ('agente_campo', 'analista', 'gestor'))
);
 
CREATE INDEX IF NOT EXISTS idx_profissional_cpf   ON "PROFISSIONAL" (cpf);
CREATE INDEX IF NOT EXISTS idx_profissional_cargo ON "PROFISSIONAL" (cargo);
```
 
**Migration 02 - moradia**
 
<div align="center">
<sub>Figura 24 - Migration 2 - Defesa Civil</sub>
<img src="./assets/migration_moradia.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

```sql
CREATE TABLE IF NOT EXISTS "MORADIA" (
    id                        BIGSERIAL    PRIMARY KEY,
    id_profissional           BIGINT       NOT NULL,
    destino_evacuacao         TEXT,
    data_criacao              TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    meio_recebimento_alerta   VARCHAR(100),
    status                    VARCHAR(20)  NOT NULL DEFAULT 'ativo',
    offline_id                VARCHAR(100) UNIQUE,
    sincronizado_em           TIMESTAMP,
    data_ultima_confirmacao   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao          TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_moradia_profissional
        FOREIGN KEY (id_profissional) REFERENCES "PROFISSIONAL" (id)
        ON DELETE RESTRICT,
    CONSTRAINT chk_moradia_status
        CHECK (status IN ('ativo', 'inativo'))
    -- RN08: nunca deletar — apenas inativar
);
 
CREATE INDEX IF NOT EXISTS idx_moradia_profissional ON "MORADIA" (id_profissional);
CREATE INDEX IF NOT EXISTS idx_moradia_status        ON "MORADIA" (status);
CREATE INDEX IF NOT EXISTS idx_moradia_data_criacao  ON "MORADIA" (data_criacao);
```
 
**Migration 03 - endereco**
 
<div align="center">
<sub>Figura 25 - Migration 3 - Defesa Civil</sub>
<img src="./assets/migration_endereco.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

```sql
CREATE TABLE IF NOT EXISTS "ENDERECO" (
    id          BIGSERIAL    PRIMARY KEY,
    id_moradia  BIGINT       NOT NULL UNIQUE,
    rua         VARCHAR(255) NOT NULL,
    numero      VARCHAR(20)  NOT NULL,
    bairro      VARCHAR(150) NOT NULL,
    complemento TEXT,
    cidade      VARCHAR(150) NOT NULL DEFAULT 'Santo Andre',
    cep         VARCHAR(9),
    referencia  TEXT,
    coordenadas POINT,       -- GPS (long, lat); NULL quando indisponível, não inverter ordem na inserção (RN14)
    estado      VARCHAR(2)   NOT NULL DEFAULT 'SP',
    CONSTRAINT fk_endereco_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA" (id)
        ON DELETE CASCADE,
    CONSTRAINT chk_endereco_cep
        CHECK (cep IS NULL OR cep ~ '^\d{5}-\d{3}$'),
    CONSTRAINT chk_endereco_estado
        CHECK (estado ~ '^[A-Z]{2}$'),
    CONSTRAINT chk_endereco_rua
        CHECK (LENGTH(TRIM(rua)) >= 2),
    CONSTRAINT chk_endereco_bairro
        CHECK (LENGTH(TRIM(bairro)) >= 2)
);
 
CREATE INDEX IF NOT EXISTS idx_endereco_moradia ON "ENDERECO" (id_moradia);
CREATE INDEX IF NOT EXISTS idx_endereco_bairro  ON "ENDERECO" (bairro);
CREATE INDEX IF NOT EXISTS idx_endereco_coords  ON "ENDERECO" USING GIST (coordenadas);
```
 
**Migration 04 - informacoes\_construcao**
 
<div align="center">
<sub>Figura 26 - Migration 4 - Defesa Civil</sub>
<img src="./assets/migration_construcao.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

```sql
CREATE TABLE IF NOT EXISTS "INFORMACOES_CONSTRUCAO" (
    id                 BIGSERIAL    PRIMARY KEY,
    id_moradia         BIGINT       NOT NULL UNIQUE,
    numero_pavimentos  VARCHAR(10)  NOT NULL,
    tipo_construcao    VARCHAR(100) NOT NULL,
    uso_imovel         VARCHAR(100) NOT NULL,
    condicao_ocupacao  VARCHAR(100) NOT NULL,
    tempo_residencia   VARCHAR(50),
    grau_risco         VARCHAR(2)   NOT NULL,
    CONSTRAINT fk_construcao_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA" (id)
        ON DELETE CASCADE,
    CONSTRAINT chk_construcao_pavimentos
        CHECK (numero_pavimentos IN ('1','2','3','4','5','6+')),
    CONSTRAINT chk_construcao_tipo
        CHECK (tipo_construcao IN ('alvenaria','madeira','misto','metalica','outro')),
    CONSTRAINT chk_construcao_uso
        CHECK (uso_imovel IN ('residencial','comercial','misto','abandonado')),
    CONSTRAINT chk_construcao_ocupacao
        CHECK (condicao_ocupacao IN ('proprio','alugado','cedido','irregular','invasao')),
    CONSTRAINT chk_construcao_risco
        CHECK (grau_risco IN ('R1','R2','R3','R4'))
    -- RN07: grau_risco obrigatório, compõe cálculo de prioridade
);
 
CREATE INDEX IF NOT EXISTS idx_construcao_moradia    ON "INFORMACOES_CONSTRUCAO" (id_moradia);
CREATE INDEX IF NOT EXISTS idx_construcao_grau_risco ON "INFORMACOES_CONSTRUCAO" (grau_risco);
```
 
**Migration 05 - avaliacao\_risco**
 
<div align="center">
<sub>Figura 27 - Migration 5 - Defesa Civil</sub>
<img src="./assets/migration_avaliacao_risco.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

```sql
CREATE TABLE IF NOT EXISTS "AVALIACAO_RISCO" (
    id                    BIGSERIAL    PRIMARY KEY,
    id_moradia            BIGINT       NOT NULL UNIQUE,
    observacoes           TEXT,
    historico_ocorrencias TEXT,
    area_risco            VARCHAR(150) NOT NULL,
    CONSTRAINT fk_avaliacao_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA" (id)
        ON DELETE CASCADE
);
 
CREATE INDEX IF NOT EXISTS idx_avaliacao_moradia    ON "AVALIACAO_RISCO" (id_moradia);
CREATE INDEX IF NOT EXISTS idx_avaliacao_area_risco ON "AVALIACAO_RISCO" (area_risco);
```
 
**Migration 06 - pessoa**
 
<div align="center">
<sub>Figura 28 - Migration 6 - Defesa Civil</sub>
<img src="./assets/migration_pessoa.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

```sql
CREATE TABLE IF NOT EXISTS "PESSOA" (
    id                   BIGSERIAL     PRIMARY KEY,
    id_moradia           BIGINT        NOT NULL,
    nome_completo        VARCHAR(255)  NOT NULL,
    data_nascimento      DATE          NOT NULL,
    sexo                 VARCHAR(20)   NOT NULL,
    renda                NUMERIC(10,2),
    escolaridade         VARCHAR(100),
    status_vida          VARCHAR(20)   NOT NULL DEFAULT 'ativo',
    parentesco           VARCHAR(100),
    situacao_operacional VARCHAR(50)   NOT NULL DEFAULT 'presente',
    criado_em            TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pessoa_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA" (id)
        ON DELETE RESTRICT,
    CONSTRAINT chk_pessoa_nome
        CHECK (LENGTH(TRIM(nome_completo)) >= 2),
    CONSTRAINT chk_pessoa_nascimento
        CHECK (data_nascimento <= CURRENT_DATE),
    CONSTRAINT chk_pessoa_sexo
        CHECK (sexo IN ('masculino','feminino','nao_informado')),
    CONSTRAINT chk_pessoa_renda
        CHECK (renda IS NULL OR renda >= 0),
    CONSTRAINT chk_pessoa_status_vida
        CHECK (status_vida IN ('ativo','falecido','evacuado','desaparecido')),
    CONSTRAINT chk_pessoa_parentesco
        CHECK (parentesco IS NULL OR parentesco IN (
            'conjuge','filho','filha','pai','mae',
            'irmao','irma','avo','avoa','neto','neta',
            'tio','tia','sobrinho','sobrinha',
            'outro_parente','nao_parente')),
    -- NULL permitido pois o próprio chefe não tem parentesco relativo a si (RN12)
    CONSTRAINT chk_pessoa_situacao_operacional
        CHECK (situacao_operacional IN (
            'presente','evacuado','desaparecido',
            'hospitalizado','falecido','transferido'))
    -- RN04: uma moradia ativa por pessoa; RN13: data_nascimento → faixa etária
);
 
CREATE INDEX IF NOT EXISTS idx_pessoa_moradia               ON "PESSOA" (id_moradia);
CREATE INDEX IF NOT EXISTS idx_pessoa_nascimento            ON "PESSOA" (data_nascimento);
CREATE INDEX IF NOT EXISTS idx_pessoa_status_vida           ON "PESSOA" (status_vida);
CREATE INDEX IF NOT EXISTS idx_pessoa_parentesco            ON "PESSOA" (parentesco);
CREATE INDEX IF NOT EXISTS idx_pessoa_situacao_operacional  ON "PESSOA" (situacao_operacional);
```
 
**Migration 07 - chefe\_familia**
 
<div align="center">
<sub>Figura 29 - Migration 7 - Defesa Civil</sub>
<img src="./assets/migration_chefe.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

```sql
CREATE TABLE IF NOT EXISTS "CHEFE_FAMILIA" (
    id                  BIGSERIAL    PRIMARY KEY,
    id_moradia          BIGINT       NOT NULL UNIQUE,
    id_pessoa           BIGINT       NOT NULL UNIQUE,
    nome_social         VARCHAR(255),
    cpf                 VARCHAR(14)  UNIQUE,
    telefone            VARCHAR(20),
    email               VARCHAR(255),
    nis                 VARCHAR(11),
    cor_raca            VARCHAR(50),
    estado_civil        VARCHAR(30),
    nome_pai            VARCHAR(255),
    nome_mae            VARCHAR(255),
    profissao           VARCHAR(150),
    tempo_residencia    VARCHAR(50),
    telefone_emergencia VARCHAR(20),
    CONSTRAINT fk_chefe_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA" (id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_chefe_pessoa
        FOREIGN KEY (id_pessoa) REFERENCES "PESSOA" (id)
        ON DELETE RESTRICT,
    CONSTRAINT chk_chefe_cpf
        CHECK (cpf IS NULL OR cpf ~ '^\d{3}\.\d{3}\.\d{3}-\d{2}$'),
    CONSTRAINT chk_chefe_nis
        CHECK (nis IS NULL OR nis ~ '^\d{11}$'),
    CONSTRAINT chk_chefe_cor_raca
        CHECK (cor_raca IS NULL OR cor_raca IN (
            'branca','preta','parda','amarela','indigena','nao_informado')),
    CONSTRAINT chk_chefe_estado_civil
        CHECK (estado_civil IS NULL OR estado_civil IN (
            'solteiro','casado','divorciado','viuvo','uniao_estavel','outro'))
    -- RN05: nome_social coletado somente para o chefe da família
);
 
CREATE INDEX IF NOT EXISTS idx_chefe_moradia ON "CHEFE_FAMILIA" (id_moradia);
CREATE INDEX IF NOT EXISTS idx_chefe_pessoa  ON "CHEFE_FAMILIA" (id_pessoa);
CREATE INDEX IF NOT EXISTS idx_chefe_cpf     ON "CHEFE_FAMILIA" (cpf);
```
 
**Migration 08 - vulnerabilidade**
 
<div align="center">
<sub>Figura 30 - Migration 8 - Defesa Civil</sub>
<img src="./assets/migration_vulnerabilidade.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

```sql
CREATE TABLE IF NOT EXISTS "VULNERABILIDADE" (
    id                   BIGSERIAL   PRIMARY KEY,
    id_pessoa            BIGINT      NOT NULL UNIQUE,
    tipo_deficiencia     VARCHAR(50) NOT NULL DEFAULT 'nenhuma',
    observacao           TEXT,
    tipo_mobilidade      VARCHAR(50) NOT NULL DEFAULT 'normal',
    necessita_medicacao  BOOLEAN     NOT NULL DEFAULT FALSE,
    medicacao            TEXT,
    gestante             BOOLEAN     NOT NULL DEFAULT FALSE,
    lactante             BOOLEAN     NOT NULL DEFAULT FALSE,
    periodo_gestacao     VARCHAR(50),
    periodo_amamentacao  VARCHAR(50),
    CONSTRAINT fk_vulnerabilidade_pessoa
        FOREIGN KEY (id_pessoa) REFERENCES "PESSOA" (id)
        ON DELETE CASCADE,
    CONSTRAINT chk_vulnerabilidade_deficiencia
        CHECK (tipo_deficiencia IN (
            'motora','visual','auditiva','intelectual','multipla','nenhuma')),
    CONSTRAINT chk_vulnerabilidade_mobilidade
        CHECK (tipo_mobilidade IN ('normal','reduzida','acamado')),
    CONSTRAINT chk_vulnerabilidade_medicacao
        CHECK (
            (necessita_medicacao = FALSE AND medicacao IS NULL)
            OR necessita_medicacao = TRUE),
    CONSTRAINT chk_vulnerabilidade_gestante
        CHECK (
            (gestante = FALSE AND periodo_gestacao IS NULL)
            OR (gestante = TRUE AND periodo_gestacao IS NOT NULL)),
    -- RN11: período gestacional obrigatório se gestante = TRUE
    CONSTRAINT chk_vulnerabilidade_lactante
        CHECK (
            (lactante = FALSE AND periodo_amamentacao IS NULL)
            OR (lactante = TRUE AND periodo_amamentacao IS NOT NULL))
    -- RN11: período amamentação obrigatório se lactante = TRUE
);
 
CREATE INDEX IF NOT EXISTS idx_vulnerabilidade_pessoa      ON "VULNERABILIDADE" (id_pessoa);
CREATE INDEX IF NOT EXISTS idx_vulnerabilidade_mobilidade  ON "VULNERABILIDADE" (tipo_mobilidade);
CREATE INDEX IF NOT EXISTS idx_vulnerabilidade_gestante    ON "VULNERABILIDADE" (gestante);
CREATE INDEX IF NOT EXISTS idx_vulnerabilidade_deficiencia ON "VULNERABILIDADE" (tipo_deficiencia);
```
 
**Migration 09 - animal**
 
<div align="center">
<sub>Figura 31 - Migration 9 - Defesa Civil</sub>
<img src="./assets/migration_animal.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

```sql
CREATE TABLE IF NOT EXISTS "ANIMAL" (
    id          BIGSERIAL    PRIMARY KEY,
    id_moradia  BIGINT       NOT NULL,
    especie     VARCHAR(100) NOT NULL,
    porte       VARCHAR(20),
    quantidade  INTEGER      NOT NULL DEFAULT 1,
    observacoes TEXT,
    CONSTRAINT fk_animal_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA" (id)
        ON DELETE CASCADE,
    CONSTRAINT chk_animal_especie
        CHECK (especie IN ('cao','gato','ave','roedor','reptil','outro')),  -- RN16
    CONSTRAINT chk_animal_porte
        CHECK (porte IS NULL OR porte IN ('pequeno','medio','grande','nao_aplicavel')),
    CONSTRAINT chk_animal_quantidade
        CHECK (quantidade > 0)
);
 
CREATE INDEX IF NOT EXISTS idx_animal_moradia ON "ANIMAL" (id_moradia);
CREATE INDEX IF NOT EXISTS idx_animal_especie ON "ANIMAL" (especie);
```
 
**Migration 10 - foto**
 
<div align="center">
<sub>Figura 32 - Migration 10 - Defesa Civil</sub>
<img src="./assets/migration_foto.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

```sql
CREATE TABLE IF NOT EXISTS "FOTO" (
    id          BIGSERIAL   PRIMARY KEY,
    id_endereco BIGINT      NOT NULL,
    tipo        VARCHAR(50) NOT NULL,
    url         TEXT        NOT NULL,
    CONSTRAINT fk_foto_endereco
        FOREIGN KEY (id_endereco) REFERENCES "ENDERECO" (id)
        ON DELETE CASCADE,
    CONSTRAINT chk_foto_tipo
        CHECK (tipo IN ('fachada','entorno','interior','sinal_risco','outro')),
    CONSTRAINT chk_foto_url
        CHECK (LENGTH(TRIM(url)) > 0)
);
 
CREATE INDEX IF NOT EXISTS idx_foto_endereco ON "FOTO" (id_endereco);
CREATE INDEX IF NOT EXISTS idx_foto_tipo     ON "FOTO" (tipo);
```
 
**Migration 11 - vinculo\_moradia\_pessoa**
 
<div align="center">
<sub>Figura 33 - Migration 11 - Defesa Civil</sub>
<img src="./assets/migration_vinculo.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

```sql
CREATE TABLE IF NOT EXISTS "VINCULO_MORADIA_PESSOA" (
    id                BIGSERIAL    PRIMARY KEY,
    id_moradia        BIGINT       NOT NULL,
    id_profissional   BIGINT,
    id_pessoa         BIGINT,
    entidade_alterada VARCHAR(100),
    campo_alterado    VARCHAR(100),
    valor_anterior    TEXT,
    valor_novo        TEXT,
    motivo_alteracao  TEXT,
    data_alteracao    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status_vinculo    VARCHAR(50)  NOT NULL DEFAULT 'ativo',
    data_inicio       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_fim          TIMESTAMP,
    CONSTRAINT fk_vinculo_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA" (id)
        ON DELETE CASCADE,
    CONSTRAINT fk_vinculo_profissional
        FOREIGN KEY (id_profissional) REFERENCES "PROFISSIONAL" (id)
        ON DELETE SET NULL,
    CONSTRAINT fk_vinculo_pessoa
        FOREIGN KEY (id_pessoa) REFERENCES "PESSOA" (id)
        ON DELETE SET NULL,
    CONSTRAINT chk_vinculo_status
        CHECK (status_vinculo IN ('ativo','inativo','transferido','historico')),
    CONSTRAINT chk_vinculo_data_fim
        CHECK (data_fim IS NULL OR data_fim >= data_inicio)
    -- RN08 e RN09: registros de auditoria nunca são excluídos
);
 
CREATE INDEX IF NOT EXISTS idx_vinculo_moradia      ON "VINCULO_MORADIA_PESSOA" (id_moradia);
CREATE INDEX IF NOT EXISTS idx_vinculo_pessoa       ON "VINCULO_MORADIA_PESSOA" (id_pessoa);
CREATE INDEX IF NOT EXISTS idx_vinculo_profissional ON "VINCULO_MORADIA_PESSOA" (id_profissional);
CREATE INDEX IF NOT EXISTS idx_vinculo_status       ON "VINCULO_MORADIA_PESSOA" (status_vinculo);
CREATE INDEX IF NOT EXISTS idx_vinculo_data         ON "VINCULO_MORADIA_PESSOA" (data_alteracao DESC);
```

### <a name="c3-6-4"></a>3.6.4. Consultas SQL e lógica proposicional 

&nbsp; Os métodos de consulta em um banco de dados permitem buscar, filtrar, atualizar e remover informações de acordo com condições definidas. No contexto do GeoRisco Santo André, essas consultas são utilizadas para apoiar funcionalidades como busca de famílias em áreas de risco, identificação de perfis vulneráveis, atualização de prioridade de atendimento e limpeza de registros temporários do sistema.

&nbsp; Para construir essas consultas, utiliza-se a lógica proposicional, área da matemática que trabalha com proposições que podem assumir apenas dois valores: verdadeiro ou falso. Em SQL, essas proposições aparecem principalmente na cláusula `WHERE`, sendo combinadas por operadores lógicos como `AND`, `OR`, `NOT`, `LIKE` e `IN`.

&nbsp; Dentre os operadores lógicos utilizados nas consultas SQL do sistema, temos:

<div align="center">
<sub>Quadro 14: Operadores SQL e lógica proposicional</sub>

| Operador SQL | Relação com lógica proposicional | Explicação |
| ------------ | -------------------------------- | ---------- |
| **AND** | Conjunção $\land$ | Retorna verdadeiro apenas quando todas as condições são verdadeiras. |
| **OR** | Disjunção $\lor$ | Retorna verdadeiro quando pelo menos uma das condições é verdadeira. |
| **NOT** | Negação $\neg$ | Inverte o valor lógico de uma condição. |
| **LIKE** | Proposição de correspondência textual | Retorna verdadeiro quando um texto corresponde a um padrão definido. |
| **IN** | Proposição de pertencimento | Retorna verdadeiro quando um valor pertence a um conjunto de opções. |

<sup>Fonte: Material produzido pelos autores (2026).</sup>
</div>

&nbsp; Dentro do banco de dados do GeoRisco Santo André, foram utilizadas as seguintes consultas SQL:

```SQL
-- Consulta 1: Seleção de moradores em condição de prioridade
SELECT
    m.id,
    m.nome,
    m.gestante,
    m.acamado
FROM moradores m
WHERE m.gestante = TRUE
OR m.acamado = TRUE;

-- Consulta 2: Seleção de relatórios solicitados por usuários autorizados
SELECT
    r.id,
    r.data_geracao,
    u.nome,
    u.perfil
FROM relatorios r
JOIN usuarios u ON r.id_usuario = u.id
WHERE (
    u.perfil IN ('Gestor', 'Coordenador')
    OR u.nome LIKE 'Ana%'
)
AND r.solicitacao_relatorio = TRUE;

-- Consulta 3: Exclusão de fotos selecionadas de uma casa, desde que não sejam evidências oficiais
DELETE FROM fotos_casas
WHERE id_foto IN ($1, $2, $3)
AND id_casa = $4
AND solicitacao_exclusao = TRUE
AND NOT (evidencia_vistoria = TRUE);

-- Consulta 4: Atualização do cadastro de família para inativo quando há saída registrada e ausência de pendências
UPDATE familias
SET status_cadastro = 'inativo',
    data_inativacao = NOW()
WHERE status_cadastro = 'ativo'
AND saiu_residencia = TRUE
AND NOT (possui_pendencia_atendimento = TRUE);

-- Consulta 5: Atualização do status de sincronização de cadastros pendentes ou com falha temporária
UPDATE sincronizacoes_pendentes
SET status_sincronizacao = 'sincronizado',
    data_sincronizacao = NOW()
WHERE internet_ativa = TRUE
AND (
    status_sincronizacao = 'pendente'
    OR status_sincronizacao LIKE 'falha_temporaria%'
)
AND NOT (possui_erro_critico = TRUE);
```

<div align="center">
<sub>Quadro 15: Tabela verdade 1</sub>

#1 | Essa consulta seleciona moradores que possuem prioridade de atendimento por estarem em condição de vulnerabilidade. A condição será verdadeira quando o morador for gestante ou estiver acamado.
--- | ---
**Expressão SQL** | SELECT m.id, m.nome, m.gestante, m.acamado <br> FROM moradores m <br> WHERE m.gestante = TRUE <br> OR m.acamado = TRUE;
**Proposições lógicas** | $A$: `m.gestante = TRUE`, ou seja, o morador é gestante <br> $B$: `m.acamado = TRUE`, ou seja, o morador está acamado
**Conectivo lógico utilizado** | `OR`, representado por $\lor$, indicando que basta uma das condições ser verdadeira para que o morador seja retornado na consulta.
**Expressão lógica proposicional** | $A \lor B$
**Tabela Verdade** | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$(A \lor B)$</th> </tr> </thead> <tbody> <tr> <td>V</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> </tr> <tr> <td>F</td> <td>F</td> <td>F</td> </tr> </tbody> </table>

<sup>Fonte: Material produzido pelos autores (2026).</sup>
</div>

<div align="center">
<sub>Quadro 16: Tabela verdade 2</sub>

#2 | Essa consulta seleciona relatórios solicitados por usuários autorizados. O relatório será retornado quando existir uma solicitação de relatório e, além disso, o usuário tiver perfil pertencente ao conjunto permitido ou nome iniciado por “Ana”.
--- | ---
**Expressão SQL** | SELECT r.id, r.data_geracao, u.nome, u.perfil <br> FROM relatorios r <br> JOIN usuarios u ON r.id_usuario = u.id <br> WHERE (u.perfil IN ('Gestor', 'Coordenador') <br> OR u.nome LIKE 'Ana%') <br> AND r.solicitacao_relatorio = TRUE;
**Proposições lógicas** | $A$: `u.perfil IN ('Gestor', 'Coordenador')`, ou seja, o perfil do usuário pertence ao conjunto de perfis autorizados <br> $B$: `u.nome LIKE 'Ana%'`, ou seja, o nome do usuário começa com “Ana” <br> $C$: `r.solicitacao_relatorio = TRUE`, ou seja, existe solicitação de relatório
**Conectivos lógicos utilizados** | `IN` representa pertencimento a um conjunto; `LIKE` representa correspondência textual; `OR`, representado por $\lor$, indica alternativa entre perfil autorizado ou nome correspondente; `AND`, representado por $\land$, exige que também exista solicitação de relatório.
**Expressão lógica proposicional** | $(A \lor B) \land C$
**Tabela Verdade** | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$(A \lor B)$</th> <th>$((A \lor B) \land C)$</th> </tr> </thead> <tbody> <tr> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> </tbody> </table>

<sup>Fonte: Material produzido pelos autores (2026).</sup>
</div>

<div align="center">
<sub>Quadro 17: Tabela verdade 3</sub>

#3 | Essa consulta remove fotos selecionadas vinculadas a uma casa. A exclusão só ocorrerá quando a foto pertencer ao conjunto de identificadores informados, estiver associada à casa selecionada, houver solicitação de exclusão e a imagem não estiver marcada como evidência oficial de vistoria.
--- | ---
**Expressão SQL** | DELETE FROM fotos_casas <br> WHERE id_foto IN ($1, $2, $3) <br> AND id_casa = $4 <br> AND solicitacao_exclusao = TRUE <br> AND NOT (evidencia_vistoria = TRUE);
**Proposições lógicas** | $A$: `id_foto IN ($1, $2, $3)`, ou seja, a foto pertence ao conjunto de fotos selecionadas <br> $B$: `id_casa = $4`, ou seja, a foto pertence à casa selecionada <br> $C$: `solicitacao_exclusao = TRUE`, ou seja, existe solicitação de exclusão da foto <br> $D$: `evidencia_vistoria = TRUE`, ou seja, a foto é uma evidência oficial de vistoria
**Conectivos lógicos utilizados** | `IN` representa pertencimento a um conjunto; `AND`, representado por $\land$, exige que as condições sejam verdadeiras simultaneamente; `NOT`, representado por $\neg$, nega a condição de evidência oficial de vistoria.
**Expressão lógica proposicional** | $A \land B \land C \land \neg D$
**Tabela Verdade** | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$D$</th> <th>$\neg D$</th> <th>$(A \land B \land C \land \neg D)$</th> </tr> </thead> <tbody> <tr> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> </tr> </tbody> </table>

<sup>Fonte: Material produzido pelos autores (2026).</sup>
</div>

<div align="center">
<sub>Quadro 18: Tabela verdade 4</sub>

#4 | Essa consulta atualiza o cadastro de uma família para inativo. A atualização só ocorrerá quando o cadastro estiver ativo, a família tiver saído da residência e não existir pendência de atendimento associada à família.
--- | ---
**Expressão SQL** | UPDATE familias <br> SET status_cadastro = 'inativo', data_inativacao = NOW() <br> WHERE status_cadastro = 'ativo' <br> AND saiu_residencia = TRUE <br> AND NOT (possui_pendencia_atendimento = TRUE);
**Proposições lógicas** | $A$: `status_cadastro = 'ativo'`, ou seja, o cadastro da família está ativo <br> $B$: `saiu_residencia = TRUE`, ou seja, a família saiu da residência <br> $C$: `possui_pendencia_atendimento = TRUE`, ou seja, existe pendência de atendimento associada à família
**Conectivos lógicos utilizados** | `AND`, representado por $\land$, exige que as condições principais sejam verdadeiras; `NOT`, representado por $\neg$, nega a existência de pendência de atendimento.
**Expressão lógica proposicional** | $A \land B \land \neg C$
**Tabela Verdade** | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$\neg C$</th> <th>$(A \land B \land \neg C)$</th> </tr> </thead> <tbody> <tr> <td>V</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> </tr> </tbody> </table>

<sup>Fonte: Material produzido pelos autores (2026).</sup>
</div>

<div align="center">
<sub>Quadro 19: Tabela verdade 5</sub>

#5 | Essa consulta atualiza o status de sincronização de cadastros quando a internet está ativa. O registro será marcado como sincronizado quando estiver pendente ou apresentar falha temporária de sincronização, desde que não exista erro crítico.
--- | ---
**Expressão SQL** | UPDATE sincronizacoes_pendentes <br> SET status_sincronizacao = 'sincronizado', data_sincronizacao = NOW() <br> WHERE internet_ativa = TRUE <br> AND (status_sincronizacao = 'pendente' <br> OR status_sincronizacao LIKE 'falha_temporaria%') <br> AND NOT (possui_erro_critico = TRUE);
**Proposições lógicas** | $A$: `internet_ativa = TRUE`, ou seja, há conexão ativa com a internet <br> $B$: `status_sincronizacao = 'pendente'`, ou seja, o cadastro está pendente de sincronização <br> $C$: `status_sincronizacao LIKE 'falha_temporaria%'`, ou seja, o cadastro apresenta falha temporária de sincronização <br> $D$: `possui_erro_critico = TRUE`, ou seja, o cadastro possui erro crítico
**Conectivos lógicos utilizados** | `AND`, representado por $\land$, exige que as condições principais sejam verdadeiras; `OR`, representado por $\lor$, permite sincronizar cadastros pendentes ou com falha temporária; `LIKE` representa correspondência textual; `NOT`, representado por $\neg$, nega a existência de erro crítico.
**Expressão lógica proposicional** | $A \land (B \lor C) \land \neg D$
**Tabela Verdade** | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$D$</th> <th>$(B \lor C)$</th> <th>$\neg D$</th> <th>$(A \land (B \lor C) \land \neg D)$</th> </tr> </thead> <tbody> <tr> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>F</td> <td>V</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>F</td> <td>V</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>V</td> <td>F</td> </tr> </tbody> </table>

<sup>Fonte: Material produzido pelos autores (2026).</sup>
</div>

## <a name="c3-7"></a>3.7. WebAPI e endpoints 

&emsp;A documentação navegável da WebAPI foi implementada no próprio backend e pode ser acessada localmente pela rota `GET /docs`. A página HTML é gerada por `src/views/documentacao-api.view.ts`, servida pelo controller `src/controllers/visualizacao.controller.ts` e registrada em `src/routes/visualizacao.routes.ts`.

&emsp;Essa documentação não é uma interface de uso final do sistema. Ela é uma página técnica para consulta da WebAPI, contendo, para cada endpoint implementado: endereço, método HTTP, headers relevantes, parâmetros de entrada, body, formato de resposta, status codes possíveis e vinculação explícita ao RF correspondente. Endpoints técnicos, como `/docs`, `/docs/swagger.json` e `/health`, aparecem com a indicação "Endpoint de infraestrutura - sem RF de negócio associado.".

&emsp;Modelo de autenticação do protótipo: o backend ainda não usa tokens. A identidade da requisição é declarada pelos headers `x-user-profile` e `x-profissional-id`. O header `x-user-profile` aceita `agente_campo`, `analista` e `gestor`; quando ausente, o backend assume `agente_campo`. O header `x-profissional-id` recebe o número do profissional e é usado em operações com histórico e auditoria.

Formato padrão de erro:

```json
{
  "erro": "Mensagem descritiva do erro",
  "detalhes": ["Exemplo de detalhe de validação"]
}
```

| Método | Endpoint | Headers relevantes | Parâmetros/body | Resposta/status | RF associado |
|---|---|---|---|---|---|
| GET | `/docs` | `Accept: text/html` | Sem body | `200` HTML da documentação | Endpoint de infraestrutura - sem RF de negócio associado. |
| GET | `/docs/swagger.json` | `Accept: application/json` | Sem body | `200` documento OpenAPI usado pela Swagger UI | Endpoint de infraestrutura - sem RF de negócio associado. |
| GET | `/health` | `Accept: application/json` | Sem body | `200` status da API e configuração Supabase | Endpoint de infraestrutura - sem RF de negócio associado. |
| POST | `/familias` | `Content-Type: application/json`, `x-user-profile`, `x-profissional-id` | Body JSON com `idProfissional`, `moradia`, `endereco`, `construcao`, `avaliacaoRisco`, `responsavel`, `membros`, `fotos` e `animais` | `201` família cadastrada; `400` validação; `500` persistência | RF001, RF003, RF004, RF005, RF007, RF013, RF014, RF015, RF016, RF018; RN01, RN04, RN06, RN07, RN12, RN14, RN16 |
| POST | `/familias/sincronizar` | `Content-Type: application/json`, `x-user-profile`, `x-profissional-id` | Body JSON `{ "cadastros": [...] }` | `200` sincronização concluída ou concluída com falhas parciais; `400` lote inválido; `500` persistência | RF002; RN02, RN03 |
| POST | `/familias/prioridade` | `Content-Type: application/json`, `x-user-profile` | Body JSON com `grauRisco`, `responsavel` e/ou `moradores`/`membros` | `200` prioridade e pontuação calculadas; `500` erro interno | RF005; RN06, RN07 |
| GET | `/familias/mapa` | `Accept: application/json`, `x-user-profile` | Query opcional: `bairro`, `area_risco`, `setor_risco`, `grau_risco`, `prioridade`, `vulnerabilidade`, `tipo_mobilidade`, `gestante`, `lactante`, `incluir_inativos` | `200` pontos de mapa e alertas; `400` filtros inválidos; `500` persistência | RF006; RN15 |
| GET | `/familias` | `Accept: application/json`, `x-user-profile` | Query opcional: `pagina`, `limite`, `incluir_inativos`, `nome`, `bairro`, `area_risco`, `setor_risco`, `grau_risco`, `vulnerabilidade`, `tipo_mobilidade`, `tipo_deficiencia`, `gestante`, `lactante`, `prioridade` | `200` listagem paginada; `400` filtros inválidos; `500` persistência | RF010 |
| GET | `/familias/busca` | `Accept: application/json`, `x-user-profile` | Mesmos filtros de `GET /familias` | `200` registros ordenados por prioridade; `400` filtros inválidos; `500` persistência | RF011; RN10 |
| GET | `/familias/desatualizadas` | `Accept: application/json`, `x-user-profile` | Query opcional: `data_referencia=YYYY-MM-DD`; se ausente, usa a data atual do servidor | `200` cadastros desatualizados; `400` data de referência inválida; `500` persistência | RF020; RN17 |
| GET | `/familias/:id/historico` | `Accept: application/json`, `x-user-profile` | Path `id`; query: nenhum | `200` histórico; `400` id inválido; `403` perfil sem permissão; `404` família não encontrada; `500` persistência | RF017; RN09, RN10 |
| GET | `/familias/:id` | `Accept: application/json`, `x-user-profile` | Path `id`; sem body | `200` agregado da família; `400` id inválido; `404` família não encontrada; `500` persistência | RF010 |
| POST | `/familias/:id/saude` | `Content-Type: application/json`, `x-user-profile`, `x-profissional-id` | Path `id`; body JSON com `pessoaId`, mobilidade, deficiência, gestante, lactante e medicação | `201` vulnerabilidade registrada; `400` id ou validação inválidos; `404` pessoa/família não encontrada; `500` persistência | RF004, RF009; RN06, RN11 |
| POST | `/familias/:id/fotos` | `Content-Type: application/json`, `x-user-profile` | Path `id`; body JSON com `tipo` e `url` | `201` foto cadastrada; `400` id ou validação inválidos; `404` endereço/família não encontrado; `500` persistência | RF013 |
| DELETE | `/familias/:id/fotos/:fotoId` | `Accept: application/json`, `x-user-profile` | Path `id` e `fotoId`; query: nenhum; sem body | `200` foto removida; `400` id ou fotoId inválidos; `403` perfil sem permissão; `404` família/foto não encontrada; `500` persistência | RF013; RN10 |
| POST | `/familias/:id/animais` | `Content-Type: application/json`, `x-user-profile` | Path `id`; body JSON `{ "animais": [...] }` ou array direto `[...]` | `201` animais cadastrados; `400` id ou validação inválidos; `403` cadastro inativo; `404` família não encontrada; `500` persistência | RF018; RN16 |
| PUT | `/familias/:id/responsavel` | `Content-Type: application/json`, `x-user-profile`, `x-profissional-id` | Path `id`; body JSON com dados do responsável e `idProfissional` | `200` responsável atualizado; `400` id, payload ou auditoria inválidos; `403` perfil sem permissão; `404` família/responsável não encontrado; `500` persistência | RF014, RF017; RN05, RN10 |
| PUT | `/familias/:id/residencia` | `Content-Type: application/json`, `x-user-profile`, `x-profissional-id` | Path `id`; body JSON com `endereco`, `construcao`, `avaliacaoRisco`, `idProfissional` e `motivoAlteracao` | `200` residência atualizada; `400` id, payload ou auditoria inválidos; `403` perfil sem permissão; `404` família não encontrada; `500` persistência | RF015, RF016, RF017; RN10 |
| POST | `/familias/:id/transferir-moradores` | `Content-Type: application/json`, `x-user-profile`, `x-profissional-id` | Path `id`; body JSON com `idMoradiaDestino` ou `idChefeDestino`, `idProfissional` e `motivoAlteracao` | `200` moradores transferidos; `400` id, destino ou payload inválidos; `403` perfil sem permissão; `404` família/destino não encontrado; `500` persistência | RF017; RN04, RN09, RN10 |
| PUT | `/familias/:id/inativar` | `Content-Type: application/json`, `x-user-profile`, `x-profissional-id` | Path `id`; body JSON com `idProfissional` e `motivoAlteracao` | `200` cadastro inativado; `400` id ou auditoria inválidos; `403` perfil sem permissão; `404` família não encontrada; `409` família já inativa; `500` persistência | RF021; RN08, RN09, RN10 |
| PUT | `/familias/:id` | `Content-Type: application/json`, `x-user-profile`, `x-profissional-id` | Path `id`; body JSON parcial do agregado de família | `200` cadastro atualizado; `400` id, payload ou auditoria inválidos; `403` perfil sem permissão; `404` família não encontrada; `500` persistência | RF017; RN09, RN10 |
| POST | `/imoveis/:id/sinais-risco` | `Content-Type: application/json`, `x-user-profile` | Path `id`; body JSON com `avaliacaoRisco` e foto opcional | `201` sinais registrados; `400` id ou payload inválidos; `404` família/endereço não encontrado; `500` persistência | RF016 |
| GET | `/relatorios/exportar` | `Accept: text/csv`, `x-user-profile: analista \| gestor` | Query opcional: filtros de família, como `bairro`, `grau_risco`, `prioridade`, `gestante`, `lactante`, `incluir_inativos` | `200` CSV; `400` filtros inválidos; `403` perfil sem permissão; `500` persistência | RF019; RN10 |
| GET | `/territorios/:id/resumo` | `Accept: application/json`, `x-user-profile` | Path `id`; sem body | `200` resumo territorial; `500` persistência | RF012; RN13 |
| GET | `/usuarios/permissoes` | `Accept: application/json`, `x-user-profile` opcional | Query opcional `perfil=agente_campo|analista|gestor`; a query tem precedência sobre o header nessa rota | `200` perfil e permissões | RF008; RN10 |

&emsp;Os exemplos completos de body com tipos de dados inline, formatos de resposta de sucesso e exemplos de resposta de erro estão disponíveis diretamente na página `http://localhost:3000/docs` quando o backend está em execução.

## <a name="c3-9"></a>3.9. Matriz de Rastreabilidade (RTM) 

&ensp;A Matriz de Rastreabilidade (RTM) consolida a conexão entre as necessidades dos usuários e os componentes técnicos desenvolvidos, garantindo a cobertura total do sistema em todas as suas etapas. Ela estabelece um fluxo lógico que vincula os requisitos funcionais e as regras de negócio aos seus respectivos endpoints, interfaces e planos de validação. Ao assegurar que cada funcionalidade possua uma comprovação técnica e evidência de teste correspondente, esta matriz atua como uma ferramenta de controle de qualidade que previne lacunas no desenvolvimento e garante que o software atenda rigorosamente aos critérios de segurança e eficiência exigidos na gestão de áreas de risco.

| Persona / User Story | RF | RN | Endpoint | Fluxo funcional relacionado | Teste | Evidência | Status |
|---------|----|----|----------|------------------------------|-------|-----------|--------|
| Jorge Faria (US01)| RF001 | RN01, RN13 | `POST /familias` | Cadastro familiar | DTO e rota integrada ao banco | Validação de payload obrigatório, endereço, moradia e rollback em caso de falha de constraint.| Implementado |
| Jorge Faria  (US01)| RF002 | RN02, RN03 | `POST /familias/sincronizar` | Sincronização offline | Teste de lote no backend | Validação de pacotes offline, isolamento de cadastros corrompidos e log de sucesso parcial. | Implementado |
| Jorge Faria (US01) | RF003 | RN04, RN11 | `POST /familias` | Cadastro de moradores | Validação de payload do núcleo familiar |Payload contempla responsável, membros e grau de parentesco estrito em relação ao chefe. | Implementado |
|Jorge Faria (US02/US03) | RF004 | RN06 | `POST /familias`; `POST /familias/{id}/saude` | Registro de saúde e vulnerabilidades | Regra de negócio e gatilho de prioridade | Valida mobilidade reduzida/acamado e dispara gatilho automático para prioridade máxima. | Implementado |
| Nayara Macedo (US06) | RF005 | RN06 | `POST /familias/prioridade`; `POST /familias` | Priorização de evacuação | Testes unitários do cálculo algorítmico no service | Valida e gera sugestão pontuada de prioridade por mobilidade; flexibilidade para ajuste humano. | Implementado |
| Jorge Faria (US01) | RF006 | — | `POST /familias` | Mapa georreferenciado | Persistência de dados GPS| Coordenadas capturadas e salvas na coluna do tipo `POINT` (tabela `ENDERECO` do banco). | Implementado |
| Nayara Macedo (US04) | RF007 | RN09 | `GET /usuarios/permissoes` | Permissões de acesso | Middleware de autorização por rota | Bloqueio de acessos administrativos; validação retorna` HTTP 403 Forbidden` para perfis inválidos. | Implementado |
| Jorge Faria (US02)| RF008 | RN10 | `POST /familias/{id}/saude` | Registro de gestante/lactante | Validação condicional via DTO de saúde | Retorna erro `HTTP 400` se a flag de gestante/lactante estiver ativa sem a declaração do período. | Implementado |
| Nayara Macedo (US04) | RF009 | — | `GET /familias`; `GET /familias/{id}` | Listagem e detalhe de cadastros | Consultas parametrizadas com paginação limite | Estrutura de leitura atômica de agregados familiares ativos persistidos no Supabase. | Implementado |
| Nayara Macedo (US04/US06) | RF010 | — | `GET /familias/busca` | Busca e filtros compostos| Normalização de filtros no repositório| Permite cruzamentos avançados e combináveis de nomes, bairros, setores de risco e vulnerabilidades. | Implementado |
| Nayara Macedo (US05)| RF011 | RN12 | `GET /territorios/{id}/resumo` | Consulta por território/setor| Service de território e conversão de idade |Realiza contagem populacional automatizada por faixa etária baseada na data de nascimento. | Implementado |
| Jorge Faria (US07)| RF012 | — | `POST /familias/{id}/fotos` | Registro de fotos da moradia | Validação de payload de mídias | Upload roteado e URLs públicas vinculadas de forma definitiva ao endereço da residência. | Implementado |
| Jorge Faria (US01) | RF013 | RN05 | `POST /familias/` | Nome social e apelido | DTO de cadastro estendido | Aceita e persiste campos de identificação de nome social e apelido para todos os membros da moradia. | Implementado |
| Jorge Faria (US08) | RF014 | — | `POST /familias`; `PUT /familias/{id}/residencia` | Dados da residência | DTO e rota de atualização cadastral| Captura e armazena o tempo de residência declarado da família no local monitorado. | Implementado |
| Jorge Faria (US07) | RF015 | — | `POST /imoveis/{id}/sinais-risco` |Sinais de risco do imóvel | DTO e rota específica de sinais| Registra anomalias físicas e patologias estruturais observadas (rachaduras, infiltrações) na vistoria. | Implementado |
| Jorge Faria (US08) | RF016 | RN08 |`PUT /familias/{id}` | Edição de cadastros | Logs detalhados de auditoria no service | Gravação automatizada na tabela de log registrando valor_anterior e valor_novo para cada edição. | Implementado |
| Jorge Faria (US09)| RF017 | RN14 | `POST /familias/{id}/animais` | /familias/{id}/animais	Cadastro de animais domésticos| Validação de array e check constraint |	Exige a especificação da espécie do pet (tabela ANIMAL) para apoiar o planejamento logístico de resgate. | Implementado |
| Nayara Macedo (US10) | RF018 | RN09 | `GET /relatorios/exportar` | Relatórios e exportação CSV| Testes de stream de dados e permissão | Geração e extração física de arquivos em formato .csv via painel do gestor (bloqueado para agentes). | Implementado |
| Nayara Macedo (US11) | RF019 | RN07, RN08 | `PUT /familias/{id}/inativar` | Inativação de cadastro | Rota de atualização lógica com log ativo | Altera coluna status = 'inativo' na tabela MORADIA; dados e histórico preservados sem exclusão física. | Implementado |


# <a name="c4"></a>4. Desenvolvimento da Aplicação Web

## <a name="c4-1"></a>4.1. Primeira versão da aplicação web 

### O que foi implementado

No decorrer da Sprint 3, foram produzidos os seguintes artefatos e entregas técnicas:

**Design e Prototipação:** Foi elaborado o guia de estilo (seção 3.4) da aplicação, estabelecendo as diretrizes visuais de identidade do sistema, incluindo paleta de cores, tipografia e componentes de interface. Em complemento, foi desenvolvido o protótipo de alta fidelidade (seção 3.5) no Figma, com foco no alinhamento entre os formulários das telas e as definições estruturais do backend.

**Modelagem de Arquitetura e Sequências:** Foi produzido o diagrama de arquitetura (seção 3.2.1), documentando a estrutura de camadas do sistema, os componentes principais e as relações entre frontend, backend e banco de dados. Em complemento, realizou-se a modelagem de diagramas de sequência UML (seção 3.2.4) cobrindo dez fluxos de interação distintos do sistema, incluindo fluxos primários e alternativos, com revisão e alinhamento frente ao diagrama de casos de uso elaborado nas sprints anteriores. Foi desenvolvido também o diagrama de atividades ou estados (seção 3.2.5) para representação do comportamento dinâmico de processos-chave.

**Rastreabilidade:** A Matriz de Rastreabilidade (RTM) foi elaborada e submetida a revisões iterativas, garantindo a consistência entre requisitos funcionais, regras de negócio, endpoints e telas da aplicação.

**Desenvolvimento de Backend:** Foi realizada a criação de novos endpoints da API REST, bem como a revisão e refinamento dos endpoints previamente implementados. Foram configurados exemplos de requisição no Thunder Client para suporte à validação manual. Procedeu-se à execução de *builds* e testes automatizados com o objetivo de garantir a retrocompatibilidade e a integridade do sistema frente às novas implementações.

### O que não foi concluído

Todas as entregas planejadas para a Sprint 3 foram concluídas dentro do período estabelecido. Não há itens pendentes ou funcionalidades em aberto originados nesta sprint. Os trabalhos previstos para as próximas sprints (descritos adiante) constituem escopo natural dos planejamentos subsequentes, e não represam débitos técnicos desta entrega.

### Dificuldades técnicas enfrentadas

**Curva de aprendizado na arquitetura em camadas:** Identificou-se uma curva de aprendizado inicial na compreensão da separação de responsabilidades da arquitetura adotada no backend. A distinção entre as responsabilidades de cada camada — *Controllers* (recebimento e roteamento de requisições), *Routes* (definição de caminhos), *Services* (implementação das regras de negócio), *DTOs* (validação e transformação de dados), *Repositories* (acesso ao banco de dados) e *Utils* (funções auxiliares) — demandou esforço de nivelamento técnico antes que a produtividade de desenvolvimento atingisse ritmo sustentável. Tal dificuldade foi superada ao longo da sprint com a prática incremental e a revisão conjunta dos artefatos de código.

**Desafios de arquitetura e integração:** A aplicação prática de conceitos teóricos revelou-se um ponto de fricção, especialmente no que diz respeito à modelagem de alocação de dados e às preocupações com o potencial de sobrecarga da API decorrente do volume de requisições. A necessidade de adaptar referências teóricas às tecnologias específicas do projeto, mantendo como critérios norteadores a escalabilidade e a performance, exigiu iterações de revisão arquitetural que foram endereçadas e resolvidas no decorrer da sprint.

**Alinhamento entre artefatos de modelagem:** A conciliação entre os diagramas de sequência UML e o diagrama de casos de uso demandou sessões adicionais de revisão para garantir a coerência e rastreabilidade entre os dois níveis de abstração, sendo o alinhamento alcançado antes do encerramento da sprint.

**Prototipação e backend:** O alinhamento entre as telas do protótipo de alta fidelidade e as estruturas de dados definidas no backend exigiu esforço de sincronização entre as frentes de design e engenharia, superado por meio de revisões conjuntas e padronização dos contratos de interface durante a própria sprint.

### Feedback do Parceiro (Sprint Review 3 — Defesa Civil de Santo André)

Na apresentação realizada à Defesa Civil de Santo André ao encerramento da Sprint 3, coletou-se feedback positivo quanto à qualidade e apropriação dos artefatos técnicos produzidos. A equipe validou que o protótipo e a arquitetura modelada refletem adequadamente o fluxo operacional de cadastro e busca de famílias em áreas de risco.

No contexto dessa validação, a Defesa Civil solicitou ajustes e clarificações nas seguintes frentes, que serão incorporadas na Sprint 4:

**Estrutura de dados de identificação de pessoas:** Confirmou-se a necessidade de diferenciar explicitamente os campos *apelido* e *nome social* como atributos distintos no modelo de Pessoa, permitindo que agentes de campo capturem formas alternativas de identificação usadas pela população. Simultaneamente, foi confirmado que o CPF é obrigatório para todos os membros da família, inclusive menores, para efeito de rastreamento e priorização em situações de evacuação.

**Filtros de busca e consulta:** Os filtros de busca devem ser expandidos para incluir: (i) área de risco, (ii) chefe de família (por nome ou CPF), (iii) nome completo ou apelido, (iv) CPF e (v) endereço. Esses critérios devem ser combinados (filtros compostos) para permitir cruzamentos ágeis em contextos de emergência. As telas de resultado devem exibir, no mínimo: nome, data de nascimento e endereço da pessoa consultada.

**Reavaliação do modelo de risco do imóvel:** Após discussão, foi decidido remover o campo *grau de risco do imóvel* (GrauRiscoCasa) do modelo, uma vez que o sistema já captura a classificação de área de risco (R1, R2, R3) em nível territorial, reduzindo redundância e simplificando a captura de dados em campo.

**Automação e edição manual de vulnerabilidades:** O módulo de vulnerabilidade deverá suportar dois modos: (i) automação parcial, onde o sistema sugere vulnerabilidades com base em características estruturais da moradia e composição demográfica da família, e (ii) edição manual, permitindo que agentes de campo confirme, desconfirme ou complemente as sugestões de forma contextualizada à realidade observada.

### Próximos passos

A partir do feedback coletado com a Defesa Civil de Santo André durante a review, a equipe irá focar nos seguintes ajustes e consolidações:

**Validação operacional dos fluxos:** O sistema será testado em ambiente integrado (frontend + backend + banco de dados) com os casos de uso reais da Defesa Civil, validando se os dez fluxos modelados refletem adequadamente o trabalho de campo e o atendimento de emergência. Essa validação pode gerar solicitações de refinamento na ordem de prioridades ou na estrutura dos formulários, que serão incorporadas iterativamente.

**Segunda versão funcional:** Consolidação da aplicação com os módulos centrais (cadastro de famílias, filtros de busca, georreferenciamento) operacionais ponta a ponta, incorporando os ajustes solicitados pelo parceiro, conforme escopo acordado para a Sprint 4.

**Atualização da documentação técnica:** As seções 3.1.3, 3.1.4, 3.2.1, 3.2.3, 3.6 e 3.7 do WAD serão revisadas para refletir as decisões arquiteturais finalizadas e incorporar qualquer ajuste decorrente dos feedbacks coletados.

**Meta de funcionalidade:** Ao final da próxima sprint, o sistema deverá estar em condições de ser testado em campo ou em ambiente de simulação pela Defesa Civil, com fluxos principais executáveis, filtros operacionais e lógica de vulnerabilidade funcionando de forma integrada, com testes documentados que garantam a integridade das operações críticas.


## <a name="c4-2"></a>4.2. Segunda versão da aplicação web 

### O que foi implementado

Durante a Sprint 4, as atividades concentraram-se na integração dos componentes da aplicação, conectando a interface (frontend), a API (backend) e o banco de dados (Supabase) para consolidar o fluxo operacional do sistema. As principais entregas foram:

**Ajustes de Escopo e Regras de Negócio:** Em conformidade com as diretrizes alinhadas junto à Defesa Civil de Santo André, alterou-se a abordagem analítica do sistema; descontinuou-se a avaliação do risco do imóvel para focar na determinação do grau de vulnerabilidade de cada família, com base nas condições de saúde, mobilidade e idade dos indivíduos. Adicionalmente, o formulário foi adaptado para viabilizar o registro de nome social e apelido para todos os membros residentes na moradia.

**Integridade Operacional de Persistência:** Todos os 19 requisitos funcionais do escopo encontram-se salvando as informações diretamente no banco de dados. Implementou-se uma rotina de controle no backend para que, diante de qualquer inconsistência no registro dos moradores, o sistema cancele automaticamente a operação de cadastro da moradia e do endereço, impedindo a persistência de dados fragmentados ou incompletos na base.

**Gerenciamento de Ciclo de Vida de Formulários:** Corrigiu-se o comportamento do formulário de cadastro para que, a cada nova inicialização ou conclusão de fluxo, os estados e campos sejam redefinidos, evitando a permanência de dados residuais na tela. Estabeleceu-se também a captura dinâmica do ID do profissional logado no dispositivo e adicionou-se a sanitização automática do campo de renda, substituindo vírgulas por pontos para prevenir falhas de tipagem numérica no servidor.

**Busca Composta e Desduplicação Visual:** Desenvolveu-se a interface de busca avançada do perfil de gestão, permitindo a realização de pesquisas por meio de filtros combinados (como nome, bairro e vulnerabilidades). Paralelamente, solucionou-se uma inconsistência visual no painel do agente onde os registros recentes apareciam duplicados em decorrência de oscilações na conectividade; a falha foi corrigida com a implementação de um mecanismo de filtragem ativa no código para impedir a renderização repetida do mesmo cadastro.

<div align="center">
<sub>Figura 34 - Painel de gestão com listagem estruturada de famílias cadastradas.</sub>
<img src="assets/visaoGeralGestor.jpeg">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

<div align="center">
<sub>Figura 35 - Interface de busca composta com filtros.</sub>
<img src="assets/filtros.jpeg">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

<div align="center">
<sub>Figura 36 - Campo de inclusão de nome social e apelido.</sub>
<img src="assets/nomeSocial.jpeg">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

### O que não foi concluído

Finalizou-se com sucesso o desenvolvimento e a integração de todos os 19 requisitos funcionais planejados para o núcleo do sistema web, englobando os fluxos completos de cadastro estruturado, painel de filtros georreferenciados e o mecanismo de inativação lógica de registros. Não há pendências complexas ou grandes módulos em aberto deixados para a próxima iteração.

### Dificuldades técnicas enfrentadas

**Sincronização de Fluxos Offline:** Identificou-se uma barreira técnica relacionada ao tempo de resposta necessário para transferir os dados armazenados localmente no dispositivo para o banco de dados após a restauração da conectividade. Devido à latência de milissegundos no processamento do servidor, o registro enviado permanecia visível temporariamente na lista de pendências locais, gerando ambiguidade para o agente de campo. O problema foi mitigado através da criação de uma lógica de transição em memória no frontend, ocultando o card de forma imediata assim que o processo de sincronização é iniciado.

**Alinhamento entre as Estruturas de Dados e Componentes Visuais:** Assim como observado no início do desenvolvimento do backend, a conciliação entre os tipos de dados validados pelos DTOs no servidor e os campos capturados pelos componentes de formulário no frontend exigiu sessões adicionais de revisão. Mapear corretamente propriedades complexas, como as listas de membros familiares e condições de saúde para que correspondessem perfeitamente aos contratos de API esperados, demandou um esforço de nivelamento e padronização entre os integrantes da equipe antes de estabilizar a integração.

**Geolocalização Nativa e Precisão de Dados:** A implementação da captura de coordenadas via API nativa do navegador trouxe desafios no controle de latência e variações de precisão. A confiabilidade dos dados coletados mostrou-se altamente dependente do hardware do dispositivo (existência de GPS dedicado) e da infraestrutura de rede local (triangulação via redes Wi-Fi).

<div align="center">
<sub>Figura 37 - Componente de captura e exibição de coordenadas geográficas nativas do dispositivo. </sub>
<img src="assets/capturaGPS.jpeg">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

**Migração para TypeScript e Ajustes Visuais:** A refatoração de componentes legados de JavaScript para TypeScript exigiu esforço extra na definição estrita da tipagem de estados e propriedades (props). Paralelamente, demandou-se tempo para ajustar, redimensionar e posicionar elementos gráficos (SVG e PNG) para garantir a responsividade do layout.

**Modelagem de Regras de Negócio Públicas:** Houve dificuldade na tradução de requisitos governamentais subjetivos e legais em restrições técnicas e campos objetivos para o banco de dados. O fluxo demandou revisões constantes para alinhar o sistema ao foco da Defesa Civil, distanciando-se de visões comerciais tradicionais de mercado.

### Alinhamento com o Parceiro

Foi consolidado junto à Defesa Civil de Santo André duas diretrizes mandatórias para o comportamento do sistema:

**Soberania do Julgamento Humano na Classificação:** Ratificou-se que a classificação automatizada do nível de prioridade executada pelo sistema deve atuar estritamente como uma sugestão inicial. O gestor deve dispor de total autonomia na interface para alterar e subscrever a prioridade de forma manual, baseando-se em critérios técnicos subjetivos observados em campo.

**Restrição de Identificação de Espécie Animal:** Confirmou-se a obrigatoriedade da regra que impede o salvamento de animais domésticos sem a especificação de sua espécie. Esta restrição é considerada indispensável pela equipe da Defesa Civil para viabilizar o correto dimensionamento logístico e de insumos para transporte em cenários de evacuação e emergência.


<div align="center">
<sub>Figura 38 - Validação mandatória para especificação da espécie de animais domésticos. </sub>
<img src="assets/especieAnimal.jpeg">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

### Próximos passos

**Refinamentos de Interface:** Concluir pequenos ajustes de layout nas telas e aprimorar as mensagens de feedback visual exibidas aos usuários após o envio de lotes offline.

## <a name="c4-3"></a>4.3. Versão final da aplicação web 

### O que foi implementado

Durante a Sprint 5, o foco esteve na finalização do sistema GeoRisco, com melhorias voltadas à usabilidade, ajustes de interface, organização dos dados administrativos e testes finais da aplicação. As entregas foram divididas em três frentes principais.

**Design e padronização visual:** foi realizada a atualização do guia de estilos e do protótipo no Figma, incluindo novos ícones e ajustes na identidade visual. Também foi feita uma revisão textual em toda a interface, corrigindo erros ortográficos e padronizando os textos exibidos ao usuário.

Também foram feitos ajustes voltados à experiência do usuário, como a remoção do campo “Vivo ou Morto”, simplificando o formulário, e a alteração no campo de data de nascimento, que passou a aceitar digitação manual. Além disso, a classificação de risco da moradia foi atualizada para exibir claramente o nível de prioridade (P1 a P3), junto a um alerta visual para casos com gestantes ou lactantes.

**Módulo administrativo (desktop):** foi desenvolvida a tela de acesso do gestor, separando funcionalidades administrativas das demais áreas do sistema. O sistema de filtros foi aprimorado para exibir os critérios ativos e limpar corretamente as buscas realizadas, evitando inconsistências.

Na tela de detalhes do cadastro, corrigiu-se o problema de exibição das imagens, que passaram a funcionar em formato de carrossel. Também foi finalizada a tela de histórico de alterações, conectada à tabela de logs do banco de dados.

**Ajustes gerais:** o sistema de salvamento offline foi aperfeiçoado para garantir o armazenamento local dos dados até a sincronização. Além disso, todas as telas passaram por testes de responsividade em diferentes dispositivos, junto à implementação de melhorias de acessibilidade, como contraste adequado, estrutura semântica correta e suporte a leitores de tela.

### O que não foi concluído

Todas as entregas planejadas para a Sprint 5 foram concluídas. Não restaram pendências técnicas ou requisitos em aberto. Os módulos de acolhimento e doações permanecem apenas como possibilidades de expansão futura, conforme definido no escopo inicial do projeto.

### Dificuldades técnicas enfrentadas

A principal dificuldade da sprint esteve relacionada ao sistema de filtros do painel administrativo. Durante os testes, o componente de busca mantinha informações antigas em memória, gerando inconsistências nos resultados. O problema foi resolvido com a implementação de uma rotina de limpeza completa do estado da aplicação sempre que os filtros fossem removidos.

Outro desafio foi garantir a responsividade dos formulários em tablets com telas menores. A substituição de campos de texto por seletores alterou o comportamento do layout, causando desalinhamentos. Para resolver isso, a estrutura foi reorganizada utilizando Flexbox e CSS Grid, garantindo melhor adaptação em diferentes dispositivos.

# <a name="c5"></a>5. Testes

## <a name="c5-1"></a>5.1. Relatório de testes de integração de endpoints automatizados 

### <a name="c5-1-1"></a>5.1.1. Estratégia de Testes

Durante a Sprint 4 foi criada uma suíte automatizada para verificar a qualidade dos principais endpoints REST do back-end do GeoRisco. A estratégia foi organizada em duas camadas complementares: testes unitários white-box dos Services e testes de integração black-box dos Controllers. Dessa forma, as regras de negócio são verificadas diretamente e, em seguida, os mesmos fluxos são exercitados pelo contrato HTTP da aplicação.

Nos testes de integração, cada rota é executada por meio de uma instância Express criada em memória pela função `createApp()`. O Supertest injeta as requisições nessa instância sem abrir uma porta ou iniciar o servidor. As dependências de persistência são substituídas por mocks dos repositories, impedindo chamadas ao Supabase e permitindo controlar os cenários de sucesso e erro.

**Ferramentas utilizadas**

| Ferramenta | Versão | Finalidade |
| :--- | :---: | :--- |
| Jest | 30.x | Runner, mocks, asserções e relatório de cobertura |
| ts-jest | 29.x | Transformação dos arquivos TypeScript durante os testes |
| Supertest | 7.x | Requisições HTTP contra a aplicação Express em memória |
| Express | 4.x | Instância completa da WebAPI criada por `createApp()` |
| `jest.mock()` e `jest.fn()` | Nativo do Jest | Isolamento dos repositories e simulação de respostas |

**Estrutura dos testes**

```text
tests/
├── controllers/
│   ├── familia-sincronizacao.controller.test.ts
│   └── membros-saude.controller.test.ts
├── services/
│   ├── familia-sincronizacao.service.test.ts
│   ├── membros-saude.service.test.ts
│   └── servicos-compartilhados.service.test.ts
├── fixtures.ts
└── jest.setup.ts
```

Os testes foram separados em dois recortes funcionais: **família e sincronização** e **membros, saúde e responsável**.

| Camada | Abordagem | O que é verificado |
| :--- | :--- | :--- |
| Service | White-box unitário | Ramos internos, validações, exceções, autorização, regras de negócio e chamadas ao repository |
| Controller | Black-box de integração | Método e rota, status HTTP, corpo, headers e efeito observável da requisição |

**Padrão adotado**

Cada caso segue o padrão **AAA (Arrange, Act, Assert)**:

1. **Arrange:** prepara fixtures determinísticas e configura o retorno dos repositories mockados.
2. **Act:** chama diretamente o Service ou executa uma requisição HTTP com Supertest.
3. **Assert:** verifica o resultado, o status HTTP, o corpo da resposta e as chamadas de persistência.

O determinismo é garantido por `jest.resetAllMocks()` antes de cada cenário, datas de referência fixas nos testes da RN17 e ausência de dependência da ordem de execução, do relógio real, de rede externa, de Supabase ou de dados residuais. Assim, `npm test` pode ser executado localmente sem `RUN_SUPABASE_TESTS=true`.

**Exemplo resumido**

```typescript
test('CI01 POST /familias: cadastra uma família válida', async () => {
  repositorio.createFamilyAggregate.mockResolvedValue(familyAggregate());

  const resposta = await request(aplicacao)
    .post('/familias')
    .send(familyDto());

  expect(resposta.status).toBe(201);
  expect(resposta.body.familia.idMoradia).toBe('1');
});
```

Nesse exemplo, o Arrange configura a resposta do repository, o Act envia a requisição `POST /familias` e o Assert confirma o status `201` e o identificador retornado. Nenhum banco externo é acessado.

**Resultado da execução**

```text
$ npm test
Test Suites: 5 passed, 5 total
Tests:       70 passed, 70 total
Exit code:   0

$ npm test -- --coverage
Cobertura global de linhas: 85,05%
Cobertura de linhas em Service: 93,20%
```

Os resultados superam os mínimos exigidos de 50% de cobertura global e 80% na camada Service. Os casos unitários, os testes de endpoints e as evidências completas são apresentados nas subseções 5.1.2, 5.1.3 e 5.1.4. O relatório complementar está disponível em `documentos/relatorio-testes-automatizados.md`.

### <a name="c5-1-2"></a>5.1.2. Testes Unitários de Service (white-box)

| ID | Service/método | RN | RF | Cenário | Resultado esperado |
| --- | --- | --- | --- | --- | --- |
| CT01 | `createFamilyAggregate` | RN01 | RF001 | Cadastro sem endereço | Erro 400 |
| CT02 | `calculatePriorityFromPayloadService` | RN06 | RF004, RF005 | Morador acamado | Prioridade máxima |
| CT03 | `calculatePriorityFromPayloadService` | RN07 | RF005 | Imóvel R4 | Prioridade alta |
| CT04 | `inactivateFamily` | RN08 | RF021 | Cadastro já inativo | Erro 409 |
| CT05 | `createFamilyAggregate` | RN04 | RF003 | Pessoa em residência ativa | Erro 422 |
| CT06 | `createFamilyAggregate` | RN14 | RF001 | Localização manual sem justificativa | Erro 400 |
| CT07 | `createFamilyAggregate` | RN01 | RF001 | Cadastro válido | Família criada |
| CT08 | `listFamilies` | — | RF010 | Paginação | Lista paginada |
| CT09 | `syncOfflineFamilies` | RN03 | RF002 | `offlineId` existente | Reutilizado |
| CT10 | `syncOfflineFamilies` | RN02, RN03 | RF002 | Cadastro offline novo | Sincronizado |
| CT11 | `syncOfflineFamilies` | RN03 | RF002 | Falha parcial | Lote preservado |
| CT12 | `calculatePriorityFromPayloadService` | RN06 | RF004 | Sem vulnerabilidade | Não máxima |
| CT13 | `updateFamilyAggregate` | RN09 | RF017 | Atualização válida | Histórico registrado |
| CT14 | `updateFamilyAggregate` | RN08 | RF017 | Família inexistente | Erro 404 |
| CT15 | `updateFamilyAggregate` | RN08 | RF017 | Família inativa | Erro 403 |
| CT16 | `updateFamilyAggregate` | RN09 | RF017 | Versão defasada | Erro 409 |
| CT17 | `inactivateFamily` | RN08, RN09 | RF021 | Família ativa | Inativada com histórico |
| CT18 | `inactivateFamily` | RN09 | RF021 | Sem profissional | Erro 400 |
| CT19 | `listOutdatedFamilies` | RN17 | RF020 | Referência fixa | Corte de 12 meses |
| CT20 | `registerResidentHealth` | RN11 | RF009 | Gestante sem período | Erro 400 |
| CT21 | `registerResidentHealth` | RN11 | RF009 | Lactante com período | Registro aceito |
| CT22 | `updateResponsible` | RN05 | RF014 | Nome social | Atualização auditada |
| CT23 | `updateResidence` | — | RF015, RF016 | Residência | Blocos atualizados |
| CT24 | `addPhoto` | — | RF013 | Foto válida | Foto criada |
| CT25 | `addPhoto` | — | RF013 | Endereço inexistente | Erro 404 |
| CT26 | `addAnimals` | RN16 | RF018 | Sem espécie | Erro 400 |
| CT27 | `addAnimals` | RN16 | RF018 | Espécie válida | Animal criado |
| CT28 | `registerRiskSigns` | RN07 | RF016 | Sinal com foto | Foto classificada |
| CT29 | `getPermissions` | RN10 | RF008 | Agente de campo | Permissões restritas |

**CT01 — RN01.** Arrange: DTO sem `endereco`. Act: chamada de `createFamilyAggregate`. Assert: erro 400 e repository não chamado. O teste é determinístico por usar entrada fixa e falha se um cadastro puder começar sem endereço de moradia.

**CT02 — RN06.** Arrange: família com membro `acamado`. Act: cálculo da prioridade. Assert: prioridade máxima e pontuação maior ou igual a 100. O caminho de falha detecta a remoção da mobilidade da fórmula.

**CT03 — RN07.** Arrange: imóvel R4 sem vulnerabilidade especial. Act: cálculo da prioridade. Assert: prioridade alta. O caminho de falha detecta quando o grau de risco deixa de compor o cálculo.

**CT04 — RN08.** Arrange: repository retorna cadastro inativo. Act: nova tentativa de inativação. Assert: erro 409 e nenhuma atualização. O caminho de falha detecta repetição indevida da transição.

**CT05 — RN04.** Arrange: pessoa identificada e vínculo ativo em outra moradia. Act: tentativa de cadastro. Assert: erro 422 e nenhuma persistência. O caminho de falha detecta duplicidade residencial ativa.

Os CT01–CT29 são complementados por testes em português dos métodos compartilhados do Service, necessários para preservar cobertura da camada sem excluir código do relatório.

### <a name="c5-1-3"></a>5.1.3. Testes de Integração de Endpoints (black-box)

Foram cobertos os 14 endpoints definidos para os dois recortes funcionais. Os testes usam Supertest sobre `createApp()`, sem `listen()` e sem Supabase real.

| ID | Endpoint | Cenário | Status | RN/RF |
| --- | --- | --- | --- | --- |
| CI01 | `POST /familias` | Cadastro válido | 201 | RN01 |
| CI02 | `POST /familias` | Sem endereço | 400 | RN01 |
| CI03 | `POST /familias` | Pessoa em residência ativa | 422 | RN04 |
| CI04 | `GET /familias` | Listagem paginada | 200 | — |
| CI05 | `GET /familias` | Paginação inválida | 400 | — |
| CI06 | `POST /familias/sincronizar` | Cadastro offline novo | 200 | RN02, RN03 |
| CI07 | `POST /familias/sincronizar` | Falha parcial | 200 | RN03 |
| CI08 | `POST /familias/sincronizar` | Lote vazio | 400 | RN03 |
| CI09 | `POST /familias/prioridade` | Morador acamado | 200 | RN06 |
| CI10 | `POST /familias/prioridade` | Imóvel R4 | 200 | RN07 |
| CI11 | `PUT /familias/:id` | Atualização válida | 200 | RN08, RN09 |
| CI12 | `PUT /familias/:id` | Cadastro inativo | 403 | RN08 |
| CI13 | `PUT /familias/:id` | Família inexistente | 404 | RN08 |
| CI14 | `PUT /familias/:id/inativar` | Inativação válida | 200 | RN08, RN09 |
| CI15 | `PUT /familias/:id/inativar` | Já inativo | 409 | RN08 |
| CI16 | `GET /familias/desatualizadas` | Lista com referência | 200 | RN17 |
| CI17 | `GET /familias/desatualizadas` | Data inválida | 400 | RN17 |
| CI18 | `POST /familias/:id/saude` | Gestante completa | 201 | RN11 |
| CI19 | `POST /familias/:id/saude` | Gestante sem período | 400 | RN11 |
| CI20 | `PUT /familias/:id/responsavel` | Nome social | 200 | RN05 |
| CI21 | `PUT /familias/:id/responsavel` | Analista sem edição | 403 | RN10 |
| CI22 | `PUT /familias/:id/residencia` | Atualização válida | 200 | — |
| CI23 | `POST /familias/:id/fotos` | Foto válida | 201 | — |
| CI24 | `POST /familias/:id/fotos` | Foto sem URL | 400 | — |
| CI25 | `POST /familias/:id/animais` | Animal válido | 201 | RN16 |
| CI26 | `POST /familias/:id/animais` | Sem espécie | 400 | RN16 |
| CI27 | `POST /imoveis/:id/sinais-risco` | Sinal com foto | 201 | RN07 |
| CI28 | `POST /imoveis/:id/sinais-risco` | Grau inválido | 400 | RN07 |
| CI29 | `GET /usuarios/permissoes` | Analista | 200 | RN10 |
| CI30 | `GET /usuarios/permissoes` | Agente de campo | 200 | RN10 |

### <a name="c5-1-4"></a>5.1.4. Evidências de Execução

Execução realizada em 11 de junho de 2026, sem `RUN_SUPABASE_TESTS=true`.

**Evidência 1 — `npm test`:**

```text
Test Suites: 5 passed, 5 total
Tests:       70 passed, 70 total
Snapshots:   0 total
Ran all test suites.
Exit code: 0
```

**Evidência 2 — `npm test -- --coverage` / `npm run test:coverage`:**

| Camada/arquivo | Statements | Branches | Functions | Lines |
| --- | ---: | ---: | ---: | ---: |
| All files | 79,30% | 67,66% | 82,35% | 85,05% |
| `src/services` | 88,92% | 72,94% | 97,91% | 93,20% |
| `familia.service.ts` | 90,00% | 74,86% | 100,00% | 93,64% |
| `usuario.service.ts` | 73,68% | 55,00% | 80,00% | 85,71% |
| `src/controllers` | 74,57% | 57,54% | 77,14% | 74,69% |
| `src/middlewares` | 86,36% | 75,00% | 83,33% | 90,00% |
| `src/routes` | 100,00% | 100,00% | 100,00% | 100,00% |
| `src/utils` | 66,98% | 61,76% | 58,62% | 73,03% |

O comando encerrou com código 0 e os thresholds configurados foram atendidos.

**Mapeamento CT/CI → RN → RF:**

| Casos | RN | RF | Endpoint relacionado |
| --- | --- | --- | --- |
| CT01, CT07, CI01, CI02 | RN01 | RF001 | `POST /familias` |
| CT05, CI03 | RN04 | RF003 | `POST /familias` |
| CT02, CT12, CI09 | RN06 | RF004, RF005 | `POST /familias/prioridade` |
| CT03, CT28, CI10, CI27, CI28 | RN07 | RF005, RF016 | Prioridade e sinais de risco |
| CT06 | RN14 | RF001 | `POST /familias` |
| CT09, CT10, CT11, CI06, CI07, CI08 | RN02, RN03 | RF002 | `POST /familias/sincronizar` |
| CT13–CT18, CI11–CI15 | RN08, RN09 | RF017, RF021 | Atualização e inativação |
| CT19, CI16, CI17 | RN17 | RF020 | `GET /familias/desatualizadas` |
| CT20, CT21, CI18, CI19 | RN11 | RF009 | `POST /familias/{id}/saude` |
| CT22, CI20 | RN05 | RF014 | `PUT /familias/{id}/responsavel` |
| CT26, CT27, CI25, CI26 | RN16 | RF018 | `POST /familias/{id}/animais` |
| CT29, CI21, CI29, CI30 | RN10 | RF008 | `GET /usuarios/permissoes` e autorização |

O mapeamento foi revisado contra a Matriz RF → RN → Endpoint da seção 3.1.4 e contra a RTM da seção 3.9. A documentação completa dos casos está em `documentos/relatorio-testes-automatizados.md`.

## <a name="c5-2"></a>5.2. Testes de usabilidade 

Nesta subseção são apresentados os testes de usabilidade realizados na aplicação web GeoRisco, com foco nas funcionalidades essenciais para o uso em campo e para a gestão dos cadastros: cadastro de residência, cadastro do responsável familiar, consulta e edição de cadastro existente e exportação de relatório. A documentação abaixo cruza o modelo de relatório esperado para testes de guerrilha com os registros preenchidos na planilha de execução dos testes.

Os testes tiveram como objetivo avaliar se os usuários conseguiam concluir tarefas reais do sistema com clareza, autonomia e segurança. Diferentemente dos testes automatizados, que validam regras de negócio e respostas técnicas, os testes de usabilidade observam a experiência prática: dúvidas, hesitações, erros de interpretação, dificuldade de localizar controles, ausência de feedback e pontos em que a interface pode induzir ações incorretas.

Foi adotada a metodologia de teste de guerrilha, com sessões rápidas e observação direta. Os participantes receberam enunciados de tarefa sem instruções excessivamente guiadas, para que fosse possível identificar se o próprio sistema comunicava bem os caminhos esperados. Durante a execução, foram registradas ocorrências por etapa, resultado geral da tarefa e oportunidades de melhoria.

### <a name="c5-2-1"></a>5.2.1. Relatório da primeira rodada dos testes de guerrilha

#### <a name="c5-2-1-1"></a>5.2.1.1. Contexto de aplicação

Os testes foram realizados com cinco participantes, em ambiente acadêmico, utilizando a versão funcional do GeoRisco disponível para a sprint. A amostra representa usuários com familiaridade geral com tecnologia, mas que não participaram da construção direta da interface testada. Isso permitiu observar problemas de compreensão em um público que aprende o fluxo pela própria tela, cenário próximo ao treinamento inicial de agentes e gestores.

| Item | Descrição |
| --- | --- |
| Método | Teste de guerrilha com observação direta |
| Quantidade de participantes | 5 participantes |
| Perfil geral | Estudantes entre 18 e 21 anos, com familiaridade média ou alta com tecnologia |
| Funcionalidades avaliadas | Cadastro de residência, cadastro de responsável familiar, consulta/edição e exportação de relatório |
| Critério geral de análise | Sucesso, sucesso com dificuldade, sucesso parcial ou falha, considerando as ocorrências registradas por etapa |

#### <a name="c5-2-1-2"></a>5.2.1.2. Relação entre tarefas, histórias e funcionalidades

| Tarefa | Enunciado aplicado | História de usuário relacionada | Funcionalidade avaliada |
| --- | --- | --- | --- |
| Tarefa 1 | Suponha que você é um agente da Defesa Civil cadastrando uma residência. Use o sistema para cadastrar essa residência. | US01 - Cadastro de famílias em áreas de risco com geolocalização | Cadastro de residência, localização, caracterização do imóvel e foto |
| Tarefa 2 | Suponha que você é um agente da Defesa Civil cadastrando um responsável familiar. Use o sistema para cadastrar esse responsável. | US01 - Cadastro familiar; US02 - Registro de perfis vulneráveis | Dados do responsável familiar |
| Tarefa 3 | Suponha que você está revisitando uma família já cadastrada e percebeu que uma informação mudou. Use o sistema para encontrar esse cadastro, consultar os dados e editar uma informação. | US04 - Consulta de registros; US08 - Atualização de cadastro | Consulta, visualização, edição e salvamento |
| Tarefa 4 | Suponha que você é uma gestora da Defesa Civil e precisa enviar os dados cadastrados para outra pessoa. Use o sistema para exportar um relatório com essas informações. | US10 - Geração e exportação de relatórios | Exportação de dados para relatório |

#### 5.2.1.3. Participantes

| Participante | Idade | Perfil declarado | Familiaridade observada |
| --- | ---: | --- | --- |
| Laura Faria Damasceno | 18 | Estudante | Familiaridade geral com tecnologia |
| Candido Luiz | 18 | Estudante | Familiaridade com tecnologia |
| Vinicius Correia Bonani | 19 | Estudante | Familiaridade geral com tecnologia |
| Mariana Azevedo | 18 | Estudante | Familiaridade geral com tecnologia |
| Kawã Bazante | 21 | Estudante de Engenharia da Computação | Familiaridade alta com tecnologia |

<a href=" Acesse aqui a tabela completa dos testes de usabilidade" target="_blank"> Acesse a planilha do primeiro teste de usabilidade</a>

#### <a name="c5-2-1-4"></a>5.2.1.4. Tarefa 1 - Cadastrar campos obrigatórios de uma residência

**Critério de sucesso:** a tarefa seria considerada concluída quando o participante conseguisse acessar o perfil de agente, iniciar um novo cadastro, capturar a localização, preencher bairro e tipo de construção, anexar foto da residência e avançar com o cadastro sem pendências obrigatórias.

| Etapa | Resultado esperado |
| --- | --- |
| 1 | Entrar no perfil de agente |
| 2 | Iniciar novo cadastro |
| 3 | Capturar a localização da residência |
| 4 | Preencher o campo `Bairro` |
| 5 | Preencher o campo `Tipo de Construção` |
| 6 | Preencher/anexar `Foto da residência` |

| Participante | Resultado geral | Principais observações |
| --- | --- | --- |
| Laura Faria Damasceno | Conseguiu com dificuldade | Teve dúvida no acesso, tentou criar senha e só entrou após testar valores simples. Não percebeu a captura de localização no momento correto e só identificou a obrigatoriedade ao final. |
| Candido Luiz | Conseguiu com dificuldade | Teve dificuldade com CPF/código de acesso e não capturou a localização até receber aviso. |
| Vinicius Correia Bonani | Sucesso | Conseguiu completar a tarefa, mas apontou dificuldade coletiva no botão de adicionar animal/foto, ausência de notificação de sucesso e falta de clareza sobre “composição familiar”. |
| Mariana Azevedo | Conseguiu com dificuldade | Entrou sem problemas, mas não percebeu a geolocalização até ser sinalizada e procurou o erro ao não perceber que a foto era obrigatória. |
| Kawã Bazante | Conseguiu com dificuldade | Entrou usando registro existente, não percebeu sozinho a obrigatoriedade da localização e selecionou a foto sem perceber claramente que era obrigatória. |

**Síntese da tarefa:** a funcionalidade é executável, mas a interface ainda não comunica com clareza três pontos críticos do cadastro: forma de acesso, captura de localização e obrigatoriedade de foto. Esses pontos afetam diretamente o cadastro em campo e devem ser priorizados.

#### <a name="c5-2-1-5"></a>5.2.1.5. Tarefa 2 - Cadastrar campos obrigatórios de um responsável familiar


**Critério de sucesso:** a tarefa seria considerada concluída quando o participante conseguisse acessar o perfil de agente, iniciar um cadastro e preencher nome completo, data de nascimento, telefone e sexo do responsável familiar.


| Etapa | Resultado esperado |
| --- | --- |
| 1 | Entrar no perfil de agente |
| 2 | Iniciar novo cadastro |
| 3 | Preencher `Nome completo` |
| 4 | Preencher `Data de nascimento` |
| 5 | Preencher `Telefone` |
| 6 | Preencher `Sexo` |


| Participante | Resultado geral | Principais observações |
| --- | --- | --- |
| Laura Faria Damasceno | Sucesso | Não foram observados problemas relevantes nas etapas. |
| Candido Luiz | Sucesso | Não foram observados problemas relevantes nas etapas. |
| Vinicius Correia Bonani | Conseguiu com dificuldade | Não percebeu que podia digitar a data de nascimento, teve dúvida no botão de adicionar família e sentiu falta de indicação de cadastro mais recente. |
| Mariana Azevedo | Sucesso | Não foram observados problemas relevantes nas etapas. |
| Kawã Bazante | Sucesso | Os dados já estavam salvos e o participante seguiu o fluxo sem dificuldade. |


**Síntese da tarefa:** o cadastro do responsável familiar foi o fluxo com melhor desempenho. A principal melhoria identificada está na affordance do campo de data e na clareza dos botões relacionados à composição familiar.


#### <a name="c5-2-1-6"></a>5.2.1.6. Tarefa 3 - Consultar e editar cadastro existente


**Critério de sucesso:** a tarefa seria considerada concluída quando o participante conseguisse acessar o perfil de gestor, selecionar um cadastro existente, acionar a edição, alterar uma informação e salvar a alteração com feedback claro.


| Etapa | Resultado esperado |
| --- | --- |
| 1 | Entrar no perfil de gestor |
| 2 | Clicar em um cadastro existente |
| 3 | Apertar o botão de editar |
| 4 | Alterar algum dado do cadastro |
| 5 | Salvar as alterações |


| Participante | Resultado geral | Principais observações |
| --- | --- | --- |
| Laura Faria Damasceno | Sucesso | Não entendeu imediatamente que clicar no cadastro abriria outra tela. Considerou os botões em geral intuitivos, mas não achou o botão de arquivar claro. |
| Candido Luiz | Não conseguiu | O participante teve imprevisto e não concluiu o fluxo no perfil de gestor. |
| Vinicius Correia Bonani | Sucesso parcial | Identificou o cadastro ao passar o mouse, mas encontrou erro de conexão com Supabase ao tentar salvar. |
| Mariana Azevedo | Sucesso parcial | Não encontrou sozinha o botão de editar. Ao alterar dados, percebeu que alguns campos não permaneciam salvos ao retornar. |
| Kawã Bazante | Conseguiu com dificuldade | Conseguiu trocar de perfil e selecionar o cadastro, mas demorou para encontrar o botão de editar. Após salvar, alguns campos esperados apareceram limpos. |


**Síntese da tarefa:** a consulta é compreensível, mas a edição concentra problemas relevantes. Foram observados dificuldade de descoberta do botão de editar, incerteza sobre o comportamento de abrir cadastro ao clicar, falhas de persistência e feedback insuficiente após salvar.

#### <a name="c5-2-1-7"></a>5.2.1.7. Tarefa 4 - Exportar relatório


**Critério de sucesso:** a tarefa seria considerada concluída quando o participante conseguisse acessar o perfil de gestor, selecionar um cadastro, localizar o botão de exportação e abrir o arquivo gerado com entendimento claro do conteúdo exportado.


| Etapa | Resultado esperado |
| --- | --- |
| 1 | Entrar no perfil de gestor |
| 2 | Clicar em um cadastro existente |
| 3 | Apertar o botão exportar |
| 4 | Visualizar o arquivo com as informações exportadas |


| Participante | Resultado geral | Principais observações |
| --- | --- | --- |
| Laura Faria Damasceno | Não conseguiu | O arquivo não abriu no computador utilizado, embora as demais etapas não tenham apresentado problemas. |
| Candido Luiz | Não conseguiu | O participante teve imprevisto e não concluiu o fluxo no perfil de gestor. |
| Vinicius Correia Bonani | Sucesso | Encontrou a exportação e considerou o botão intuitivo, mas não entendeu se todo o cadastro seria exportado. |
| Mariana Azevedo | Sucesso | Exportou facilmente e conseguiu abrir o arquivo. |
| Kawã Bazante | Sucesso | Encontrou o botão e abriu o arquivo, mas percebeu que a exportação parecia geral, não específica do cadastro selecionado. |


**Síntese da tarefa:** a exportação é localizável para a maioria dos participantes, mas falta clareza sobre o escopo do relatório. A interface precisa explicitar se o arquivo contém um cadastro específico, uma lista filtrada ou a base completa.


### <a name="c5-2-1-8"></a>5.2.1.8 Ocorrências identificadas e priorização das melhorias

As ocorrências foram classificadas conforme a escala de severidade usada no modelo de avaliação: 1 - cosmética, 2 - simples, 3 - grave e 4 - catastrófica.

| Prioridade | Severidade | Ocorrência identificada | Evidência nos testes | Melhoria proposta | Status |
| ---: | ---: | --- | --- | --- | --- |
| 1 | 4 | Alterações de cadastro nem sempre eram persistidas ou apresentavam erro de conexão ao salvar. | Tarefa 3, participantes: Vinicius Correia Bonani, Mariana Azevedo e Kawã Bazante. | Revisar integração de salvamento, exibir erro específico, confirmar campos salvos e bloquear falsa sensação de sucesso. | Prioritária |
| 2 | 3 | Captura de localização não foi percebida como etapa obrigatória. | Tarefa 1, participantes: Laura Faria Damasceno, Candido Luiz, Mariana Azevedo e Kawã Bazante. | Destacar botão de localização, mostrar estado “localização capturada” e sinalizar obrigatoriedade antes do envio. | Prioritária |
| 3 | 3 | Foto da residência obrigatória não ficou clara. | Tarefa 1, participantes: Vinicius Correia Bonani, Mariana Azevedo e Kawã Bazante. | Indicar a foto como campo obrigatório, aproximar mensagem de erro do campo e exibir progresso de etapas obrigatórias. | Prioritária |
| 4 | 3 | Forma de acesso por perfil/código/CPF gerou confusão. | Tarefa 1, participantes: Laura Faria Damasceno e Candido Luiz; Tarefa 4, Kawã Bazante decorou o código. | Melhorar textos de login, separar claramente perfil, CPF e código, e evitar que o usuário precise inferir credenciais. | Prioritária |
| 5 | 3 | Escopo da exportação não ficou claro. | Tarefa 4, participantes: Vinicius Correia Bonani e Kawã Bazante. | Exibir antes da exportação se o relatório é do cadastro selecionado, da lista filtrada ou de todos os registros. | Prioritária |
| 6 | 2 | Botão de editar não foi encontrado imediatamente. | Tarefa 3, participantes: Mariana Azevedo e Kawã Bazante. | Reposicionar botão, usar ícone e rótulo mais evidentes e reforçar estado de hover/ação. | Recomendada |
| 7 | 2 | Campo de data de nascimento não comunicava que aceitava digitação. | Tarefa 2, participante: Vinicius Correia Bonani. | Adicionar máscara, placeholder e opção visual de calendário sem impedir digitação. | Recomendada |
| 8 | 2 | Botões de adicionar família, animal e foto geraram dúvida. | Tarefas 1 e 2, principalmente Vinicius Correia Bonani. | Padronizar rótulos de ação, agrupar botões por seção e inserir feedback após adicionar item. | Recomendada |
| 9 | 2 | Ausência de feedback de sucesso ao finalizar cadastro. | Tarefa 1, participante: Vinicius Correia Bonani. | Exibir confirmação persistente após salvar, com resumo do cadastro e próximo passo. | Recomendada |
| 10 | 2 | Termos como “composição familiar” e ícone de arquivar não ficaram autoexplicativos. | Tarefas 1 e 3. | Revisar microcopy e tooltips para termos menos usuais. | Recomendada |

### <a name="c5-2-1-9"></a>5.2.1.9 Melhorias priorizadas

A partir da criticidade observada, as melhorias mais importantes para a próxima iteração são:

1. Garantir salvamento confiável na edição de cadastro, com validação de persistência e mensagem clara de sucesso ou falha.
2. Tornar a captura de localização e a foto da residência visualmente obrigatórias antes da tentativa de envio.
3. Reescrever o fluxo de acesso para reduzir dúvidas sobre perfil, CPF, código e senha.
4. Explicitar o escopo da exportação de relatório antes da geração do arquivo.
5. Melhorar a descoberta dos botões de editar, adicionar item e anexar foto.
6. Inserir feedback visual consistente após ações críticas, como cadastro salvo, localização capturada, foto anexada e relatório exportado.

### <a name="c5-2-1-9-1"></a>5.2.1.9.1 Conclusão dos testes de usabilidade

Os testes demonstraram que as principais funcionalidades do GeoRisco são compreensíveis e executáveis, especialmente o cadastro de responsável familiar e a exportação para participantes que conseguiram abrir o arquivo. Contudo, os registros também evidenciaram pontos de atrito que podem comprometer o uso em campo: campos obrigatórios pouco evidentes, feedback insuficiente, dúvidas no acesso por perfil e falhas ou incertezas no salvamento de edições.

A tarefa com maior risco operacional foi a consulta e edição de cadastro existente, pois envolve atualização de dados sensíveis e apresentou ocorrências relacionadas à persistência das alterações. Em seguida, o cadastro de residência exige atenção por depender de localização e foto, duas informações essenciais para a Defesa Civil e que nem todos os participantes perceberam como obrigatórias.

Conclui-se que a aplicação possui uma base funcional adequada, mas deve priorizar refinamentos de clareza, feedback e confiabilidade nas ações críticas. Essas melhorias aumentam a segurança do usuário, reduzem erros durante o cadastro e aproximam o GeoRisco das necessidades reais de agentes de campo e gestores.

### <a name="c5-2-2"></a>5.2.2. Relatório da segunda rodada de testes de guerrilha

#### <a name="c5-2-2-1"></a>5.2.2.1. Contexto de aplicação

A segunda rodada de testes foi realizada com quatro participantes, em ambiente acadêmico, utilizando uma versão atualizada do GeoRisco após os feedbacks identificados na primeira rodada. A amostra foi composta por estudantes com familiaridade geral com tecnologia, que não participaram diretamente da construção da interface testada. Isso permitiu verificar se as melhorias implementadas haviam reduzido as principais fricções observadas anteriormente, mantendo o mesmo cenário de aprendizado pela própria tela.

| Item | Descrição |
| --- | --- |
| Método | Teste de guerrilha com observação direta |
| Quantidade de participantes | 4 participantes |
| Perfil geral | Estudantes entre 18 e 23 anos, com familiaridade geral com tecnologia |
| Funcionalidades avaliadas | Cadastro completo de família, consulta e edição de cadastro e exportação de relatório |
| Critério geral de análise | Sucesso, sucesso com dificuldade, sucesso parcial ou falha, considerando as ocorrências registradas por etapa |

#### <a name="c5-2-2-2"></a>5.2.2.2. Relação entre tarefas, histórias e funcionalidades

| Tarefa | Enunciado aplicado | História de usuário relacionada | Funcionalidade avaliada |
| --- | --- | --- | --- |
| Tarefa 1 | Suponha que você é um agente da Defesa Civil e precisa cadastrar uma nova família, incluindo os dados da residência e de seus moradores. Use o sistema para realizar o cadastro completo. | US01 - Cadastro de famílias em áreas de risco com geolocalização | Cadastro de residência, dados da família, localização e finalização do cadastro |
| Tarefa 2 | Suponha que você está revisitando uma família já cadastrada e percebeu que uma informação mudou. Use o sistema para encontrar esse cadastro, consultar os dados e editar uma informação. | US04 - Consulta de registros; US08 - Atualização de cadastro | Consulta, visualização, edição e salvamento |
| Tarefa 3 | Suponha que você é uma gestora da Defesa Civil e precisa enviar os dados cadastrados de uma família para outra pessoa. Use o sistema para exportar um relatório com essas informações. | US10 - Geração e exportação de relatórios | Exportação de dados para relatório |

#### <a name="c5-2-2-3"></a>5.2.2.3. Participantes

| Participante | Idade | Perfil declarado | Familiaridade observada |
| --- | ---: | --- | --- |
| Julia Amanda | 18 | Estudante, T-29 | Familiaridade geral com tecnologia |
| Nathiele Laisa | 18 | Estudante, T-26 | Familiaridade geral com tecnologia |
| Vanessa Carli | 23 | Estudante, T-29 | Familiaridade geral com tecnologia |
| Heloisa Kadota | 18 | Estudante, T-24 | Familiaridade geral com tecnologia |

<a href="https://docs.google.com/spreadsheets/d/1bcDBr9WfG7wrtAF6P2QLBzITj0ltkbbQjhdVb7NyuiE/edit?usp=sharing" target="_blank"> Acesse a planilha do segundo teste de usabilidade</a>

#### <a name="c5-2-2-4"></a>5.2.2.4. Tarefa 1 - Realizar o cadastro completo de uma família

**Critério de sucesso:** a tarefa seria considerada concluída quando o participante conseguisse acessar o perfil de agente, iniciar um novo cadastro, preencher os campos da residência e da família, capturar a localização e finalizar o cadastro.

| Etapa | Resultado esperado |
| --- | --- |
| 1 | Entrar no perfil de agente |
| 2 | Iniciar novo cadastro |
| 3 | Preencher os campos da residência |
| 4 | Preencher os campos da família e do responsável |
| 5 | Capturar a localização |
| 6 | Finalizar o cadastro |

| Participante | Resultado geral | Principais observações |
| --- | --- | --- |
| Julia Amanda | Conseguiu com dificuldade | Acessou o perfil, iniciou o cadastro e preencheu os dados da residência e da família. Porém, não percebeu que precisava capturar a localização antes de avançar. Ao finalizar, observou que o cadastro não aparecia nos cadastros recentes. |
| Nathiele Laisa | Sucesso | Conseguiu acessar o perfil, iniciar o cadastro, preencher os dados, capturar a localização e finalizar a tarefa sem dificuldades. Ao finalizar, observou que o cadastro não aparecia nos cadastros recentes. |
| Vanessa Carli | Sucesso | Realizou todas as etapas do cadastro sem dificuldades, incluindo o preenchimento dos dados e a captura da localização. Ao finalizar, observou que o cadastro não aparecia nos cadastros recentes. |
| Heloisa Kadota | Conseguiu com dificuldade | Preencheu os dados da residência e da família, mas não percebeu inicialmente que precisava capturar a localização antes de avançar. Ao finalizar, observou que o cadastro não aparecia nos cadastros recentes. |

**Síntese da tarefa:** os participantes conseguiram realizar o preenchimento dos dados da residência e da família, demonstrando que o fluxo geral de cadastro está compreensível. Contudo, a captura de localização ainda não está suficientemente visível para todos os usuários. Além disso, todos os participantes observaram que o cadastro concluído não aparecia nos cadastros recentes, o que pode gerar insegurança sobre o salvamento das informações e deve ser tratado como melhoria prioritária.

#### <a name="c5-2-2-5"></a>5.2.2.5. Tarefa 2 - Consultar e editar cadastro existente

**Critério de sucesso:** a tarefa seria considerada concluída quando o participante conseguisse acessar o perfil de gestor, selecionar um cadastro existente, encontrar o botão de editar, alterar uma informação e salvar as alterações com feedback claro.

| Etapa | Resultado esperado |
| --- | --- |
| 1 | Entrar no perfil de gestor |
| 2 | Clicar em um cadastro existente |
| 3 | Encontrar o botão de editar |
| 4 | Alterar algum dado do cadastro |
| 5 | Salvar as alterações |

| Participante | Resultado geral | Principais observações |
| --- | --- | --- |
| Julia Amanda | Sucesso | Conseguiu acessar o perfil de gestor, selecionar um cadastro, editar uma informação e salvar as alterações sem dificuldades. |
| Nathiele Laisa | Sucesso | Concluiu todas as etapas sem problemas, mas sugeriu reposicionar o botão de salvar para deixá-lo mais visível durante a edição. |
| Vanessa Carli | Conseguiu com dificuldade | Conseguiu acessar o cadastro, editar uma informação e salvar as alterações, porém não identificou de imediato o botão para salvar. |
| Heloisa Kadota | Conseguiu com dificuldade | Conseguiu editar e salvar uma informação, mas não percebeu claramente que a alteração havia sido salva após clicar no botão. |

**Síntese da tarefa:** os participantes conseguiram consultar e editar cadastros existentes, indicando que as etapas de acesso, seleção e edição estão compreensíveis. As principais dificuldades ocorreram no salvamento das alterações: o botão não foi percebido imediatamente por todos os usuários e o feedback de confirmação após salvar não foi suficientemente claro. Recomenda-se dar mais destaque ao botão de salvar e apresentar uma confirmação visual explícita após a conclusão da ação.

#### <a name="c5-2-2-6"></a>5.2.2.6. Tarefa 3 - Exportar relatório

**Critério de sucesso:** a tarefa seria considerada concluída quando o participante conseguisse acessar o perfil de gestor, selecionar um cadastro existente, localizar o botão de exportação e visualizar o arquivo gerado com entendimento claro do conteúdo exportado.

| Etapa | Resultado esperado |
| --- | --- |
| 1 | Entrar no perfil de gestor |
| 2 | Clicar em um cadastro existente |
| 3 | Apertar o botão de exportar |
| 4 | Visualizar o arquivo com as informações exportadas |

| Participante | Resultado geral | Principais observações |
| --- | --- | --- |
| Julia Amanda | Sucesso | Conseguiu acessar o perfil de gestor, selecionar um cadastro, encontrar o botão de exportar e visualizar o arquivo gerado sem dificuldades. |
| Nathiele Laisa | Sucesso | Realizou todas as etapas da exportação sem dificuldades. |
| Vanessa Carli | Sucesso | Encontrou o botão de exportar e conseguiu visualizar corretamente o arquivo com as informações exportadas. |
| Heloisa Kadota | Sucesso | Concluiu todas as etapas da tarefa sem dificuldades. |

**Síntese da tarefa:** a funcionalidade de exportação apresentou bom desempenho nesta rodada. Todos os participantes conseguiram acessar o perfil de gestor, selecionar um cadastro, localizar o botão de exportar e visualizar o arquivo gerado sem dificuldades relevantes. Não foram identificados problemas críticos nesse fluxo, o que indica que as melhorias implementadas foram eficazes para essa funcionalidade.

### <a name="c5-2-2-7"></a>5.2.2.7. Ocorrências identificadas e priorização das melhorias

As ocorrências foram classificadas conforme a escala de severidade usada no modelo de avaliação: 0 - Sem Importância, 1 - cosmética, 2 - simples, 3 - grave e 4 - catastrófica.

| Prioridade | Severidade | Ocorrência identificada | Evidência nos testes | Melhoria proposta | Status |
| ---: | ---: | --- | --- | --- | --- |
| 1 | 3 | Cadastro concluído não aparecia na lista de cadastros recentes, gerando insegurança sobre o salvamento. | Tarefa 1, todos os participantes: Julia Amanda, Nathiele Laisa, Vanessa Carli e Heloisa Kadota. | Atualizar a listagem de cadastros recentes imediatamente após a finalização e exibir confirmação com resumo do cadastro criado. | Prioritária |
| 2 | 3 | Captura de localização continuou não sendo percebida como etapa obrigatória por parte dos participantes. | Tarefa 1, participantes: Julia Amanda e Heloisa Kadota. | Reforçar o destaque visual do botão de localização, exibir estado "localização capturada" e bloquear avanço enquanto a etapa não for concluída. | Prioritária |
| 3 | 2 | Botão de salvar não foi identificado imediatamente durante a edição de cadastro. | Tarefa 2, participantes: Vanessa Carli e Heloisa Kadota; sugestão de reposicionamento por Nathiele Laisa. | Reposicionar o botão de salvar para local de maior destaque e visibilidade durante o fluxo de edição. | Recomendada |
| 4 | 2 | Ausência de feedback claro de confirmação após salvar alterações em cadastro. | Tarefa 2, participante: Heloisa Kadota. | Exibir confirmação visual explícita após o salvamento, com indicação de sucesso e campos atualizados. | Recomendada |

### <a name="c5-2-2-8"></a>5.2.2.8. Melhorias priorizadas

A partir da criticidade observada, as melhorias mais importantes para a próxima iteração são:

1. Garantir que cadastros recém-finalizados apareçam imediatamente na listagem de cadastros recentes, eliminando a insegurança sobre o salvamento das informações.
2. Tornar a captura de localização visualmente obrigatória e bloqueante, impedindo que o usuário avance sem concluir essa etapa.
3. Reposicionar e destacar o botão de salvar durante a edição de cadastro, tornando-o perceptível sem necessidade de busca.
4. Inserir feedback visual consistente após ações críticas, especialmente após salvar alterações em cadastro existente.

### <a name="c5-2-2-9"></a>5.2.2.9. Conclusão dos testes de usabilidade

Os testes da segunda rodada demonstraram evolução relevante em relação à primeira, especialmente nas funcionalidades de exportação de relatório e edição de cadastro, que anteriormente concentravam ocorrências de severidade alta. A exportação atingiu sucesso total entre os participantes, confirmando a eficácia das melhorias implementadas nesse fluxo. A edição de cadastro, embora ainda apresente pontos de atenção no botão de salvar e no feedback pós-ação, não registrou mais falhas de persistência ou erros de conexão.

O ponto de maior risco operacional identificado nesta rodada foi a ausência do cadastro recém-criado na listagem de cadastros recentes, ocorrência que afetou todos os participantes na Tarefa 1 e que pode comprometer a confiança do agente no sistema durante o uso em campo. A captura de localização, apesar de melhorada, ainda gerou hesitação em metade dos participantes e requer atenção contínua.

Conclui-se que a aplicação avançou em clareza e confiabilidade nas iterações entre as rodadas, mas deve prosseguir com o refinamento do feedback pós-ação e da visibilidade das etapas obrigatórias, para consolidar a experiência de uso tanto para agentes de campo quanto para gestores.

### <a name="c5-2-3"></a>5.2.3. Relatório de testes SUS (System Usability Scale)

#### <a name="c5-2-3-1"></a>5.2.3.1. Contexto de aplicação

Ao término da segunda rodada de testes de guerrilha, os quatro participantes responderam ao questionário SUS (System Usability Scale), instrumento padronizado de avaliação de usabilidade composto por dez afirmações em escala Likert de cinco pontos (1 - Discordo totalmente a 5 - Concordo totalmente). O SUS alterna afirmações positivas e negativas para reduzir viés de resposta, e seu resultado final é expresso em uma pontuação de 0 a 100 que permite classificar a usabilidade percebida do sistema.

O questionário foi aplicado individualmente após a conclusão das tarefas, sem interferência dos facilitadores, para que as respostas refletissem a percepção acumulada de cada participante ao longo da sessão.

#### <a name="c5-2-3-2"></a>5.2.3.2. Afirmações e respostas

As dez afirmações do questionário seguem a estrutura original do SUS, adaptada para o contexto do GeoRisco. A tabela abaixo apresenta a distribuição das respostas dos quatro participantes para cada afirmação.

| # | Afirmação | 1 - Discordo totalmente | 2 - Discordo parcialmente | 3 - Neutro | 4 - Concordo parcialmente | 5 - Concordo totalmente |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Eu acredito que gostaria de utilizar o sistema GeoRisco com frequência no trabalho da Defesa Civil. | — | — | — | 2 | 2 |
| 2 | Eu achei o sistema GeoRisco mais complexo do que o necessário. | 3 | 1 | — | — | — |
| 3 | Eu achei o sistema GeoRisco fácil de usar. | — | — | — | 2 | 2 |
| 4 | Eu acredito que precisaria de ajuda de uma pessoa com conhecimentos técnicos para utilizar o sistema GeoRisco. | 1 | 2 | — | 1 | — |
| 5 | Eu achei que as funcionalidades do GeoRisco, como cadastro, consulta, edição e exportação, estão bem integradas. | — | — | — | 1 | 3 |
| 6 | Eu achei que o sistema GeoRisco apresenta inconsistências durante o uso. | 3 | 1 | — | — | — |
| 7 | Eu acredito que os usuários aprenderão a utilizar o sistema GeoRisco rapidamente. | — | — | — | 3 | 1 |
| 8 | Eu achei o sistema GeoRisco confuso ou atrapalhado de usar. | 2 | 2 | — | — | — |
| 9 | Eu me senti confiante ao utilizar o sistema GeoRisco. | — | 1 | — | — | 3 |
| 10 | Eu precisei aprender muitas coisas novas antes de conseguir utilizar o sistema GeoRisco. | 3 | 1 | — | — | — |

#### <a name="c5-2-3-3"></a>5.2.3.3. Cálculo do score SUS

O score SUS é calculado a partir das contribuições individuais de cada afirmação: para itens positivos (ímpares), subtrai-se 1 do valor atribuído; para itens negativos (pares), subtrai-se o valor atribuído de 5. A soma das dez contribuições é multiplicada por 2,5, resultando em uma pontuação final entre 0 e 100.

| # | Tipo | Média das respostas | Contribuição SUS |
| ---: | --- | ---: | ---: |
| 1 | Positivo | 4,50 | 3,50 |
| 2 | Negativo | 1,25 | 3,75 |
| 3 | Positivo | 4,50 | 3,50 |
| 4 | Negativo | 2,25 | 2,75 |
| 5 | Positivo | 4,75 | 3,75 |
| 6 | Negativo | 1,25 | 3,75 |
| 7 | Positivo | 4,25 | 3,25 |
| 8 | Negativo | 1,50 | 3,50 |
| 9 | Positivo | 4,25 | 3,25 |
| 10 | Negativo | 1,25 | 3,75 |
| | **Soma** | | **34,75** |
| | **Score SUS (× 2,5)** | | **86,9** |

#### <a name="c5-2-3-4"></a>5.2.3.4. Interpretação do resultado

O score obtido de **86,9** situa o GeoRisco na faixa de classificação **"Ótimo"** pela escala de adjetivos de Bangor et al. (2009), que posiciona sistemas acima de 80,3 nessa categoria. Pela escala de percentis, esse resultado corresponde aproximadamente ao percentil 90, indicando que o sistema supera a percepção de usabilidade da grande maioria dos sistemas avaliados com o mesmo instrumento.

Os itens com melhor desempenho foram os relacionados à integração das funcionalidades (Q5), à ausência de inconsistências percebidas (Q6) e à baixa complexidade desnecessária (Q2), todos com contribuição máxima ou próxima do teto. O item com menor contribuição foi a afirmação sobre necessidade de ajuda técnica (Q4), que obteve resposta mais distribuída entre os participantes, refletindo o perfil heterogêneo da amostra em relação à familiaridade com sistemas similares.

De forma geral, os resultados do SUS corroboram as observações qualitativas da segunda rodada: o sistema é percebido como funcional, integrado e acessível, com pontos de atenção concentrados em fluxos específicos — especialmente o salvamento de edições e a visibilidade da captura de localização — que não comprometeram a percepção global de usabilidade, mas devem ser tratados nas próximas iterações para consolidar a experiência em campo.

# <a name="c6"></a>6. Estudo de Mercado e Plano de Marketing 

## <a name="c6-1"></a>6.1 Resumo Executivo

Identificou-se que o projeto GeoRisco surgiu da necessidade de modernizar o processo de cadastramento e monitoramento das populações residentes em áreas de risco de Santo André. Constatou-se que, atualmente, a Defesa Civil depende de registros físicos e bases de dados fragmentadas, o que dificulta a identificação rápida de famílias vulneráveis e compromete a tomada de decisão em situações de emergência.
A oportunidade identificada reside na digitalização e integração dessas informações em uma única plataforma, capaz de transformar dados dispersos em inteligência operacional. Foi observado que, com o aumento da frequência de eventos climáticos extremos e a crescente necessidade de respostas rápidas e coordenadas, existe uma demanda por ferramentas que apoiem a gestão preventiva e emergencial dos territórios vulneráveis.
Verificou-se que o GeoRisco se diferencia por combinar cadastro georreferenciado, identificação de perfis prioritários de evacuação e filtros inteligentes de busca. Diferentemente de bases tradicionais, como levantamentos censitários que dependem de endereços formalizados, constatou-se que a solução permite mapear famílias localizadas em áreas sem nomenclatura oficial de ruas ou bairros, utilizando coordenadas GPS precisas. Identificou-se ainda que o sistema cruza informações territoriais com indicadores de vulnerabilidade, como presença de idosos, crianças, gestantes, pessoas com deficiência e indivíduos com mobilidade reduzida.
Concluiu-se que, como resultado, será possível localizar e priorizar rapidamente os grupos mais vulneráveis durante operações de evacuação, reduzindo o tempo de resposta, aumentando a eficiência do planejamento de contingência e fortalecendo a capacidade de prevenção e resposta a desastres. A longo prazo, verificou-se que a solução contribui para uma gestão pública mais orientada por dados, promovendo maior segurança da população e maior resiliência urbana frente aos desafios climáticos.



## <a name="c6-2"></a>6.2 Análise de Mercado

*a) Visão Geral do Setor*
O setor de GovTech corresponde ao ecossistema de inovação dedicado ao desenvolvimento de soluções tecnológicas para a modernização, a transparência e a eficiência da administração pública. No âmbito do projeto GeoRisco Santo André, esse segmento direciona-se especificamente à gestão de riscos socioambientais e à proteção civil.

Do ponto de vista tecnológico, observa-se uma convergência entre sistemas de informação geográfica (SIG), coleta móvel de dados em tempo real e inteligência artificial aplicada à previsão de desastres meteorológicos. A viabilidade dessa integração é evidenciada pelo uso de sistemas preditivos por órgãos nacionais como o Cemaden, que emite alertas com até seis horas de antecedência à Defesa Civil⁴.

Sob a perspectiva regulatória, a atuação municipal é balizada pela Política Nacional de Proteção e Defesa Civil (Lei nº 12.608/2012)² e pela Lei nº 14.750/2023³, que determinam a obrigatoriedade do mapeamento de áreas vulneráveis e do cadastramento de populações expostas a risco. Adicionalmente, as diretrizes de conformidade com a Lei Geral de Proteção de Dados - LGPD, Lei nº 13.709/2018⁸ - e as orientações da Estratégia de Governo Digital (Decreto nº 11.350/2023)⁹ estabelecem os parâmetros para a governança de dados sensíveis e para a transição de fluxos operacionais analógicos para plataformas digitais. Conclui-se que o setor apresenta um panorama regulatório e tecnológico favorável à introdução da solução proposta.

*b) Tamanho e Crescimento do Mercado*
Em termos quantitativos, o mercado global de GovTech foi avaliado em US$ 606 bilhões em 2024, com projeção de atingir US$ 1,42 trilhão até 2034, impulsionado por uma taxa de crescimento anual composta (CAGR) de 8%¹⁷. No cenário nacional, o Mapa Govtech 2024, elaborado pela BrazilLab em parceria com a Oracle, registrou um aumento de 493% no número de startups e pequenas e médias empresas que oferecem soluções tecnológicas para o setor público entre 2020 e 2024¹⁸, o que consolidou um ambiente propício à expansão dessas ferramentas.

Localmente, a dimensão da demanda foi caracterizada a partir das atualizações do Plano Municipal de Redução de Riscos (PMRR) de Santo André, fornecidas pela Defesa Civil municipal⁵. Constatou-se uma redução no número de moradias classificadas nos graus de risco alto e muito alto (R3 e R4), atribuída a intervenções estruturais de drenagem, contenção de encostas e políticas habitacionais preventivas.

Observou-se, contudo, que a permanência de habitações em setores de monitoramento contínuo justifica a necessidade de uma ferramenta estruturada de cadastro. O desafio central deslocou-se da identificação do perigo imediato para a atualização, o acompanhamento e a organização permanente dos dados socioestruturais das famílias residentes em territórios vulneráveis. Consolidou-se, assim, um mercado expansivo que demanda a articulação entre a Defesa Civil, programas de regularização fundiária e a produção de Habitações de Interesse Social (HIS), no qual o GeoRisco atuará como base analítica atualizada.

*c) Tendências de Mercado*
Identificaram-se macrotendências tecnológicas e mercadológicas com impacto direto na adoção e na sustentabilidade do projeto GeoRisco. A primeira refere-se ao emprego intensivo de inteligência artificial, sensoriamento remoto e imageamento por satélite de alta resolução voltados à modelagem preditiva e à gestão de crises climáticas, estabelecendo um horizonte para futuras expansões modulares da plataforma em análises de cenários.

A segunda tendência refere-se à digitalização e à unificação de ecossistemas de dados governamentais, amparada pelas diretrizes nacionais de governo digital estabelecidas pelo Decreto nº 11.350/2023⁹. Esse movimento valida o escopo inicial da aplicação, voltado à substituição de processos manuais pela centralização em uma base única, estruturada e compartilhável entre secretarias, alinhando-se ao avanço observado na adoção de soluções digitais pela gestão pública brasileira¹⁴.

A terceira tendência envolve o desenvolvimento de soluções móveis orientadas pelo conceito offline-first. Constatou-se que a capacidade de coletar dados estruturados e registros fotográficos em campo sem dependência de conectividade contínua constitui um diferencial crítico para operações em áreas periféricas ou em encostas com instabilidade crônica de sinal de rede.

Por fim, observou-se uma exigência crescente por mecanismos rigorosos de governança, anonimização e segurança da informação aplicados a populações vulneráveis, reforçando a necessidade de conformidade nativa com a LGPD⁸. Conclui-se que as tendências identificadas reforçam a relevância do escopo atual do produto e indicam caminhos consolidados para sua evolução tecnológica de longo prazo.



## <a name="c6-3"></a>6.3 Público-Alvo

*a) Segmentação de Mercado*

A segmentação foi delimitada ao ambiente institucional e geográfico do município de Santo André, abrangendo os atores impactados diretamente pela ferramenta. Mapearam-se três segmentos interdependentes, que caracterizam um modelo de segmentação multilateral, no qual o valor gerado para um grupo depende diretamente do uso da plataforma pelos demais segmentos:

Usuários Operacionais Internos: agentes de campo da Defesa Civil, responsáveis pela coleta socioestrutural georreferenciada, e gestores do órgão, encarregados da análise macro, da triagem e da ativação dos planos de contingência.
Órgãos Públicos Parceiros: secretarias municipais de Desenvolvimento Urbano e Habitação, Assistência Social, Saúde, e Infraestrutura e Obras, além de departamentos de atuação territorial específica (como Paranapiacaba e Parque Andreense), que demandam o compartilhamento de dados para ações preventivas transversais.
Segmento Comunitário: Núcleos Comunitários de Proteção e Defesa Civil (NUPDECs), fundamentais para a sensibilização, o engajamento e a atualização capilar das informações nos territórios.

Geograficamente, os beneficiários diretos concentram-se nos setores prioritários de risco mapeados pelo município, destacando-se bairros como Jardim Irene, Recreio da Borda do Campo, Cata Preta, Sítio dos Vianas, Vila América e Paranapiacaba. Conclui-se que o público-alvo institucional da aplicação restringe-se à estrutura administrativa governamental de Santo André e à população residente em territórios de vulnerabilidade socioambiental cadastrados.


*b) Perfil do Público-Alvo*

O perfil do público-alvo foi delineado a partir das proto-personas construídas para o projeto: Jorge Faria, agente de campo, e Nayara Macedo, gestora.

No aspecto demográfico, identificou-se o corpo técnico operacional externo, composto por servidores de campo que atuam sob condições climáticas e geográficas adversas, utilizando dispositivos móveis em áreas de infraestrutura precária. Paralelamente, caracterizou-se o perfil gerencial e estratégico, composto por gestores administrativos que demandam visões analíticas agregadas para subsidiar decisões emergenciais e o Plano de Contingência municipal.

No aspecto comportamental, constatou-se que a rotina operacional vigente é fortemente baseada em formulários físicos e planilhas descentralizadas, cenário que gera resistência potencial à transição para sistemas digitais em momentos de alta pressão operacional (risco mapeado como R5).

Quanto às necessidades específicas, os agentes de campo demandam uma interface simplificada, com captura automatizada de coordenadas GPS, registros fotográficos legíveis e suporte a redes de baixa conectividade. Os gestores, por sua vez, necessitam de painéis com filtros dinâmicos por faixa etária, morbidades e criticidade de risco. As principais dores identificadas compreendem o retrabalho gerado pela perda de fichas físicas e o atraso na identificação de grupos prioritários (idosos, crianças e PCDs) durante evacuações. As expectativas concentram-se na otimização do tempo de pronta-resposta e no aumento da eficiência preventiva institucional.


## <a name="c6-4"></a>6.4 Posicionamento

*a) Proposta de Valor Única*

&ensp;Identificou-se que o principal valor entregue pelo GeoRisco à Defesa Civil de Santo André é a transformação de informações dispersas em inteligência operacional capaz de apoiar decisões rápidas e precisas durante situações de emergência. Constatou-se que, sem uma solução integrada, gestores dependem de planilhas desatualizadas, formulários físicos e registros descentralizados, o que prolonga o tempo de localização de famílias vulneráveis e reduz a eficácia das operações de campo. Como diferencial competitivo, verificou-se que a solução integra geolocalização, dados socioestruturais e informações de vulnerabilidade em um único ambiente digital, permitindo uma visão abrangente e atualizada do território e da população atendida.
&ensp;Foi observado que a aplicação permite o cadastro georreferenciado de famílias, associando a localização exata das residências a informações socioestruturais e perfis de vulnerabilidade, como idosos, crianças, gestantes, pessoas com deficiência e indivíduos com mobilidade reduzida. Dessa forma, identificou-se que os gestores conseguem visualizar e localizar rapidamente os grupos que demandam atendimento prioritário em cenários de evacuação e resposta a desastres.

Verificou-se ainda que, além de reduzir a dependência de registros físicos e processos manuais, o sistema centraliza dados que antes estavam distribuídos em diferentes formulários e planilhas, proporcionando maior confiabilidade das informações e maior eficiência operacional. Constatou-se que o uso de filtros inteligentes e consultas geográficas permite que padrões territoriais sejam identificados, ações preventivas sejam planejadas e a alocação de recursos humanos e logísticos seja otimizada.
&ensp;Concluiu-se que, ao conectar geolocalização, vulnerabilidade social e gestão de risco em uma única solução, o GeoRisco contribui para fortalecer a capacidade de resposta da instituição, reduzir o tempo de reação em emergências e apoiar uma gestão pública baseada em dados, com impacto direto na proteção das populações mais vulneráveis e na redução dos impactos humanos e sociais causados por desastres.



*b) Estratégia de Diferenciação*

&ensp;Foi identificado que o GeoRisco se posiciona como uma solução de inteligência geográfica especializada na gestão de riscos e na proteção de populações vulneráveis em contexto municipal. Pretende-se que a aplicação seja percebida não como uma ferramenta genérica de mapeamento, mas como um instrumento de apoio à decisão crítica, voltado especificamente às necessidades operacionais da Defesa Civil.
No que diz respeito à análise competitiva, verificou-se que os concorrentes indiretos incluem planilhas eletrônicas, formulários físicos e plataformas de monitoramento climático, como o sistema de alertas do Centro Nacional de Monitoramento e Alertas de Desastres Naturais (CEMADEN), que fornecem informações territoriais, mas não realizam o cruzamento entre localização, composição familiar e vulnerabilidades sociais. Como concorrentes diretos, foram identificados sistemas de informação geográfica de uso geral amplamente adotados pelo setor público brasileiro, como o QGIS e o ArcGIS (Esri), além de soluções desenvolvidas internamente por municípios, como o SIGER, implantado pela Defesa Civil de Aracaju em 2026. Constatou-se, contudo, que essas plataformas não foram desenvolvidas com foco no perfil sociofamiliar das populações em risco nem oferecem mecanismos nativos de priorização para evacuação.

&ensp;O principal diferencial identificado é a capacidade de mapear famílias residentes em áreas sem endereçamento formal, por meio de coordenadas GPS, o que amplia significativamente a cobertura territorial da Defesa Civil em regiões de ocupação irregular. Verificou-se que essa funcionalidade não está presente nos sistemas concorrentes analisados.

&ensp;Concluiu-se que a identidade da marca está associada a inovação, confiabilidade, prevenção e proteção da vida. A percepção de valor desejada é a de uma solução que organiza informações e, ao mesmo tempo, apoia decisões críticas em momentos de crise, contribuindo para cidades mais resilientes e seguras.



## <a name="c6-5"></a>6.5 Business Model Canvas
O Business Model Canvas foi estruturado e adaptado à natureza de uma solução voltada ao setor público (GovTech). Os conceitos de cliente, receita e valor foram interpretados sob a ótica da eficiência operacional, modernização administrativa e impacto social na gestão de desastres urbanos.

<div align="center">
<sub>Figura 39 - Business Model Canvas. </sub>
<img src="assets/canvasModel.png">
<sup>Fonte: Equipe 5, Faculdade Inteli 2026</sup>
</div>

[clique aqui para acessar o modelo](https://canva.link/zie6pibg99y9jxb)

## <a name="c6-6"></a>6.6 Estratégia de Marketing 

*a) Produto/Serviço*

&ensp;Identificou-se que o GeoRisco é uma aplicação web desenvolvida para apoiar a Defesa Civil no cadastramento, monitoramento e gerenciamento de populações residentes em áreas de risco. Verificou-se que a solução integra informações territoriais, sociais e geográficas em uma única plataforma, permitindo uma gestão mais eficiente das ações preventivas e emergenciais.
Constatou-se que, entre as principais funcionalidades, estão o cadastro georreferenciado de famílias por meio de coordenadas GPS, a consulta de informações por filtros avançados e a identificação de perfis prioritários para evacuação, como idosos, crianças, gestantes, pessoas com deficiência e indivíduos com mobilidade reduzida. Foi observado que o sistema disponibiliza um painel de visualização que auxilia na tomada de decisão durante operações de campo.

&ensp;Verificou-se que os principais benefícios incluem a centralização de informações, a redução da dependência de registros físicos e a melhoria da velocidade de resposta em situações de emergência. Concluiu-se que, como diferencial, o GeoRisco permite mapear residências localizadas em áreas sem endereçamento formal, ampliando a cobertura territorial da Defesa Civil e possibilitando uma gestão baseada em dados.

*b) Preço*

&ensp;Identificou-se que, por se tratar de uma solução voltada ao setor público, o modelo de monetização proposto baseia-se no licenciamento institucional por órgão ou município. Verificou-se que a cobrança ocorre por meio de assinatura anual, contemplando acesso à plataforma, suporte técnico, atualizações, manutenção da infraestrutura tecnológica e evolução contínua das funcionalidades.
Constatou-se que esse modelo é adequado ao mercado da Defesa Civil, pois oferece previsibilidade orçamentária para a administração pública e facilita processos de contratação por meio de licitações e contratos administrativos. Foi observado que o modelo contribui para a redução de custos relacionados à manutenção de sistemas fragmentados, ao armazenamento de documentos físicos e ao retrabalho decorrente da descentralização das informações.

&ensp;Verificou-se que a precificação pode variar conforme o porte do município, a quantidade de usuários cadastrados e os módulos contratados. Concluiu-se que o valor da solução está associado não apenas à infraestrutura tecnológica disponibilizada, mas também ao conhecimento especializado incorporado ao produto. Para municípios de médio porte, como Santo André, identificou-se que o investimento é justificado pelos ganhos operacionais proporcionados pela redução do tempo de localização de informações, pela melhoria da coordenação das equipes de campo e pelo fortalecimento das ações de prevenção e resposta a desastres.



*c) Praça (Distribuição)*

ensp;Verificou-se que o GeoRisco será disponibilizado por meio de uma plataforma web hospedada em ambiente de nuvem, permitindo acesso remoto por gestores, agentes da Defesa Civil e demais órgãos autorizados. Constatou-se que essa abordagem elimina a necessidade de instalações complexas e facilita a adoção da solução em diferentes unidades administrativas.
Identificou-se que a distribuição ocorrerá prioritariamente por meio de parcerias institucionais com prefeituras, coordenadorias municipais de Defesa Civil e secretarias relacionadas à gestão de riscos e proteção ambiental. Foi observado que o sistema poderá ser acessado por computadores, tablets e dispositivos móveis, favorecendo tanto o uso administrativo quanto as atividades realizadas em campo.

&ensp;Verificou-se ainda que, além da disponibilização direta para órgãos públicos, a estratégia de distribuição contempla a participação em programas de transformação digital do setor público, editais de inovação governamental e iniciativas voltadas à construção de cidades resilientes. Concluiu-se que a adoção de infraestrutura em nuvem garante escalabilidade, segurança das informações e facilidade de atualização, permitindo que novos municípios utilizem a plataforma sem necessidade de investimentos significativos em infraestrutura própria.


*d) Promoção (até 200 palavras)*

&ensp;Identificou-se que, por se tratar de uma solução sem fins lucrativos voltada ao setor público municipal, a estratégia de promoção do GeoRisco é direcionada à demonstração de valor institucional, e não à captação comercial de clientes.
Constatou-se que a principal ação promocional prevista é a apresentação dos resultados obtidos no projeto-piloto em Santo André para outras coordenadorias de Defesa Civil do estado de São Paulo. Foi planejada a participação no Encontro Estadual de Defesa Civil de São Paulo, evento que reúne anualmente representantes dos municípios paulistas, como canal prioritário de visibilidade da solução. Verificou-se que a apresentação de dados concretos obtidos durante a operação do sistema em Santo André constitui o principal argumento de disseminação junto a outros gestores públicos.
&ensp;Verificou-se ainda que a produção de um relatório técnico sobre os resultados do piloto, a ser distribuído junto a secretarias municipais e estaduais de proteção civil, contribui para ampliar o reconhecimento da solução sem necessidade de investimento em mídia paga. Concluiu-se que a divulgação em portais institucionais voltados à gestão pública e a participação em eventos do setor de defesa civil e cidades resilientes são os canais mais adequados para ampliar a visibilidade do projeto de forma orgânica e condizente com seu perfil institucional.




# <a name="c7"></a>7. Conclusões e trabalhos futuros

## 7.1. Conclusões

&emsp;O projeto GeoRisco Santo André foi desenvolvido com o objetivo de mitigar a fragmentação de dados socioestruturais que comprometia a pronta-resposta da Defesa Civil de Santo André em cenários de risco e emergência, conforme problema delimitado na Seção 2 deste documento e no Termo de Abertura do Projeto (TAPI). Ao longo das cinco sprints, foi entregue o Módulo de Mapeamento Socioestrutural Georreferenciado (Campo), definido como MVP no TAPI, contemplando o cadastro completo de famílias em áreas de risco, a captura georreferenciada de coordenadas via GPS, o registro fotográfico de fachada e entorno, a classificação automática de prioridade de evacuação e o painel de busca com filtros compostos por setor de risco, bairro, faixa etária, vulnerabilidade e deficiência.

&emsp;Constatou-se que os 19 requisitos funcionais planejados para este módulo foram implementados e encontram-se integrados ao banco de dados Supabase/PostgreSQL, conforme registrado na Matriz de Rastreabilidade (RTM, Seção 3.9) e evidenciado pelos endpoints documentados na Seção 3.7. A arquitetura em camadas (Controller, Service, Repository, Model, DTO) mostrou-se adequada à complexidade das regras de negócio do domínio, em especial ao cálculo de prioridade de evacuação, à validação de núcleo familiar e à sincronização de cadastros offline. Foi validada a robustez dessa última funcionalidade por meio do endpoint `POST /familias/sincronizar`, que assegura idempotência no reenvio de lotes de cadastros coletados sem conectividade, prevenindo duplicidade de registros quando o agente de campo retoma a conexão.

&emsp;Quanto à qualidade técnica, foi alcançada cobertura de testes automatizados (Jest, abordagens *white-box* e *black-box* via Supertest) com aprovação integral da suíte executada, conferindo confiabilidade ao contrato HTTP dos endpoints e às regras de negócio críticas isoladas na camada de Service. Complementarmente, foram conduzidos testes de usabilidade por meio de testes de guerrilha com usuários representativos dos perfis de Agente de Campo e Gestor, e por meio da aplicação do questionário SUS (System Usability Scale). Os resultados qualitativos desses testes indicaram boa aceitação dos fluxos de cadastro e busca, ao mesmo tempo em que evidenciaram pontos de atenção relacionados à clareza de feedback visual em operações de sincronização offline — situação já parcialmente mitigada durante a Sprint 4, conforme descrito na Seção 4.2, por meio de ajustes na transição visual dos cards de pendência.

&emsp;Verificou-se, contudo, que a camada de autenticação e autorização não foi implementada com mecanismos de login e senha (hash de credenciais, sessão ou token). Essa ausência está em conformidade com o TAPI, que delimita explicitamente, em suas restrições de escopo, que o projeto não contemplaria sistemas de autenticação de usuários (*sign in* e *log in*). O modelo adotado, identificação da requisição por meio dos headers `x-user-profile` e `x-profissional-id` , atende à necessidade de diferenciação de perfis (Agente de Campo, Analista, Gestor) para fins de autorização por rota, sem extrapolar o escopo acordado com o parceiro. Da mesma forma, as estratégias de resiliência implementadas restringiram-se à idempotência de operações críticas de sincronização; mecanismos adicionais como retry com backoff exponencial e circuit breaker não foram desenvolvidos nesta entrega.

&emsp;Conclui-se que o GeoRisco Santo André atingiu o objetivo central estabelecido para o MVP: transformar o cadastro manual e fragmentado de famílias em áreas de risco em um processo digital, georreferenciado e estruturado, fornecendo à Defesa Civil de Santo André uma base de dados íntegra para priorização de evacuações. Os Módulos de Gestão de Acolhimento e Abrigos e de Logística Humanitária e Bens, também descritos no escopo macro do TAPI, não foram desenvolvidos nesta etapa, por não integrarem o recorte definido como MVP, permanecendo como direcionamento para trabalhos futuros.

## 7.2. Trabalhos futuros

&emsp;A partir da análise dos resultados obtidos e das limitações identificadas na Seção 7.1, foram delineadas as seguintes frentes de evolução técnica para o GeoRisco Santo André:

**a) Implementação de autenticação e autorização robustas**

&emsp;Recomenda-se a substituição do modelo de identificação por headers por um mecanismo de autenticação real, com persistência de credenciais via hash (bcrypt ou argon2) e controle de sessão ou token, caso o escopo do projeto venha a ser ampliado pelo parceiro em uma fase futura para incluir múltiplos usuários externos ou exposição pública da API. Enquanto o uso permanecer restrito a agentes e gestores em ambiente controlado, conforme delimitado pelo TAPI, recomenda-se a manutenção do modelo simplificado, formalizando-o como decisão arquitetural deliberada.

**b) Estratégias de resiliência complementares**

&emsp;Propõe-se a implementação de retry com backoff exponencial nas chamadas de sincronização offline, de modo a tratar automaticamente falhas transitórias de rede sem exigir nova ação manual do agente de campo, bem como a avaliação da aplicabilidade de um circuit breaker para os endpoints de persistência, reduzindo o impacto de instabilidades momentâneas do Supabase sobre a experiência do usuário.

**c) Desenvolvimento do Módulo de Gestão de Acolhimento e Abrigos**

&emsp;Conforme escopo macro do TAPI, recomenda-se o desenvolvimento do módulo responsável pelo monitoramento em tempo real da ocupação de abrigos, pelo check-in e triagem multidisciplinar dos desabrigados vinculados ao cadastro socioestrutural já existente, e pelo preenchimento do Prontuário SUAS, reaproveitando a base de dados de famílias e vulnerabilidades já consolidada no Módulo de Mapeamento.

**d) Desenvolvimento do Módulo de Logística Humanitária e Bens**

&emsp;Recomenda-se a implementação da custódia de patrimônio (registro e inventário de bens sob guarda da Defesa Civil, com emissão de comprovantes) e da gestão de donativos (controle de estoque e distribuição baseada nas necessidades identificadas nos cadastros), consolidando o ciclo completo de resposta a desastres previsto no objetivo do TAPI.

**e) Evolução do Painel de Visualização de Dados**

&emsp;Sugere-se a evolução do painel de filtros atual para incorporar visualização espacial por mapas de calor de densidade de vulnerabilidade por região, conforme previsto no TAPI, e a adição de exportação de dados em formato PDF, complementando a exportação em CSV já disponível pelo endpoint `GET /relatorios/exportar`.

**f) Ampliação da cobertura de testes de usabilidade**

&emsp;Recomenda-se a aplicação de novas rodadas de teste de guerrilha e SUS após a implementação dos itens acima, com coleta sistemática de métricas quantitativas (nota SUS, taxa de conclusão de tarefas), de modo a permitir comparação objetiva de evolução entre versões do sistema nas próximas iterações do projeto.

**g) Diagrama de Implantação**

&emsp;Recomenda-se a elaboração do diagrama de implantação (deployment), representando os nós físicos de hospedagem do backend, frontend e banco de dados Supabase, bem como os canais de comunicação entre eles, de modo a documentar formalmente a topologia de infraestrutura do sistema em produção.

# <a name="c8"></a>8. Referências 

<sup>1</sup> PORTER, Michael E. As Cinco Forças Competitivas que Moldam a Estratégia. *Harvard Business Review*, Disponível em: https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy?language=pt. Acesso em: 26 abr. 2026. <br>

<sup>2</sup> BRASIL. Lei nº 12.608, de 10 de abril de 2012. Institui a Política Nacional de Proteção e Defesa Civil. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12608.htm. Acesso em: 26 abr. 2026. <br>

<sup>3</sup> BRASIL. Lei nº 14.750, de 12 de dezembro de 2023. Aprimora instrumentos de prevenção de acidentes ou desastres. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14750.htm. Acesso em 26 abr. 2026. <br>

<sup>4</sup> CENTRO NACIONAL DE MONITORAMENTO E ALERTAS DE DESASTRES NATURAIS (Cemaden). Defesa Civil de Santo André realiza visita técnica ao Cemaden. São José dos Campos: Cemaden, 2024. Disponível em: https://www.gov.br/cemaden/pt-br/assuntos/noticias-cemaden/defesa-civil-de-santo-andre-realiza-visita-tecnica-ao-cemaden. Acesso em: 27 abr. 2026. <br>

<sup>5</sup> SANTO ANDRÉ. Portal da Defesa Civil. Disponível em: https://portais.santoandre.sp.gov.br/defesacivil/. <br>

<sup>6</sup> SANTO ANDRÉ. Defesa Civil de Santo André é a segunda melhor do Brasil em índice de capacidade. Nov. 2025. Disponível em: https://web.santoandre.sp.gov.br/portal/noticias/0/3/197. <br>

<sup>7</sup> OLIVEIRA JUNIOR, Nilson José de. Modelo das 5 forças de Porter adaptadas à gestão pública. *Studies in Social Sciences Review*, 2022. Disponível em: https://ojs.studiespublicacoes.com.br/ojs/index.php/sssr/article/view/299. Acesso em: 24 abr. 2026. <br>

<sup>8</sup>BRASIL. Lei nº 13.709, de 14 de agosto de 2018. Lei Geral de Proteção de Dados Pessoais (LGPD). Diário Oficial da União, Brasília, DF, 15 ago. 2018. Disponível em: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm. Acesso em: 29 abr. 2026. <br>

<sup>9</sup>BRASIL. Decreto nº 11.350, de 1º de janeiro de 2023. Aprova a Estratégia de Governo Digital 2023–2026. Diário Oficial da União, Brasília, DF, 1 jan. 2023. Disponível em: https://www.in.gov.br/en/web/dou/-/decreto-n-11.350-de-1-de-janeiro-de-2023-458603054. Acesso em: 29 abr. 2026. <br>

<sup>10</sup>CARVALHO, M. M.; RABECHINI JR., R. Fundamentos em Gestão de Projetos: Construindo Competências para Gerenciar Projetos. 4. ed. São Paulo: Atlas, 2015. <br>

<sup>11</sup>DUTRA, J. et al. Transformação digital no setor público: resistência do usuário ao sistema de contratações federais. Revista de Administração Pública (RAP), Rio de Janeiro, v. 57, n. 5, 2023. Disponível em: https://periodicos.fgv.br/rap/article/view/94578. Acesso em: 29 abr. 2026. <br>

<sup>12</sup>ORGANIZAÇÃO DAS NAÇÕES UNIDAS (ONU). Transformar nosso mundo: a Agenda 2030 para o Desenvolvimento Sustentável. Nova York: ONU, 2015. Disponível em: https://brasil.un.org/pt-br/91863-agenda-2030-para-o-desenvolvimento-sustent%C3%A1vel. Acesso em: 29 abr. 2026. <br>

<sup>13</sup>PROJECT MANAGEMENT INSTITUTE (PMI). Um Guia do Conhecimento em Gerenciamento de Projetos (Guia PMBOK®). 6. ed. Newtown Square, PA: PMI, 2017. Disponível em: https://drive.google.com/file/d/1Rm7dkqvQcbBDUtsxQntorpy0fto_TNi0/view?usp=drive_link. Acesso em: 29 abr. 2026. <br>

<sup>14</sup>SILVA, J. R. da et al. Os impactos da adoção de soluções digitais na otimização da gestão pública no Brasil. COGNITIONIS Scientific Journal, v. 8, n. 1, 2025. Disponível em: https://revista.cognitioniss.org/index.php/cogn/article/view/640. Acesso em: 29 abr. 2026. <br>

<sup>15</sup>STANDISH GROUP. CHAOS Report. West Yarmouth, MA: Standish Group International, 1994–2013. Disponível em: https://www.standishgroup.com. Acesso em: 29 abr. 2026. [Síntese disponível em: https://caosdeuso.wordpress.com/2010/05/31/relatorio-do-caos/] <br>

<sup>16</sup>TEIXEIRA, E. et al. RAPHE: Um Framework para Gestão de Riscos em Projetos Acadêmicos. Revista Ibérica de Sistemas e Tecnologias de Informação (RISTI), n. E59, p. 51–66, set. 2023. Disponível em: https://scielo.pt/scielo.php?script=sci_arttext&pid=S1646-98952023000300051. Acesso em: 29 abr. 2026. <br>

<sup>17</sup>WORLD ECONOMIC FORUM (WEF). GovTech will be US$1.4 trillion opportunity by 2034. GovInsider, jan. 2025. Disponível em: https://govinsider.asia/intl-en/article/govtech-will-be-usdollar14-trillion-opportunity-by-2034-says-wef. Acesso em: 12 jun. 2026. <br>

<sup>18</sup>BRAZILLAB; ORACLE. Mapa Govtech Brasil 2024. São Paulo: BrazilLab, 2024. Disponível em: https://www.brazillab.org.br/mapa-govtech. Acesso em: 12 jun. 2026. <br>

