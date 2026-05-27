# Endpoints do Backend GeoRisco

Base local:

```txt
http://localhost:3000
```

Header para requests com body:

```txt
Content-Type: application/json
```

## Observacoes de Persistencia

- A API usa `/familias` por linguagem de produto e por rastreabilidade com RF001/RF003.
- No banco PostgreSQL/Supabase, o cadastro e persistido com `moradia` como entidade central.
- O campo `id` retornado em `familia.id` representa `moradia.id`.
- O campo `moradores[].id` representa `pessoa.id`.
- `idProfissional` deve apontar para um registro existente em `profissional.id`.
- `offlineId` foi removido do contrato porque nao existe no modelo fisico planejado.
- A tabela de auditoria usada e `historico_alteracao`, no singular, conforme a migration.

Seed minimo para testar em uma base Supabase vazia:

```sql
INSERT INTO profissional (id, cpf, nome_completo, cargo)
VALUES (1, '000.000.000-00', 'Profissional Teste', 'agente_campo')
ON CONFLICT (id) DO NOTHING;

SELECT setval(pg_get_serial_sequence('profissional', 'id'), (SELECT MAX(id) FROM profissional));
```

## Mapa RF/RN/Endpoint

| RF | RN | Metodo | Endpoint | Objetivo |
| --- | --- | --- | --- | --- |
| RF001, RF003, RF004, RF005, RF007, RF014, RF015 | RN01, RN04, RN05, RN06, RN07, RN12, RN14 | POST | `/familias` | Cadastrar moradia, responsavel, endereco, construcao, avaliacao de risco, moradores e vulnerabilidades. |
| RF002 | RN02, RN03 | POST | `/familias/sincronizar` | Receber lote de cadastros armazenados localmente pelo front. |
| RF004, RF009 | RN06, RN11 | POST | `/familias/:id/saude` | Atualizar vulnerabilidade de uma pessoa da moradia. |
| RF006 | RN15 | GET | `/familias/mapa` | Retornar pontos georreferenciados agrupados por moradia. |
| RF010 | RN08 | GET | `/familias` | Listar cadastros ativos com paginacao. |
| RF011, RF012 | RN10, RN13, RN15 | GET | `/familias/busca` | Buscar por nome, setor de risco, vulnerabilidade e prioridade. |
| RF017 | RN08, RN09, RN10 | PUT | `/familias/:id` | Editar cadastro ativo e registrar historico. |
| RF019 | RN10 | GET | `/relatorios/exportar` | Exportar CSV para gestor ou analista. |
| RF021 | RN08, RN09 | PUT | `/familias/:id/inativar` | Inativar moradia sem excluir dados. |

## POST /familias

Cria um cadastro familiar completo. Internamente grava em `moradia`, `endereco`, `informacoes_construcao`, `avaliacao_risco`, `pessoa`, `chefe_de_familia`, `membro` e `vulnerabilidade`.

Request:

```json
{
  "idProfissional": 1,
  "responsavel": {
    "nomeCompleto": "Maria Silva",
    "dataNascimento": "1980-05-10",
    "sexo": "feminino",
    "nomeSocial": "Maria",
    "cpf": "123.456.789-00",
    "telefone": "11999999999",
    "vulnerabilidade": {
      "tipoMobilidade": "normal",
      "tipoDeficiencia": "nenhuma"
    }
  },
  "moradia": {
    "destinoEvacuacao": "Abrigo Municipal",
    "meioRecebimentoAlerta": "WhatsApp"
  },
  "endereco": {
    "rua": "Rua A",
    "numero": "100",
    "bairro": "Vila Luzita",
    "cidade": "Santo Andre",
    "estado": "SP",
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
    "tempoResidencia": "5 anos",
    "grauRisco": "R3"
  },
  "avaliacaoRisco": {
    "areaRisco": "Setor 1",
    "observacoes": "Encosta monitorada"
  },
  "moradores": [
    {
      "nomeCompleto": "Joao Silva",
      "dataNascimento": "2015-08-20",
      "sexo": "masculino",
      "parentesco": "filho",
      "vulnerabilidade": {
        "tipoMobilidade": "acamado",
        "tipoDeficiencia": "motora"
      }
    }
  ]
}
```

Response `201`:

```json
{
  "mensagem": "Familia cadastrada com sucesso",
  "familia": {
    "id": "1",
    "idMoradia": "1",
    "idProfissional": "1",
    "responsavel": {
      "id": "1",
      "nomeCompleto": "Maria Silva",
      "dataNascimento": "1980-05-10",
      "sexo": "feminino",
      "cpf": "123.456.789-00",
      "vulnerabilidade": {
        "tipoMobilidade": "normal",
        "tipoDeficiencia": "nenhuma"
      }
    },
    "moradia": {
      "status": "ativo",
      "grauRisco": "R3",
      "setorRisco": "Setor 1",
      "bairro": "Vila Luzita"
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
        "id": "1",
        "nomeCompleto": "Maria Silva",
        "vulnerabilidade": {
          "tipoMobilidade": "normal"
        }
      },
      {
        "id": "2",
        "nomeCompleto": "Joao Silva",
        "parentesco": "filho",
        "vulnerabilidade": {
          "tipoMobilidade": "acamado"
        }
      }
    ],
    "prioridadeEvacuacao": "maxima",
    "criadoEm": "2026-05-27T00:00:00.000Z"
  }
}
```

Erros comuns:

```json
{
  "erro": "Dados invalidos para cadastro de familia",
  "detalhes": [
    "idProfissional e obrigatorio",
    "construcao.grauRisco e obrigatorio"
  ]
}
```

## POST /familias/sincronizar

Recebe lote de cadastros completos. O backend nao usa `offlineId`; a responsabilidade de armazenamento local fica no cliente, conforme RN03.

Request:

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
        "bairro": "Vila Luzita"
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
      "moradores": []
    }
  ]
}
```

Response `200`:

```json
{
  "mensagem": "Sincronizacao finalizada",
  "resultado": {
    "totalRecebidos": 1,
    "totalSucesso": 1,
    "totalFalhas": 0,
    "resultados": [
      {
        "indice": 0,
        "sucesso": true,
        "id": "1",
        "idMoradia": "1",
        "prioridadeEvacuacao": "media"
      }
    ]
  }
}
```

## GET /familias

Query params:

| Campo | Tipo | Exemplo |
| --- | --- | --- |
| `pagina` | number | `1` |
| `limite` | number | `20` |
| `incluir_inativos` | boolean string | `true` |

Request:

```txt
GET /familias?pagina=1&limite=20&incluir_inativos=false
```

Response `200`:

```json
{
  "pagina": 1,
  "limite": 20,
  "total": 1,
  "registros": [
    {
      "id": "1",
      "idMoradia": "1",
      "moradia": {
        "status": "ativo",
        "bairro": "Vila Luzita",
        "setorRisco": "Setor 1"
      },
      "prioridadeEvacuacao": "maxima"
    }
  ]
}
```

## GET /familias/busca

Query params:

| Campo | Exemplo |
| --- | --- |
| `nome` | `Maria` |
| `setor_risco` ou `setorRisco` | `Setor 1` |
| `vulnerabilidade` | `acamado` |
| `prioridade` | `maxima` |

Request:

```txt
GET /familias/busca?setor_risco=Setor%201&vulnerabilidade=acamado&prioridade=maxima
```

Response `200`:

```json
{
  "total": 1,
  "registros": [
    {
      "id": "1",
      "responsavel": {
        "nomeCompleto": "Maria Silva"
      },
      "moradia": {
        "setorRisco": "Setor 1"
      },
      "prioridadeEvacuacao": "maxima"
    }
  ]
}
```

## GET /familias/mapa

Query params:

| Campo | Exemplo |
| --- | --- |
| `bairro` | `Vila Luzita` |
| `setorRisco` | `Setor 1` |
| `perfilVulnerabilidade` | `acamado` |

Response `200`:

```json
{
  "totalPontos": 1,
  "pontos": [
    {
      "idFamilia": "1",
      "responsavel": "Maria Silva",
      "bairro": "Vila Luzita",
      "setorRisco": "Setor 1",
      "coordenadas": {
        "latitude": -23.7,
        "longitude": -46.5
      },
      "totalMoradores": 2,
      "prioridadeEvacuacao": "maxima",
      "perfisPrioritarios": [
        {
          "nomeCompleto": "Joao Silva",
          "tipoMobilidade": "acamado"
        }
      ]
    }
  ],
  "alertas": {
    "semCoordenadas": []
  }
}
```

## POST /familias/:id/saude

`:id` e `moradia.id`. `moradorId` ou `pessoaId` e `pessoa.id`.

Request:

```json
{
  "moradorId": "2",
  "tipoMobilidade": "acamado",
  "tipoDeficiencia": "motora",
  "observacao": "Precisa de apoio para evacuacao",
  "necessitaMedicacao": true,
  "medicacao": "Insulina",
  "gestante": false,
  "lactante": false
}
```

Response `201`:

```json
{
  "mensagem": "Vulnerabilidade registrada com sucesso",
  "familia": {
    "id": "1",
    "prioridadeEvacuacao": "maxima"
  },
  "vulnerabilidade": {
    "tipoMobilidade": "acamado",
    "tipoDeficiencia": "motora"
  }
}
```

## PUT /familias/:id

Edita campos de um cadastro ativo. `idProfissional` e obrigatorio para auditoria.

Request:

```json
{
  "idProfissional": 1,
  "motivoAlteracao": "Correcao cadastral",
  "responsavel": {
    "nomeCompleto": "Maria Silva Atualizada"
  },
  "endereco": {
    "rua": "Rua B",
    "numero": "200",
    "bairro": "Centro"
  },
  "construcao": {
    "numeroPavimentos": "2",
    "tipoConstrucao": "alvenaria",
    "usoImovel": "residencial",
    "condicaoOcupacao": "proprio",
    "grauRisco": "R4"
  },
  "avaliacaoRisco": {
    "areaRisco": "Setor 2"
  }
}
```

Response `200`:

```json
{
  "mensagem": "Cadastro atualizado com sucesso",
  "familia": {
    "id": "1",
    "responsavel": {
      "nomeCompleto": "Maria Silva Atualizada"
    }
  },
  "historicoAlteracao": [
    {
      "idFamilia": "1",
      "idProfissional": "1",
      "entidadeAlterada": "responsavel",
      "campoAlterado": "responsavel.nomeCompleto",
      "valorAnterior": "Maria Silva",
      "valorNovo": "Maria Silva Atualizada",
      "motivoAlteracao": "Correcao cadastral"
    }
  ]
}
```

## PUT /familias/:id/inativar

Request:

```json
{
  "idProfissional": 1,
  "motivoAlteracao": "Familia mudou de endereco"
}
```

Response `200`:

```json
{
  "mensagem": "Cadastro inativado com sucesso",
  "familia": {
    "id": "1",
    "moradia": {
      "status": "inativo"
    }
  },
  "historicoAlteracao": [
    {
      "idFamilia": "1",
      "idProfissional": "1",
      "campoAlterado": "moradia.status",
      "valorAnterior": "ativo",
      "valorNovo": "inativo"
    }
  ]
}
```

## GET /usuarios/permissoes

Request:

```txt
GET /usuarios/permissoes?perfil=gestor
```

Response `200`:

```json
{
  "perfil": "gestor",
  "permissoes": [
    "familias:criar",
    "familias:consultar",
    "relatorios:exportar"
  ]
}
```

## GET /relatorios/exportar

Request:

```txt
GET /relatorios/exportar?perfil=gestor
```

Response `200`:

```csv
id,responsavel,bairro,setor_risco,prioridade,total_moradores,status
"1","Maria Silva","Vila Luzita","Setor 1","maxima","2","ativo"
```
