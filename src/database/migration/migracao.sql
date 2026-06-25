-- GeoRisco - migration alinhada ao contrato atual do frontend/backend.
-- Idempotente: pode ser executada em banco novo ou em Supabase ja existente.

-- Correcao antecipada para bancos ja existentes: o login do operador e livre,
-- entao MORADIA nao pode depender de PROFISSIONAL cadastrado.
DO $$
BEGIN
    IF to_regclass('"MORADIA"') IS NOT NULL THEN
        ALTER TABLE "MORADIA" ALTER COLUMN id_profissional DROP NOT NULL;
        ALTER TABLE "MORADIA" DROP CONSTRAINT IF EXISTS fk_moradia_profissional;
        ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS operador_cadastro_nome VARCHAR(255);
        ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS operador_cadastro_cpf VARCHAR(30);
        ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS operador_atualizacao_nome VARCHAR(255);
        ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS operador_atualizacao_cpf VARCHAR(30);
        NOTIFY pgrst, 'reload schema';
    END IF;
END;
$$;

DO $$
BEGIN
    IF to_regclass('"VINCULO_MORADIA_PESSOA"') IS NOT NULL THEN
        ALTER TABLE "VINCULO_MORADIA_PESSOA" DROP CONSTRAINT IF EXISTS fk_vinculo_profissional;
        ALTER TABLE "VINCULO_MORADIA_PESSOA" ADD COLUMN IF NOT EXISTS operador_nome VARCHAR(255);
        ALTER TABLE "VINCULO_MORADIA_PESSOA" ADD COLUMN IF NOT EXISTS operador_cpf VARCHAR(30);
        NOTIFY pgrst, 'reload schema';
    END IF;
END;
$$;

-- Correcao antecipada para bancos ja existentes: o backend envia esses campos
-- ao criar ENDERECO, e o PostgREST precisa ve-los no schema.
DO $$
BEGIN
    IF to_regclass('"ENDERECO"') IS NOT NULL THEN
        ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS localizacao_manual BOOLEAN DEFAULT FALSE;
        ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS justificativa_localizacao_manual TEXT;
        ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS gps_accuracy NUMERIC(12, 4);
        ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS gps_origem VARCHAR(30);
        ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS gps_capturado_em TIMESTAMP;
        NOTIFY pgrst, 'reload schema';
    END IF;
END;
$$;

CREATE TABLE IF NOT EXISTS "USUARIOS" (
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    data_nascimento DATE,
    status VARCHAR(20) DEFAULT 'ativo',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "PROFISSIONAL" (
    id BIGSERIAL PRIMARY KEY,
    cpf VARCHAR(14) UNIQUE NOT NULL,
    nome_completo VARCHAR(255) NOT NULL,
    cargo VARCHAR(100) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "MORADIA" (
    id BIGSERIAL PRIMARY KEY,
    id_profissional BIGINT,
    operador_cadastro_nome VARCHAR(255),
    operador_cadastro_cpf VARCHAR(30),
    operador_atualizacao_nome VARCHAR(255),
    operador_atualizacao_cpf VARCHAR(30),
    destino_evacuacao TEXT,
    meio_recebimento_alerta VARCHAR(100),
    possui_veiculo BOOLEAN,
    status VARCHAR(20) DEFAULT 'ativo',
    offline_id VARCHAR(100),
    sincronizado_em TIMESTAMP,
    data_ultima_confirmacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    versao INTEGER NOT NULL DEFAULT 1,
    ultima_mutacao_cliente VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS "ENDERECO" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT UNIQUE NOT NULL,
    rua VARCHAR(255) NOT NULL DEFAULT 'nao_informado',
    numero VARCHAR(20) NOT NULL DEFAULT 'S/N',
    bairro VARCHAR(150) NOT NULL,
    complemento TEXT,
    cidade VARCHAR(150) DEFAULT 'Santo Andre',
    cep VARCHAR(9),
    estado VARCHAR(2) DEFAULT 'SP',
    pais VARCHAR(80) DEFAULT 'Brasil',
    referencia TEXT,
    coordenadas POINT,
    localizacao_manual BOOLEAN DEFAULT FALSE,
    justificativa_localizacao_manual TEXT,
    gps_accuracy NUMERIC(12, 4),
    gps_origem VARCHAR(30),
    gps_capturado_em TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "INFORMACOES_CONSTRUCAO" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT UNIQUE NOT NULL,
    numero_pavimentos VARCHAR(10) NOT NULL DEFAULT '1',
    tipo_construcao VARCHAR(100) NOT NULL,
    tipo_construcao_outro VARCHAR(255),
    uso_imovel VARCHAR(100) NOT NULL DEFAULT 'residencial',
    condicao_ocupacao VARCHAR(100) NOT NULL DEFAULT 'proprio',
    tempo_residencia VARCHAR(50),
    grau_risco VARCHAR(2) NOT NULL DEFAULT 'R1'
);

CREATE TABLE IF NOT EXISTS "AVALIACAO_RISCO" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT UNIQUE NOT NULL,
    observacoes TEXT,
    historico_ocorrencias TEXT,
    area_risco VARCHAR(150) NOT NULL
);

CREATE TABLE IF NOT EXISTS "PESSOA" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT NOT NULL,
    nome_completo VARCHAR(255) NOT NULL,
    nome_social VARCHAR(255),
    apelido VARCHAR(100),
    cpf VARCHAR(14),
    data_nascimento DATE NOT NULL,
    sexo VARCHAR(20) NOT NULL DEFAULT 'nao_informado',
    renda NUMERIC(12, 2),
    escolaridade VARCHAR(100),
    status_vida VARCHAR(30) DEFAULT 'ativo',
    parentesco VARCHAR(100),
    parentesco_outro VARCHAR(255),
    situacao_operacional VARCHAR(50) DEFAULT 'presente',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "CHEFE_FAMILIA" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT UNIQUE NOT NULL,
    id_pessoa BIGINT UNIQUE NOT NULL,
    nome_social VARCHAR(255),
    apelido VARCHAR(100),
    cpf VARCHAR(14),
    rg VARCHAR(30),
    telefone VARCHAR(20),
    telefone_emergencia VARCHAR(20),
    email VARCHAR(255),
    nis VARCHAR(20),
    cor_raca VARCHAR(50),
    estado_civil VARCHAR(30),
    nome_pai VARCHAR(255),
    nome_mae VARCHAR(255),
    profissao VARCHAR(150),
    tempo_residencia VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS "VULNERABILIDADE" (
    id BIGSERIAL PRIMARY KEY,
    id_pessoa BIGINT UNIQUE NOT NULL,
    tipo_deficiencia TEXT DEFAULT 'nenhuma',
    observacao TEXT,
    tipo_mobilidade VARCHAR(50) DEFAULT 'normal',
    necessita_medicacao BOOLEAN DEFAULT FALSE,
    medicacao TEXT,
    gestante BOOLEAN DEFAULT FALSE,
    periodo_gestacao VARCHAR(50),
    lactante BOOLEAN DEFAULT FALSE,
    periodo_amamentacao VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS "PESSOA_DEFICIENCIA" (
    id BIGSERIAL PRIMARY KEY,
    id_pessoa BIGINT NOT NULL,
    tipo_deficiencia VARCHAR(50) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "ANIMAL" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT NOT NULL,
    especie VARCHAR(100) NOT NULL,
    porte VARCHAR(20),
    quantidade INTEGER DEFAULT 1,
    observacoes TEXT,
    fotos JSONB DEFAULT '[]'::jsonb,
    cadastrado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atualizado_em TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "FOTO" (
    id BIGSERIAL PRIMARY KEY,
    id_endereco BIGINT NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    url TEXT NOT NULL,
    nome_arquivo TEXT,
    anexada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "VINCULO_MORADIA_PESSOA" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT NOT NULL,
    id_profissional BIGINT,
    operador_nome VARCHAR(255),
    operador_cpf VARCHAR(30),
    id_pessoa BIGINT,
    entidade_alterada VARCHAR(100),
    campo_alterado VARCHAR(100),
    valor_anterior TEXT,
    valor_novo TEXT,
    motivo_alteracao TEXT,
    data_alteracao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status_vinculo VARCHAR(50) DEFAULT 'ativo',
    data_inicio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_fim TIMESTAMP
);

-- Colunas novas em bancos ja criados anteriormente.
ALTER TABLE "PROFISSIONAL" ADD COLUMN IF NOT EXISTS criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS destino_evacuacao TEXT;
ALTER TABLE "MORADIA" ALTER COLUMN id_profissional DROP NOT NULL;
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS operador_cadastro_nome VARCHAR(255);
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS operador_cadastro_cpf VARCHAR(30);
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS operador_atualizacao_nome VARCHAR(255);
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS operador_atualizacao_cpf VARCHAR(30);
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS meio_recebimento_alerta VARCHAR(100);
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS possui_veiculo BOOLEAN;
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS status VARCHAR(20) DEFAULT 'ativo';
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS offline_id VARCHAR(100);
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS sincronizado_em TIMESTAMP;
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS data_ultima_confirmacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS versao INTEGER NOT NULL DEFAULT 1;
ALTER TABLE "MORADIA" ADD COLUMN IF NOT EXISTS ultima_mutacao_cliente VARCHAR(100);

ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS pais VARCHAR(80) DEFAULT 'Brasil';
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS referencia TEXT;
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS coordenadas POINT;
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS estado VARCHAR(2) DEFAULT 'SP';
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS localizacao_manual BOOLEAN DEFAULT FALSE;
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS justificativa_localizacao_manual TEXT;
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS gps_accuracy NUMERIC(12, 4);
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS gps_origem VARCHAR(30);
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS gps_capturado_em TIMESTAMP;

ALTER TABLE "INFORMACOES_CONSTRUCAO" ADD COLUMN IF NOT EXISTS uso_imovel VARCHAR(100) DEFAULT 'residencial';
ALTER TABLE "INFORMACOES_CONSTRUCAO" ADD COLUMN IF NOT EXISTS condicao_ocupacao VARCHAR(100) DEFAULT 'proprio';
ALTER TABLE "INFORMACOES_CONSTRUCAO" ADD COLUMN IF NOT EXISTS tempo_residencia VARCHAR(50);
ALTER TABLE "INFORMACOES_CONSTRUCAO" ADD COLUMN IF NOT EXISTS tipo_construcao_outro VARCHAR(255);
ALTER TABLE "INFORMACOES_CONSTRUCAO" ADD COLUMN IF NOT EXISTS grau_risco VARCHAR(2) DEFAULT 'R1';
UPDATE "INFORMACOES_CONSTRUCAO" SET grau_risco = 'R1' WHERE grau_risco = 'R2';

ALTER TABLE "PESSOA" ADD COLUMN IF NOT EXISTS renda NUMERIC(12, 2);
ALTER TABLE "PESSOA" ADD COLUMN IF NOT EXISTS nome_social VARCHAR(255);
ALTER TABLE "PESSOA" ADD COLUMN IF NOT EXISTS apelido VARCHAR(100);
ALTER TABLE "PESSOA" ADD COLUMN IF NOT EXISTS cpf VARCHAR(14);
ALTER TABLE "PESSOA" ADD COLUMN IF NOT EXISTS escolaridade VARCHAR(100);
ALTER TABLE "PESSOA" ADD COLUMN IF NOT EXISTS status_vida VARCHAR(30) DEFAULT 'ativo';
ALTER TABLE "PESSOA" ADD COLUMN IF NOT EXISTS parentesco VARCHAR(100);
ALTER TABLE "PESSOA" ADD COLUMN IF NOT EXISTS parentesco_outro VARCHAR(255);
ALTER TABLE "PESSOA" ADD COLUMN IF NOT EXISTS situacao_operacional VARCHAR(50) DEFAULT 'presente';
ALTER TABLE "PESSOA" ADD COLUMN IF NOT EXISTS criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS nome_social VARCHAR(255);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS apelido VARCHAR(100);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS cpf VARCHAR(14);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS rg VARCHAR(30);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS telefone VARCHAR(20);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS telefone_emergencia VARCHAR(20);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS email VARCHAR(255);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS nis VARCHAR(20);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS cor_raca VARCHAR(50);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS estado_civil VARCHAR(30);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS nome_pai VARCHAR(255);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS nome_mae VARCHAR(255);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS profissao VARCHAR(150);
ALTER TABLE "CHEFE_FAMILIA" ADD COLUMN IF NOT EXISTS tempo_residencia VARCHAR(50);

ALTER TABLE "VULNERABILIDADE" ALTER COLUMN tipo_deficiencia TYPE TEXT;
ALTER TABLE "VULNERABILIDADE" ADD COLUMN IF NOT EXISTS observacao TEXT;
ALTER TABLE "VULNERABILIDADE" ADD COLUMN IF NOT EXISTS tipo_mobilidade VARCHAR(50) DEFAULT 'normal';
ALTER TABLE "VULNERABILIDADE" ADD COLUMN IF NOT EXISTS necessita_medicacao BOOLEAN DEFAULT FALSE;
ALTER TABLE "VULNERABILIDADE" ADD COLUMN IF NOT EXISTS medicacao TEXT;
ALTER TABLE "VULNERABILIDADE" ADD COLUMN IF NOT EXISTS gestante BOOLEAN DEFAULT FALSE;
ALTER TABLE "VULNERABILIDADE" ADD COLUMN IF NOT EXISTS periodo_gestacao VARCHAR(50);
ALTER TABLE "VULNERABILIDADE" ADD COLUMN IF NOT EXISTS lactante BOOLEAN DEFAULT FALSE;
ALTER TABLE "VULNERABILIDADE" ADD COLUMN IF NOT EXISTS periodo_amamentacao VARCHAR(50);

ALTER TABLE "ANIMAL" ADD COLUMN IF NOT EXISTS porte VARCHAR(20);
ALTER TABLE "ANIMAL" ADD COLUMN IF NOT EXISTS quantidade INTEGER DEFAULT 1;
ALTER TABLE "ANIMAL" ADD COLUMN IF NOT EXISTS observacoes TEXT;
ALTER TABLE "ANIMAL" ADD COLUMN IF NOT EXISTS fotos JSONB DEFAULT '[]'::jsonb;
ALTER TABLE "ANIMAL" ADD COLUMN IF NOT EXISTS cadastrado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "ANIMAL" ADD COLUMN IF NOT EXISTS atualizado_em TIMESTAMP;

ALTER TABLE "FOTO" ADD COLUMN IF NOT EXISTS nome_arquivo TEXT;
ALTER TABLE "FOTO" ADD COLUMN IF NOT EXISTS anexada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "FOTO" DROP COLUMN IF EXISTS sinais_risco;

ALTER TABLE "VINCULO_MORADIA_PESSOA" ADD COLUMN IF NOT EXISTS data_inicio TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "VINCULO_MORADIA_PESSOA" ADD COLUMN IF NOT EXISTS data_fim TIMESTAMP;
ALTER TABLE "VINCULO_MORADIA_PESSOA" ADD COLUMN IF NOT EXISTS operador_nome VARCHAR(255);
ALTER TABLE "VINCULO_MORADIA_PESSOA" ADD COLUMN IF NOT EXISTS operador_cpf VARCHAR(30);
  
-- Funcao para validar deficiencia unica, "multipla" ou lista vinda dos checkboxes do front.
CREATE OR REPLACE FUNCTION georisco_deficiencia_valida(valor TEXT)
RETURNS BOOLEAN AS $$
  SELECT valor IS NULL
      OR btrim(valor) = ''
      OR btrim(valor) IN ('motora', 'visual', 'auditiva', 'intelectual', 'multipla', 'nenhuma')
      OR NOT EXISTS (
          SELECT 1
          FROM unnest(string_to_array(valor, ',')) AS item
          WHERE btrim(item) = ''
             OR btrim(item) NOT IN ('motora', 'visual', 'auditiva', 'intelectual')
      );
$$ LANGUAGE sql IMMUTABLE;

-- Recria constraints para bater com os literais usados no frontend/backend.
ALTER TABLE "PROFISSIONAL" DROP CONSTRAINT IF EXISTS chk_profissional_cargo;
ALTER TABLE "PROFISSIONAL" ADD CONSTRAINT chk_profissional_cargo
    CHECK (cargo IN ('agente_campo', 'analista', 'gestor'));

ALTER TABLE "MORADIA" DROP CONSTRAINT IF EXISTS fk_moradia_profissional;
ALTER TABLE "MORADIA" DROP CONSTRAINT IF EXISTS chk_moradia_status;
ALTER TABLE "MORADIA" ADD CONSTRAINT chk_moradia_status
    CHECK (status IN ('ativo', 'inativo'));

ALTER TABLE "ENDERECO" DROP CONSTRAINT IF EXISTS fk_endereco_moradia;
ALTER TABLE "ENDERECO" ADD CONSTRAINT fk_endereco_moradia
    FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE;
ALTER TABLE "ENDERECO" DROP CONSTRAINT IF EXISTS chk_endereco_estado;
ALTER TABLE "ENDERECO" ADD CONSTRAINT chk_endereco_estado
    CHECK (estado IS NULL OR estado ~ '^[A-Z]{2}$');
ALTER TABLE "ENDERECO" DROP CONSTRAINT IF EXISTS chk_endereco_localizacao_manual;
ALTER TABLE "ENDERECO" ADD CONSTRAINT chk_endereco_localizacao_manual
    CHECK (localizacao_manual IS DISTINCT FROM TRUE OR justificativa_localizacao_manual IS NOT NULL);

ALTER TABLE "INFORMACOES_CONSTRUCAO" DROP CONSTRAINT IF EXISTS fk_construcao_moradia;
ALTER TABLE "INFORMACOES_CONSTRUCAO" ADD CONSTRAINT fk_construcao_moradia
    FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE;
ALTER TABLE "INFORMACOES_CONSTRUCAO" DROP CONSTRAINT IF EXISTS chk_construcao_pavimentos;
ALTER TABLE "INFORMACOES_CONSTRUCAO" ADD CONSTRAINT chk_construcao_pavimentos
    CHECK (numero_pavimentos IN ('1', '2', '3', '4', '5', '6+'));
ALTER TABLE "INFORMACOES_CONSTRUCAO" DROP CONSTRAINT IF EXISTS chk_construcao_tipo;
ALTER TABLE "INFORMACOES_CONSTRUCAO" ADD CONSTRAINT chk_construcao_tipo
    CHECK (tipo_construcao IN ('alvenaria', 'madeira', 'misto', 'metalica', 'outro'));
ALTER TABLE "INFORMACOES_CONSTRUCAO" DROP CONSTRAINT IF EXISTS chk_construcao_uso;
ALTER TABLE "INFORMACOES_CONSTRUCAO" ADD CONSTRAINT chk_construcao_uso
    CHECK (uso_imovel IN ('residencial', 'comercial', 'misto', 'abandonado'));
ALTER TABLE "INFORMACOES_CONSTRUCAO" DROP CONSTRAINT IF EXISTS chk_construcao_ocupacao;
ALTER TABLE "INFORMACOES_CONSTRUCAO" ADD CONSTRAINT chk_construcao_ocupacao
    CHECK (condicao_ocupacao IN ('proprio', 'alugado', 'cedido', 'irregular', 'invasao'));
ALTER TABLE "INFORMACOES_CONSTRUCAO" DROP CONSTRAINT IF EXISTS chk_construcao_risco;
ALTER TABLE "INFORMACOES_CONSTRUCAO" ADD CONSTRAINT chk_construcao_risco
    CHECK (grau_risco IN ('R1', 'R3', 'R4'));

ALTER TABLE "AVALIACAO_RISCO" DROP CONSTRAINT IF EXISTS fk_avaliacao_moradia;
ALTER TABLE "AVALIACAO_RISCO" ADD CONSTRAINT fk_avaliacao_moradia
    FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE;

ALTER TABLE "PESSOA" DROP CONSTRAINT IF EXISTS fk_pessoa_moradia;
ALTER TABLE "PESSOA" ADD CONSTRAINT fk_pessoa_moradia
    FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE;
ALTER TABLE "PESSOA" DROP CONSTRAINT IF EXISTS chk_pessoa_sexo;
ALTER TABLE "PESSOA" ADD CONSTRAINT chk_pessoa_sexo
    CHECK (sexo IN ('masculino', 'feminino', 'nao_informado'));
ALTER TABLE "PESSOA" DROP CONSTRAINT IF EXISTS chk_pessoa_status_vida;
ALTER TABLE "PESSOA" ADD CONSTRAINT chk_pessoa_status_vida
    CHECK (status_vida IN ('ativo', 'falecido', 'evacuado', 'desaparecido'));
ALTER TABLE "PESSOA" DROP CONSTRAINT IF EXISTS chk_pessoa_parentesco;
ALTER TABLE "PESSOA" ADD CONSTRAINT chk_pessoa_parentesco
    CHECK (parentesco IS NULL OR parentesco IN ('conjuge', 'filho', 'filha', 'pai', 'mae', 'irmao', 'irma', 'avo', 'avoa', 'neto', 'neta', 'tio', 'tia', 'sobrinho', 'sobrinha', 'outro_parente', 'nao_parente'));
ALTER TABLE "PESSOA" DROP CONSTRAINT IF EXISTS chk_pessoa_situacao_operacional;
ALTER TABLE "PESSOA" ADD CONSTRAINT chk_pessoa_situacao_operacional
    CHECK (situacao_operacional IN ('presente', 'evacuado', 'desaparecido', 'hospitalizado', 'falecido', 'transferido'));

ALTER TABLE "CHEFE_FAMILIA" DROP CONSTRAINT IF EXISTS fk_chefe_moradia;
ALTER TABLE "CHEFE_FAMILIA" ADD CONSTRAINT fk_chefe_moradia
    FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE;
ALTER TABLE "CHEFE_FAMILIA" DROP CONSTRAINT IF EXISTS fk_chefe_pessoa;
ALTER TABLE "CHEFE_FAMILIA" ADD CONSTRAINT fk_chefe_pessoa
    FOREIGN KEY (id_pessoa) REFERENCES "PESSOA"(id) ON DELETE CASCADE;
ALTER TABLE "CHEFE_FAMILIA" DROP CONSTRAINT IF EXISTS chk_chefe_cor_raca;
ALTER TABLE "CHEFE_FAMILIA" ADD CONSTRAINT chk_chefe_cor_raca
    CHECK (cor_raca IS NULL OR cor_raca IN ('branca', 'preta', 'parda', 'amarela', 'indigena', 'nao_informado'));
ALTER TABLE "CHEFE_FAMILIA" DROP CONSTRAINT IF EXISTS chk_chefe_estado_civil;
ALTER TABLE "CHEFE_FAMILIA" ADD CONSTRAINT chk_chefe_estado_civil
    CHECK (estado_civil IS NULL OR estado_civil IN ('solteiro', 'casado', 'divorciado', 'viuvo', 'uniao_estavel', 'outro'));

ALTER TABLE "VULNERABILIDADE" DROP CONSTRAINT IF EXISTS fk_vulnerabilidade_pessoa;
ALTER TABLE "VULNERABILIDADE" ADD CONSTRAINT fk_vulnerabilidade_pessoa
    FOREIGN KEY (id_pessoa) REFERENCES "PESSOA"(id) ON DELETE CASCADE;
ALTER TABLE "VULNERABILIDADE" DROP CONSTRAINT IF EXISTS chk_vulnerabilidade_deficiencia;
ALTER TABLE "VULNERABILIDADE" ADD CONSTRAINT chk_vulnerabilidade_deficiencia
    CHECK (georisco_deficiencia_valida(tipo_deficiencia));
ALTER TABLE "VULNERABILIDADE" DROP CONSTRAINT IF EXISTS chk_vulnerabilidade_mobilidade;
ALTER TABLE "VULNERABILIDADE" ADD CONSTRAINT chk_vulnerabilidade_mobilidade
    CHECK (tipo_mobilidade IN ('normal', 'reduzida', 'acamado'));
ALTER TABLE "VULNERABILIDADE" DROP CONSTRAINT IF EXISTS chk_vulnerabilidade_gestante;
ALTER TABLE "VULNERABILIDADE" ADD CONSTRAINT chk_vulnerabilidade_gestante
    CHECK ((gestante = FALSE AND periodo_gestacao IS NULL) OR (gestante = TRUE AND periodo_gestacao IS NOT NULL));
ALTER TABLE "VULNERABILIDADE" DROP CONSTRAINT IF EXISTS chk_vulnerabilidade_lactante;
ALTER TABLE "VULNERABILIDADE" ADD CONSTRAINT chk_vulnerabilidade_lactante
    CHECK ((lactante = FALSE AND periodo_amamentacao IS NULL) OR (lactante = TRUE AND periodo_amamentacao IS NOT NULL));

ALTER TABLE "PESSOA_DEFICIENCIA" DROP CONSTRAINT IF EXISTS fk_pessoa_deficiencia_pessoa;
ALTER TABLE "PESSOA_DEFICIENCIA" ADD CONSTRAINT fk_pessoa_deficiencia_pessoa
    FOREIGN KEY (id_pessoa) REFERENCES "PESSOA"(id) ON DELETE CASCADE;
ALTER TABLE "PESSOA_DEFICIENCIA" DROP CONSTRAINT IF EXISTS chk_pessoa_deficiencia_tipo;
ALTER TABLE "PESSOA_DEFICIENCIA" ADD CONSTRAINT chk_pessoa_deficiencia_tipo
    CHECK (tipo_deficiencia IN ('motora', 'visual', 'auditiva', 'intelectual'));

ALTER TABLE "ANIMAL" DROP CONSTRAINT IF EXISTS fk_animal_moradia;
ALTER TABLE "ANIMAL" ADD CONSTRAINT fk_animal_moradia
    FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE;
ALTER TABLE "ANIMAL" DROP CONSTRAINT IF EXISTS chk_animal_especie;
ALTER TABLE "ANIMAL" ADD CONSTRAINT chk_animal_especie
    CHECK (especie IN ('cao', 'gato', 'ave', 'roedor', 'reptil', 'outro'));
ALTER TABLE "ANIMAL" DROP CONSTRAINT IF EXISTS chk_animal_porte;
ALTER TABLE "ANIMAL" ADD CONSTRAINT chk_animal_porte
    CHECK (porte IS NULL OR porte IN ('pequeno', 'medio', 'grande', 'nao_aplicavel'));
ALTER TABLE "ANIMAL" DROP CONSTRAINT IF EXISTS chk_animal_quantidade;
ALTER TABLE "ANIMAL" ADD CONSTRAINT chk_animal_quantidade
    CHECK (quantidade > 0);

ALTER TABLE "FOTO" DROP CONSTRAINT IF EXISTS fk_foto_endereco;
ALTER TABLE "FOTO" ADD CONSTRAINT fk_foto_endereco
    FOREIGN KEY (id_endereco) REFERENCES "ENDERECO"(id) ON DELETE CASCADE;
ALTER TABLE "FOTO" DROP CONSTRAINT IF EXISTS chk_foto_tipo;
ALTER TABLE "FOTO" ADD CONSTRAINT chk_foto_tipo
    CHECK (tipo IN ('fachada', 'entorno', 'interior', 'sinal_risco', 'outro'));

ALTER TABLE "VINCULO_MORADIA_PESSOA" DROP CONSTRAINT IF EXISTS fk_vinculo_moradia;
ALTER TABLE "VINCULO_MORADIA_PESSOA" ADD CONSTRAINT fk_vinculo_moradia
    FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE;
ALTER TABLE "VINCULO_MORADIA_PESSOA" DROP CONSTRAINT IF EXISTS fk_vinculo_profissional;
ALTER TABLE "VINCULO_MORADIA_PESSOA" DROP CONSTRAINT IF EXISTS fk_vinculo_pessoa;
ALTER TABLE "VINCULO_MORADIA_PESSOA" ADD CONSTRAINT fk_vinculo_pessoa
    FOREIGN KEY (id_pessoa) REFERENCES "PESSOA"(id) ON DELETE SET NULL;
ALTER TABLE "VINCULO_MORADIA_PESSOA" DROP CONSTRAINT IF EXISTS chk_vinculo_status;
ALTER TABLE "VINCULO_MORADIA_PESSOA" ADD CONSTRAINT chk_vinculo_status
    CHECK (status_vinculo IN ('ativo', 'inativo', 'transferido', 'historico'));

-- Indices e unicidade usadas por login, sync offline e consultas.
CREATE UNIQUE INDEX IF NOT EXISTS uq_profissional_cpf ON "PROFISSIONAL"(cpf);
CREATE UNIQUE INDEX IF NOT EXISTS uq_moradia_offline_id ON "MORADIA"(offline_id) WHERE offline_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS uq_chefe_moradia ON "CHEFE_FAMILIA"(id_moradia);
CREATE UNIQUE INDEX IF NOT EXISTS uq_chefe_pessoa ON "CHEFE_FAMILIA"(id_pessoa);
DROP INDEX IF EXISTS uq_chefe_cpf;
CREATE UNIQUE INDEX IF NOT EXISTS uq_pessoa_cpf ON "PESSOA"(cpf) WHERE cpf IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS uq_vulnerabilidade_pessoa ON "VULNERABILIDADE"(id_pessoa);
CREATE UNIQUE INDEX IF NOT EXISTS uq_pessoa_deficiencia_tipo ON "PESSOA_DEFICIENCIA"(id_pessoa, tipo_deficiencia);

CREATE INDEX IF NOT EXISTS idx_profissional_cargo ON "PROFISSIONAL"(cargo);
CREATE INDEX IF NOT EXISTS idx_moradia_profissional ON "MORADIA"(id_profissional);
CREATE INDEX IF NOT EXISTS idx_moradia_operador_cadastro_cpf ON "MORADIA"(operador_cadastro_cpf);
CREATE INDEX IF NOT EXISTS idx_moradia_operador_atualizacao_cpf ON "MORADIA"(operador_atualizacao_cpf);
CREATE INDEX IF NOT EXISTS idx_moradia_status ON "MORADIA"(status);
CREATE INDEX IF NOT EXISTS idx_moradia_data_criacao ON "MORADIA"(data_criacao);
CREATE INDEX IF NOT EXISTS idx_endereco_moradia ON "ENDERECO"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_endereco_bairro ON "ENDERECO"(bairro);
CREATE INDEX IF NOT EXISTS idx_construcao_moradia ON "INFORMACOES_CONSTRUCAO"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_construcao_risco ON "INFORMACOES_CONSTRUCAO"(grau_risco);
CREATE INDEX IF NOT EXISTS idx_avaliacao_moradia ON "AVALIACAO_RISCO"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_avaliacao_area ON "AVALIACAO_RISCO"(area_risco);
CREATE INDEX IF NOT EXISTS idx_pessoa_moradia ON "PESSOA"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_pessoa_cpf ON "PESSOA"(cpf);
CREATE INDEX IF NOT EXISTS idx_pessoa_nascimento ON "PESSOA"(data_nascimento);
CREATE INDEX IF NOT EXISTS idx_pessoa_parentesco ON "PESSOA"(parentesco);
CREATE INDEX IF NOT EXISTS idx_chefe_moradia ON "CHEFE_FAMILIA"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_chefe_pessoa ON "CHEFE_FAMILIA"(id_pessoa);
CREATE INDEX IF NOT EXISTS idx_vulnerabilidade_pessoa ON "VULNERABILIDADE"(id_pessoa);
CREATE INDEX IF NOT EXISTS idx_pessoa_deficiencia_pessoa ON "PESSOA_DEFICIENCIA"(id_pessoa);
CREATE INDEX IF NOT EXISTS idx_animal_moradia ON "ANIMAL"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_foto_endereco ON "FOTO"(id_endereco);
CREATE INDEX IF NOT EXISTS idx_vinculo_moradia ON "VINCULO_MORADIA_PESSOA"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_vinculo_pessoa ON "VINCULO_MORADIA_PESSOA"(id_pessoa);
CREATE INDEX IF NOT EXISTS idx_vinculo_profissional ON "VINCULO_MORADIA_PESSOA"(id_profissional);
CREATE INDEX IF NOT EXISTS idx_vinculo_operador_cpf ON "VINCULO_MORADIA_PESSOA"(operador_cpf);
CREATE INDEX IF NOT EXISTS idx_vinculo_status ON "VINCULO_MORADIA_PESSOA"(status_vinculo);
CREATE INDEX IF NOT EXISTS idx_vinculo_data ON "VINCULO_MORADIA_PESSOA"(data_alteracao);

-- Move dados pessoais que antes ficavam apenas no chefe para a tabela PESSOA.
UPDATE "PESSOA" pessoa
SET
    nome_social = COALESCE(pessoa.nome_social, chefe.nome_social),
    apelido = COALESCE(pessoa.apelido, chefe.apelido),
    cpf = COALESCE(pessoa.cpf, chefe.cpf)
FROM "CHEFE_FAMILIA" chefe
WHERE chefe.id_pessoa = pessoa.id;

-- Migra selecoes antigas salvas como "motora,visual" para a tabela normalizada.
INSERT INTO "PESSOA_DEFICIENCIA" (id_pessoa, tipo_deficiencia)
SELECT vulnerabilidade.id_pessoa, btrim(deficiencia.valor)
FROM "VULNERABILIDADE" vulnerabilidade
CROSS JOIN LATERAL unnest(string_to_array(COALESCE(vulnerabilidade.tipo_deficiencia, ''), ',')) AS deficiencia(valor)
WHERE btrim(deficiencia.valor) IN ('motora', 'visual', 'auditiva', 'intelectual')
ON CONFLICT (id_pessoa, tipo_deficiencia) DO NOTHING;

CREATE OR REPLACE FUNCTION atualizar_metadados_moradia()
RETURNS TRIGGER AS $$
BEGIN
    IF ROW(
        NEW.id_profissional,
        NEW.operador_cadastro_nome,
        NEW.operador_cadastro_cpf,
        NEW.operador_atualizacao_nome,
        NEW.operador_atualizacao_cpf,
        NEW.destino_evacuacao,
        NEW.meio_recebimento_alerta,
        NEW.possui_veiculo,
        NEW.status,
        NEW.offline_id,
        NEW.sincronizado_em,
        NEW.data_ultima_confirmacao,
        NEW.ultima_mutacao_cliente
    ) IS DISTINCT FROM ROW(
        OLD.id_profissional,
        OLD.operador_cadastro_nome,
        OLD.operador_cadastro_cpf,
        OLD.operador_atualizacao_nome,
        OLD.operador_atualizacao_cpf,
        OLD.destino_evacuacao,
        OLD.meio_recebimento_alerta,
        OLD.possui_veiculo,
        OLD.status,
        OLD.offline_id,
        OLD.sincronizado_em,
        OLD.data_ultima_confirmacao,
        OLD.ultima_mutacao_cliente
    ) THEN
        NEW.data_atualizacao = CURRENT_TIMESTAMP;
        NEW.versao = COALESCE(OLD.versao, 1) + 1;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_trigger
        WHERE tgname = 'trg_moradia_atualizar_metadados'
          AND tgrelid = '"MORADIA"'::regclass
    ) THEN
        CREATE TRIGGER trg_moradia_atualizar_metadados
            BEFORE UPDATE ON "MORADIA"
            FOR EACH ROW
            EXECUTE FUNCTION atualizar_metadados_moradia();
    END IF;
END;
$$;

-- Garantia para bancos ja existentes: campos de GPS usados pelo frontend/backend.
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS localizacao_manual BOOLEAN DEFAULT FALSE;
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS justificativa_localizacao_manual TEXT;
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS gps_accuracy NUMERIC(12, 4);
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS gps_origem VARCHAR(30);
ALTER TABLE "ENDERECO" ADD COLUMN IF NOT EXISTS gps_capturado_em TIMESTAMP;

-- Supabase/PostgREST pode manter schema antigo em cache apos ALTER TABLE.
NOTIFY pgrst, 'reload schema';
