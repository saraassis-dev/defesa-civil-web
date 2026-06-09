# Inteli - Instituto de Tecnologia e Liderança

<p align="center">
<a href="https://www.inteli.edu.br/"><img src="./assets/inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
</p>

# GeoRisco Santo André

## Garotas do ENIAC

### Identificação do projeto

**Instituição:** Instituto de Tecnologia e Liderança (Inteli)  
**Curso:** Módulo 2  
**Grupo:** Garotas do ENIAC  
**Projeto:** GeoRisco Santo André  
**Parceiro:** Defesa Civil de Santo André  
**Ano:** 2026

## 🎓 Integrantes

- <a href="https://www.linkedin.com/in/ana-c%C3%A9lia-amaral/">Ana Célia Augusta Santos do Amaral</a>
- <a href="https://www.linkedin.com/in/beatrizqueiroz2909/">Beatriz da Silva Queiroz</a>
- <a href="https://www.linkedin.com/in/isabellaaassis/">Isabella Cristhini Ferreira de Assis</a>
- <a href="https://www.linkedin.com/in/la%C3%ADs-victoria-9744a4238/">Laís Victoria Lopes de Araújo</a>
- <a href="https://www.linkedin.com/in/ligia-mendes-correa/">Ligia Mendes Correa</a>
- <a href="https://www.linkedin.com/in/mell-aguiar/">Mell Carneiro Aguiar</a>
- <a href="https://www.linkedin.com/in/saranunesdeassis/">Sara Nunes de Assis</a>
- <a href="https://www.linkedin.com/in/yasmin-pinho-1112413a9/">Yasmin Mineiro de Pinho</a>

## 👩‍🏫 Professores

### Orientadora

- <a href="https://www.linkedin.com/in/camilanarantes/">Camila Naves Arantes</a>

### Docentes

- <a href="https://www.linkedin.com/in/bruna-mayer/">Bruna Mayer Costa</a>
- <a href="https://www.linkedin.com/in/profclaudioandre/">Claudio Fernando André</a>
- <a href="https://www.linkedin.com/in/crishna-irion-phd-7b5aa311/">Crishna Irion</a>
- <a href="https://www.linkedin.com/in/fabiocassiosouza/">Fabio Cassio de Souza</a>
- <a href="https://www.linkedin.com/in/henrique-mohallem-paiva-6854b460/">Henrique Mohallem Paiva</a>

## 📝 Descrição

&nbsp; &nbsp; &nbsp; &nbsp;O GeoRisco Santo André é uma aplicação web georreferenciada desenvolvida para apoiar a Defesa Civil de Santo André no cadastro e no monitoramento de famílias residentes em áreas de risco.

&nbsp; &nbsp; &nbsp; &nbsp;O projeto busca substituir registros físicos e informações fragmentadas por uma base de dados estruturada. A solução permite relacionar a localização das moradias às condições socioestruturais e aos perfis de vulnerabilidade de seus moradores, como crianças, pessoas idosas, gestantes e pessoas com deficiência ou mobilidade reduzida.

&nbsp; &nbsp; &nbsp; &nbsp;A aplicação contempla o cadastro de famílias e imóveis, a captura de coordenadas geográficas, a classificação de prioridades de evacuação e a consulta de registros por filtros operacionais. Dessa forma, contribui para reduzir retrabalho, apoiar decisões em situações de emergência e fortalecer o planejamento do Plano de Contingência municipal.

### Objetivo do projeto

Centralizar dados socioestruturais de populações situadas em áreas de risco e disponibilizar informações que auxiliem a Defesa Civil na identificação e na priorização de grupos vulneráveis durante ações preventivas, evacuações e atendimentos emergenciais.

### Funcionalidades principais

- Cadastro georreferenciado de famílias, moradores e imóveis;
- Registro de condições de saúde e mobilidade;
- Classificação de prioridade para evacuação;
- Consulta e filtragem de cadastros;
- Visualização de registros com coordenadas geográficas;
- Sincronização de cadastros coletados sem conexão;
- Edição, auditoria e inativação de registros;
- Exportação de dados consolidados em formato CSV.

## 📁 Estrutura de pastas

Os principais arquivos e diretórios presentes na raiz do projeto são:

- **`assets/`**: imagens e demais recursos visuais do projeto;

- **`documentos/`**: documentação do projeto, incluindo o Web Application Document (WAD);

- **`frontend/`**: arquivos relacionados à interface da aplicação;

- **`src/`**: código-fonte da WebAPI;

- **`tests/`**: testes automatizados;

- **`.env.example`**: exemplo das variáveis de ambiente necessárias;

- **`README.md`**: apresentação geral e instruções do projeto.

<br>

Diagrama de estrutura das pastas:

```text
├── assets          # Imagens e recursos visuais
├── documentos      # Documentação do projeto e WAD
├── frontend        # Interface da aplicação
├── src             # Código-fonte da WebAPI
├── tests           # Testes automatizados
├── .env.example    # Exemplo de variáveis de ambiente
└── README.md       # Apresentação e instruções do projeto
```

## 💻 Configuração para desenvolvimento e execução do código

### Como executar o projeto localmente

#### Pré-requisitos

- Node.js;
- npm;
- Instância configurada no Supabase.

**1.** Na raiz do projeto, instale as dependências:

```bash
npm install
```

**2.** Crie o arquivo `.env` com base no `.env.example` e informe as variáveis obrigatórias:

```env
SUPABASE_URL=
SUPABASE_ANON_KEY=
PORT=3000
```

**3.** Para executar a aplicação em ambiente de desenvolvimento:

```bash
npm run dev
```

**4.** Para compilar e executar a aplicação:

```bash
npm run build
npm start
```

Por padrão, a API estará disponível em `http://localhost:3000`. Para verificar seu funcionamento, acesse:

```text
GET http://localhost:3000/health
```

**5.** Para executar os testes automatizados:

```bash
npm test
```

## 📚 Documentação

A descrição completa do problema, dos requisitos, da arquitetura, da modelagem de dados, dos protótipos e dos testes está disponível no [Web Application Document](./documentos/wad.md).

## 🗃 Histórico de lançamentos

- **1.0 - 30/04/2026**
  - Versão 1.

- **2.0 - 15/05/2026**
  - Versão 2.

- **3.0 - 29/05/2026**
  - Versão 3.

- **4.0 - 12/06/2026**
  - Versão 4.

- **5.0 - 26/06/2026**
  - Versão 5.

## 📖 Referência

GAROTAS DO ENIAC. **GeoRisco Santo André: aplicação web georreferenciada para apoio à Defesa Civil**. São Paulo: Instituto de Tecnologia e Liderança, 2026.

## 📋 Licença

GeoRisco Santo André © 2026, por Inteli, Ana Célia Augusta Santos do Amaral, Beatriz da Silva Queiroz, Isabella Cristhini Ferreira de Assis, Laís Victoria Lopes de Araújo, Ligia Mendes Correa, Mell Carneiro Aguiar, Sara Nunes de Assis e Yasmin Mineiro de Pinho, está licenciado sob a <a href="https://creativecommons.org/licenses/by/4.0/deed.pt-br">Licença Creative Commons Atribuição 4.0 Internacional</a>. <img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" alt="Creative Commons" style="max-width:1em;max-height:1em;margin-left:.2em;"><img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" alt="Atribuição" style="max-width:1em;max-height:1em;margin-left:.2em;">
