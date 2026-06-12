CREATE TABLE IF NOT EXISTS "USUARIOS" (
    id SERIAL PRIMARY KEY,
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
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_profissional_cargo
        CHECK (cargo IN ('agente_campo', 'analista', 'gestor'))
);

CREATE TABLE IF NOT EXISTS "MORADIA" (
    id BIGSERIAL PRIMARY KEY,
    id_profissional BIGINT NOT NULL,
    destino_evacuacao TEXT,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    meio_recebimento_alerta VARCHAR(100),
    status VARCHAR(20) DEFAULT 'ativo',
    offline_id VARCHAR(100) UNIQUE,
    sincronizado_em TIMESTAMP,
    data_ultima_confirmacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    versao INTEGER NOT NULL DEFAULT 1,
    ultima_mutacao_cliente VARCHAR(100),
    CONSTRAINT fk_moradia_profissional
        FOREIGN KEY (id_profissional) REFERENCES "PROFISSIONAL"(id),
    CONSTRAINT chk_moradia_status
        CHECK (status IN ('ativo', 'inativo'))
);

ALTER TABLE "MORADIA"
    ADD COLUMN IF NOT EXISTS data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE "MORADIA"
    ADD COLUMN IF NOT EXISTS versao INTEGER NOT NULL DEFAULT 1;

ALTER TABLE "MORADIA"
    ADD COLUMN IF NOT EXISTS ultima_mutacao_cliente VARCHAR(100);

ALTER TABLE "MORADIA"
    ADD COLUMN IF NOT EXISTS possui_veiculo BOOLEAN;

ALTER TABLE "MORADIA"
    ALTER COLUMN data_atualizacao SET DEFAULT CURRENT_TIMESTAMP;

CREATE OR REPLACE FUNCTION atualizar_metadados_moradia()
RETURNS TRIGGER AS $$
BEGIN
    IF ROW(
        NEW.id_profissional,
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

CREATE TABLE IF NOT EXISTS "ENDERECO" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT UNIQUE NOT NULL,
    rua VARCHAR(255) NOT NULL,
    numero VARCHAR(20) NOT NULL,
    bairro VARCHAR(150) NOT NULL,
    complemento TEXT,
    cidade VARCHAR(150) DEFAULT 'Santo Andre',
    cep VARCHAR(9),
    pais VARCHAR(80) DEFAULT 'Brasil',
    referencia TEXT,
    coordenadas POINT,
    estado VARCHAR(2) DEFAULT 'SP',
    CONSTRAINT fk_endereco_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "INFORMACOES_CONSTRUCAO" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT UNIQUE NOT NULL,
    numero_pavimentos VARCHAR(10) NOT NULL,
    tipo_construcao VARCHAR(100) NOT NULL,
    uso_imovel VARCHAR(100) NOT NULL,
    condicao_ocupacao VARCHAR(100) NOT NULL,
    tempo_residencia VARCHAR(50),
    grau_risco VARCHAR(2) NOT NULL,
    CONSTRAINT fk_construcao_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE,
    CONSTRAINT chk_construcao_pavimentos
        CHECK (numero_pavimentos IN ('1', '2', '3', '4', '5', '6+')),
    CONSTRAINT chk_construcao_tipo
        CHECK (tipo_construcao IN ('alvenaria', 'madeira', 'misto', 'metalica', 'outro')),
    CONSTRAINT chk_construcao_uso
        CHECK (uso_imovel IN ('residencial', 'comercial', 'misto', 'abandonado')),
    CONSTRAINT chk_construcao_ocupacao
        CHECK (condicao_ocupacao IN ('proprio', 'alugado', 'cedido', 'irregular', 'invasao')),
    CONSTRAINT chk_construcao_risco
        CHECK (grau_risco IN ('R1', 'R2', 'R3', 'R4'))
);

CREATE TABLE IF NOT EXISTS "AVALIACAO_RISCO" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT UNIQUE NOT NULL,
    observacoes TEXT,
    historico_ocorrencias TEXT,
    area_risco VARCHAR(150) NOT NULL,
    CONSTRAINT fk_avaliacao_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "PESSOA" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT NOT NULL,
    nome_completo VARCHAR(255) NOT NULL,
    data_nascimento DATE NOT NULL,
    sexo VARCHAR(20) NOT NULL,
    renda NUMERIC(10, 2),
    escolaridade VARCHAR(100),
    status_vida VARCHAR(20) DEFAULT 'ativo',
    parentesco VARCHAR(100),
    situacao_operacional VARCHAR(50) DEFAULT 'presente',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pessoa_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id),
    CONSTRAINT chk_pessoa_sexo
        CHECK (sexo IN ('masculino', 'feminino', 'nao_informado')),
    CONSTRAINT chk_pessoa_status_vida
        CHECK (status_vida IN ('ativo', 'falecido', 'evacuado', 'desaparecido')),
    CONSTRAINT chk_pessoa_parentesco
        CHECK (parentesco IS NULL OR parentesco IN ('conjuge', 'filho', 'filha', 'pai', 'mae', 'irmao', 'irma', 'avo', 'avoa', 'neto', 'neta', 'tio', 'tia', 'sobrinho', 'sobrinha', 'outro_parente', 'nao_parente')),
    CONSTRAINT chk_pessoa_situacao_operacional
        CHECK (situacao_operacional IN ('presente', 'evacuado', 'desaparecido', 'hospitalizado', 'falecido', 'transferido'))
);

CREATE TABLE IF NOT EXISTS "CHEFE_FAMILIA" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT UNIQUE NOT NULL,
    id_pessoa BIGINT UNIQUE NOT NULL,
    nome_social VARCHAR(255),
    apelido VARCHAR(100),
    cpf VARCHAR(14) UNIQUE,
    rg VARCHAR(20),
    telefone VARCHAR(20),
    email VARCHAR(255),
    nis VARCHAR(11),
    cor_raca VARCHAR(50),
    estado_civil VARCHAR(30),
    nome_pai VARCHAR(255),
    nome_mae VARCHAR(255),
    profissao VARCHAR(150),
    tempo_residencia VARCHAR(50),
    telefone_emergencia VARCHAR(20),
    CONSTRAINT fk_chefe_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id),
    CONSTRAINT fk_chefe_pessoa
        FOREIGN KEY (id_pessoa) REFERENCES "PESSOA"(id),
    CONSTRAINT chk_chefe_cor_raca
        CHECK (cor_raca IS NULL OR cor_raca IN ('branca', 'preta', 'parda', 'amarela', 'indigena', 'nao_informado')),
    CONSTRAINT chk_chefe_estado_civil
        CHECK (estado_civil IS NULL OR estado_civil IN ('solteiro', 'casado', 'divorciado', 'viuvo', 'uniao_estavel', 'outro'))
);

ALTER TABLE "CHEFE_FAMILIA"
    ADD COLUMN IF NOT EXISTS apelido VARCHAR(100);

CREATE TABLE IF NOT EXISTS "VULNERABILIDADE" (
    id BIGSERIAL PRIMARY KEY,
    id_pessoa BIGINT UNIQUE NOT NULL,
    tipo_deficiencia VARCHAR(50) DEFAULT 'nenhuma',
    observacao TEXT,
    tipo_mobilidade VARCHAR(50) DEFAULT 'normal',
    necessita_medicacao BOOLEAN DEFAULT FALSE,
    medicacao TEXT,
    gestante BOOLEAN DEFAULT FALSE,
    lactante BOOLEAN DEFAULT FALSE,
    periodo_gestacao VARCHAR(50),
    periodo_amamentacao VARCHAR(50),
    CONSTRAINT fk_vulnerabilidade_pessoa
        FOREIGN KEY (id_pessoa) REFERENCES "PESSOA"(id) ON DELETE CASCADE,
    CONSTRAINT chk_vulnerabilidade_deficiencia
        CHECK (tipo_deficiencia IN ('motora', 'visual', 'auditiva', 'intelectual', 'multipla', 'nenhuma')),
    CONSTRAINT chk_vulnerabilidade_mobilidade
        CHECK (tipo_mobilidade IN ('normal', 'reduzida', 'acamado')),
    CONSTRAINT chk_vulnerabilidade_gestante
        CHECK ((gestante = FALSE AND periodo_gestacao IS NULL) OR (gestante = TRUE AND periodo_gestacao IS NOT NULL)),
    CONSTRAINT chk_vulnerabilidade_lactante
        CHECK ((lactante = FALSE AND periodo_amamentacao IS NULL) OR (lactante = TRUE AND periodo_amamentacao IS NOT NULL))
);

CREATE TABLE IF NOT EXISTS "ANIMAL" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT NOT NULL,
    porte VARCHAR(20),
    especie VARCHAR(100) NOT NULL,
    quantidade INTEGER DEFAULT 1,
    observacoes TEXT,
    fotos JSONB,
    CONSTRAINT fk_animal_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE,
    CONSTRAINT chk_animal_especie
        CHECK (especie IN ('cao', 'gato', 'ave', 'roedor', 'reptil', 'outro')),
    CONSTRAINT chk_animal_porte
        CHECK (porte IS NULL OR porte IN ('pequeno', 'medio', 'grande', 'nao_aplicavel')),
    CONSTRAINT chk_animal_quantidade
        CHECK (quantidade > 0)
);

ALTER TABLE "ANIMAL"
    ADD COLUMN IF NOT EXISTS fotos JSONB;

ALTER TABLE "ENDERECO"
    ADD COLUMN IF NOT EXISTS pais VARCHAR(80) DEFAULT 'Brasil';

CREATE TABLE IF NOT EXISTS "FOTO" (
    id BIGSERIAL PRIMARY KEY,
    id_endereco BIGINT NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    url TEXT NOT NULL,
    CONSTRAINT fk_foto_endereco
        FOREIGN KEY (id_endereco) REFERENCES "ENDERECO"(id) ON DELETE CASCADE,
    CONSTRAINT chk_foto_tipo
        CHECK (tipo IN ('fachada', 'entorno', 'interior', 'sinal_risco', 'outro'))
);

CREATE TABLE IF NOT EXISTS "VINCULO_MORADIA_PESSOA" (
    id BIGSERIAL PRIMARY KEY,
    id_moradia BIGINT NOT NULL,
    id_profissional BIGINT,
    id_pessoa BIGINT,
    entidade_alterada VARCHAR(100),
    campo_alterado VARCHAR(100),
    valor_anterior TEXT,
    valor_novo TEXT,
    motivo_alteracao TEXT,
    data_alteracao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status_vinculo VARCHAR(50) DEFAULT 'ativo',
    data_fim TIMESTAMP,
    data_inicio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_vinculo_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE,
    CONSTRAINT fk_vinculo_profissional
        FOREIGN KEY (id_profissional) REFERENCES "PROFISSIONAL"(id),
    CONSTRAINT fk_vinculo_pessoa
        FOREIGN KEY (id_pessoa) REFERENCES "PESSOA"(id) ON DELETE SET NULL,
    CONSTRAINT chk_vinculo_status
        CHECK (status_vinculo IN ('ativo', 'inativo', 'transferido', 'historico'))
);

CREATE INDEX IF NOT EXISTS idx_profissional_cpf ON "PROFISSIONAL"(cpf);
CREATE INDEX IF NOT EXISTS idx_profissional_cargo ON "PROFISSIONAL"(cargo);
CREATE INDEX IF NOT EXISTS idx_moradia_profissional ON "MORADIA"(id_profissional);
CREATE INDEX IF NOT EXISTS idx_moradia_status ON "MORADIA"(status);
CREATE INDEX IF NOT EXISTS idx_endereco_moradia ON "ENDERECO"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_endereco_bairro ON "ENDERECO"(bairro);
CREATE INDEX IF NOT EXISTS idx_construcao_moradia ON "INFORMACOES_CONSTRUCAO"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_construcao_risco ON "INFORMACOES_CONSTRUCAO"(grau_risco);
CREATE INDEX IF NOT EXISTS idx_avaliacao_moradia ON "AVALIACAO_RISCO"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_avaliacao_area ON "AVALIACAO_RISCO"(area_risco);
CREATE INDEX IF NOT EXISTS idx_pessoa_moradia ON "PESSOA"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_pessoa_nascimento ON "PESSOA"(data_nascimento);
CREATE INDEX IF NOT EXISTS idx_pessoa_parentesco ON "PESSOA"(parentesco);
CREATE INDEX IF NOT EXISTS idx_chefe_moradia ON "CHEFE_FAMILIA"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_chefe_pessoa ON "CHEFE_FAMILIA"(id_pessoa);
CREATE INDEX IF NOT EXISTS idx_vulnerabilidade_pessoa ON "VULNERABILIDADE"(id_pessoa);
CREATE INDEX IF NOT EXISTS idx_animal_moradia ON "ANIMAL"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_foto_endereco ON "FOTO"(id_endereco);
CREATE INDEX IF NOT EXISTS idx_vinculo_moradia ON "VINCULO_MORADIA_PESSOA"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_vinculo_pessoa ON "VINCULO_MORADIA_PESSOA"(id_pessoa);
CREATE INDEX IF NOT EXISTS idx_vinculo_profissional ON "VINCULO_MORADIA_PESSOA"(id_profissional);
CREATE INDEX IF NOT EXISTS idx_vinculo_status ON "VINCULO_MORADIA_PESSOA"(status_vinculo);
CREATE INDEX IF NOT EXISTS idx_vinculo_data ON "VINCULO_MORADIA_PESSOA"(data_alteracao);
