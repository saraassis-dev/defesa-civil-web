# Inteli - Instituto de Tecnologia e Liderança 

<p align="center">
<a href= "https://www.inteli.edu.br/"><img src="/assets/inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
</p>

# Nome do projeto

## Nome do grupo

## :student: Integrantes: 
- <a href="https://www.linkedin.com/">Nome do integrante 1</a>
- <a href="https://www.linkedin.com/">Nome do integrante 2</a>
- <a href="https://www.linkedin.com/">Nome do integrante 3</a> 
- <a href="https://www.linkedin.com/">Nome do integrante 4</a> 
- <a href="https://www.linkedin.com/">Nome do integrante 5</a>
- <a href="https://www.linkedin.com/">Nome do integrante 6</a> 
- <a href="https://www.linkedin.com/">Nome do integrante 7</a>

## :teacher: Professores:
### Orientador(a) 
- <a href="https://www.linkedin.com/">Nome do professor 1</a>
### Instrutores
- <a href="https://www.linkedin.com/">Nome do professor 2</a>
- <a href="https://www.linkedin.com/">Nome do professor 3</a> 
- <a href="https://www.linkedin.com/">Nome do professor 4</a> 
- <a href="https://www.linkedin.com/">Nome do professor 5</a>
- <a href="https://www.linkedin.com/">Nome do professor 6</a>

## 📝 Descrição

_Descreva seu projeto (até 600 palavras)_

## 📝 Link de demonstração

_Coloque aqui o link para o vídeo de demonstração do projeto_

## 📁 Estrutura de pastas

Dentre os arquivos e pastas presentes na raiz do projeto, definem-se:

- <b>assets</b>: aqui estão os arquivos relacionados a elementos não-estruturados deste repositório, como imagens.

- <b>document</b>: aqui estão todos os documentos do projeto, como o Web Application  Document (WAD) bem como documentos complementares, na pasta "other".

- <b>src</b>: Todo o código fonte criado para o desenvolvimento do projeto de aplicação web.

- <b>README.md</b>: arquivo que serve como guia introdutório e explicação geral sobre o projeto e a aplicação (o mesmo arquivo que você está lendo agora).

## 💻 Configuração para desenvolvimento e execução do código

*Acrescentar as informações necessárias sobre pré-requisitos (IDEs, bibliotecas, serviços etc.) e instalação básica do projeto, descrevendo eventuais versões utilizadas. Colocar um passo a passo de como o leitor pode baixar o código e executar a aplicação a partir de sua máquina local.*

*exemplo de instruções*

Aqui encontram-se todas as instruções necessárias para a instalação de todos os programas, bibliotecas e ferramentas imprescindíveis para a configuração do ambiente de desenvolvimento.

1. Baixar e instalar o node.js: [https://nodejs.org/pt-br/](https://nodejs.org/pt-br/) (versão 16.15.1 LTS)
2. Clone o repositório em questão.
3. No modo administrador, abra o "prompt de comando" ou o "terminal" e, após, abra a pasta "src/backend" no diretório raiz do repositório clonado e digite o segundo comando:

```sh
npm install
```

Isso instalará todas as dependências definidas no arquivo <b>package.json</b> que são necessárias para rodar o projeto. Agora o projeto já está pronto para ser modificado. Caso ainda deseje iniciar a aplicação, digite o comando abaixo no terminal:

```sh
npm start
```
5. Agora você pode acessar a aplicação através do link http://localhost:1234/
6. O servidor está online.

## 🗃 Histórico de lançamentos

* 0.5.0 - XX/XX/2024
    * 
* 0.4.0 - XX/XX/2024
    * 
* 0.3.0 - XX/XX/2024
    * 
* 0.2.0 - XX/XX/2024
    * 
* 0.1.0 - XX/XX/2024
    *

## 📋 Licença/License
```
Alunos inteli (remover essa observação do readme.md após leitura e execução, junto com o link para o tutorial):

1. Siga o tutorial para criação da licença: https://drive.google.com/file/d/1hXWLHUhjBkPVuGqeE2LZKozFntnJZzlx/view
```

<img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1"><img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1"><p xmlns:cc="http://creativecommons.org/ns#" xmlns:dct="http://purl.org/dc/terms/"><a property="dct:title" rel="cc:attributionURL" href="https://github.com/Intelihub/Template_M2/">MODELO GIT INTELI</a> by <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://www.yggbrasil.com.br/vr">Inteli, Nome do integrante 1, Nome do integrante 2, Nome do integrante 3, Nome do integrante 4, Nome do integrante 5, Nome do integrante 6, Nome do integrante 7</a> is licensed under <a href="http://creativecommons.org/licenses/by/4.0/?ref=chooser-v1" target="_blank" rel="license noopener noreferrer" style="display:inline-block;">Attribution 4.0 International</a>.</p>

## Backend - Art. 8

Nessa parte foi criada uma API em Node.js com TypeScript e Express para testar os endpoints prioritarios do projeto. A persistencia usa PostgreSQL no Supabase, seguindo o modelo relacional em que `moradia` e a entidade central do cadastro familiar. O backend nao salva dados em memoria e nao inicia sem `SUPABASE_URL` e `SUPABASE_ANON_KEY`.

O backend esta dentro da pasta `src` e foi separado em:

- `controllers`: recebem as requisicoes
- `services`: ficam as regras principais
- `repositories`: camada de acesso aos dados
- `dtos`: validacoes dos dados de entrada
- `models`: montagem dos objetos e calculos
- `routes`: lista das rotas implementadas

### Como rodar

Entre na pasta do projeto e rode:

```sh
npm install
```

Depois inicie o servidor:

```sh
npm run build
npm start
```

Se precisar mudar a porta, copie `.env.example` para `.env` e altere o valor de `PORT`. Tambem configure `SUPABASE_URL` e `SUPABASE_ANON_KEY`, pois elas sao obrigatorias para iniciar a API.

Se estiver tudo certo, vai aparecer:

```txt
GeoRisco WebAPI rodando em http://localhost:3000
```

Para conferir se o servidor subiu:

```txt
GET http://localhost:3000/health
```

### Como testar

Os testes locais podem ser rodados com:

```sh
npm test
```

### Rotas feitas

| RF | Metodo | Rota | O que faz |
| --- | --- | --- | --- |
| RF001, RF003, RF004, RF005, RF007, RF014, RF015 | POST | `/familias` | Cadastra uma familia e calcula a prioridade de evacuacao. |
| RF002 | POST | `/familias/sincronizar` | Recebe cadastros salvos offline e devolve um resumo com sucessos e falhas. |
| RF004, RF009 | POST | `/familias/:id/saude` | Registra vulnerabilidade, mobilidade, gestacao e lactacao de um morador. |
| RF006 | GET | `/familias/mapa` | Lista os cadastros que possuem coordenadas para aparecerem no mapa. |
| RF008 | GET | `/usuarios/permissoes` | Retorna as permissoes disponiveis para agente, analista ou gestor. |
| RF010 | GET | `/familias` | Lista os cadastros ativos com paginacao simples. |
| RF011, RF012 | GET | `/familias/busca` | Busca por nome, setor de risco, vulnerabilidade e prioridade. |
| RF017 | PUT | `/familias/:id` | Edita o cadastro e gera historico de auditoria. |
| RF019 | GET | `/relatorios/exportar` | Exporta cadastros ativos em CSV para analista ou gestor. |
| RF021 | PUT | `/familias/:id/inativar` | Inativa o cadastro sem apagar os dados. |

### Exemplo para cadastrar familia

Rota:

```txt
POST http://localhost:3000/familias
```

Body:

```json
{
  "idProfissional": 1,
  "responsavel": {
    "nomeCompleto": "Maria Silva",
    "dataNascimento": "1980-05-10",
    "sexo": "feminino"
  },
  "moradia": {
    "destinoEvacuacao": "Abrigo Municipal",
    "meioRecebimentoAlerta": "WhatsApp"
  },
  "endereco": {
    "rua": "Rua A",
    "numero": "100",
    "bairro": "Vila Luzita",
    "coordenadas": {
      "latitude": -23.7,
      "longitude": -46.5
    }
  },
  "construcao": {
    "numeroPavimentos": "1",
    "tipoConstrucao": "alvenaria",
    "usoImovel": "residencial",
    "condicaoOcupacao": "proprio",
    "grauRisco": "R3"
  },
  "avaliacaoRisco": {
    "areaRisco": "Setor 1"
  },
  "moradores": [
    {
      "nomeCompleto": "Joao Silva",
      "dataNascimento": "2015-08-20",
      "sexo": "masculino",
      "parentesco": "filho",
      "vulnerabilidade": {
        "tipoMobilidade": "acamado"
      }
    }
  ]
}
```

### Exemplo para sincronizar cadastros offline

Rota:

```txt
POST http://localhost:3000/familias/sincronizar
```

Body:

```json
{
  "cadastros": [
    {
      "idProfissional": 1,
      "responsavel": {
        "nomeCompleto": "Maria Silva",
        "dataNascimento": "1980-05-10",
        "sexo": "feminino"
      },
      "moradia": {},
      "endereco": {
        "rua": "Rua A",
        "numero": "100",
        "bairro": "Vila Luzita",
        "coordenadas": {
          "latitude": -23.7,
          "longitude": -46.5
        }
      },
      "construcao": {
        "numeroPavimentos": "1",
        "tipoConstrucao": "alvenaria",
        "usoImovel": "residencial",
        "condicaoOcupacao": "proprio",
        "grauRisco": "R3"
      },
      "avaliacaoRisco": {
        "areaRisco": "Setor 1"
      },
      "moradores": [
        {
          "nomeCompleto": "Joao Silva",
          "dataNascimento": "2015-08-20",
          "sexo": "masculino",
          "parentesco": "filho",
          "vulnerabilidade": {
            "tipoMobilidade": "reduzida"
          }
        }
      ]
    }
  ]
}
```

### Exemplos de consulta

```txt
GET http://localhost:3000/familias
GET http://localhost:3000/familias?pagina=1&limite=10
GET http://localhost:3000/familias/busca?nome=Maria
GET http://localhost:3000/familias/busca?setor_risco=Setor%201&vulnerabilidade=acamado&prioridade=maxima
GET http://localhost:3000/usuarios/permissoes?perfil=gestor
GET http://localhost:3000/relatorios/exportar?perfil=gestor
```

### Exemplo para buscar dados do mapa

```txt
GET http://localhost:3000/familias/mapa
GET http://localhost:3000/familias/mapa?bairro=Vila%20Luzita
GET http://localhost:3000/familias/mapa?setorRisco=Setor%201&perfilVulnerabilidade=acamado
```

### Exemplo para registrar saude/vulnerabilidade

Depois de cadastrar uma familia, usar o `id` da familia e o `id` do morador retornados no `POST /familias`.

```txt
POST http://localhost:3000/familias/familia-123/saude
```

```json
{
  "moradorId": "morador-123",
  "tipoMobilidade": "acamado",
  "tipoDeficiencia": "motora",
  "gestante": true,
  "periodoGestacional": "20 semanas",
  "lactante": false
}
```

### Exemplo para editar cadastro

```txt
PUT http://localhost:3000/familias/familia-123
```

```json
{
  "idProfissional": 1,
  "responsavel": {
    "nomeCompleto": "Maria Silva Atualizada"
  },
  "motivoAlteracao": "Correcao de dados"
}
```

### Exemplo para inativar cadastro

```txt
PUT http://localhost:3000/familias/familia-123/inativar
```

```json
{
  "idProfissional": 1,
  "motivoAlteracao": "Familia mudou de endereco"
}
```

