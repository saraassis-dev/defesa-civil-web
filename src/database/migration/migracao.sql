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
    id SERIAL PRIMARY KEY,
    cpf VARCHAR(14) UNIQUE NOT NULL,
    nome_completo VARCHAR(255) NOT NULL,
    cargo VARCHAR(100) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_profissional_cargo
        CHECK (cargo IN ('agente_campo', 'analista', 'gestor'))
);

CREATE TABLE IF NOT EXISTS "MORADIA" (
    id SERIAL PRIMARY KEY,
    id_profissional INTEGER NOT NULL,
    destino_evacuacao TEXT,
    meio_recebimento_alerta VARCHAR(100),
    status VARCHAR(20) DEFAULT 'ativo',
    offline_id VARCHAR(100) UNIQUE,
    sincronizado_em TIMESTAMP,
    data_ultima_confirmacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_moradia_profissional
        FOREIGN KEY (id_profissional) REFERENCES "PROFISSIONAL"(id),
    CONSTRAINT chk_moradia_status
        CHECK (status IN ('ativo', 'inativo'))
);

CREATE TABLE IF NOT EXISTS "ENDERECO" (
    id SERIAL PRIMARY KEY,
    id_moradia INTEGER UNIQUE NOT NULL,
    rua VARCHAR(255) NOT NULL,
    numero VARCHAR(20) NOT NULL,
    bairro VARCHAR(150) NOT NULL,
    complemento TEXT,
    cidade VARCHAR(150) DEFAULT 'Santo Andre',
    cep VARCHAR(9),
    referencia TEXT,
    coordenadas POINT,
    estado VARCHAR(2) DEFAULT 'SP',
    CONSTRAINT fk_endereco_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "INFORMACOES_CONSTRUCAO" (
    id SERIAL PRIMARY KEY,
    id_moradia INTEGER UNIQUE NOT NULL,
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
    id SERIAL PRIMARY KEY,
    id_moradia INTEGER UNIQUE NOT NULL,
    area_risco VARCHAR(150) NOT NULL,
    observacoes TEXT,
    historico_ocorrencias TEXT,
    CONSTRAINT fk_avaliacao_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "PESSOA" (
    id SERIAL PRIMARY KEY,
    id_moradia INTEGER NOT NULL,
    nome_completo VARCHAR(255) NOT NULL,
    data_nascimento DATE NOT NULL,
    sexo VARCHAR(20) NOT NULL,
    renda NUMERIC(10, 2),
    escolaridade VARCHAR(100),
    status_vida VARCHAR(20) DEFAULT 'ativo',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pessoa_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id),
    CONSTRAINT chk_pessoa_sexo
        CHECK (sexo IN ('masculino', 'feminino', 'nao_informado')),
    CONSTRAINT chk_pessoa_status_vida
        CHECK (status_vida IN ('ativo', 'falecido', 'evacuado', 'desaparecido'))
);

CREATE TABLE IF NOT EXISTS "CHEFE_DE_FAMILIA" (
    id SERIAL PRIMARY KEY,
    id_moradia INTEGER UNIQUE NOT NULL,
    id_pessoa INTEGER UNIQUE NOT NULL,
    nome_social VARCHAR(255),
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

CREATE TABLE IF NOT EXISTS "MEMBRO" (
    id SERIAL PRIMARY KEY,
    id_chefe INTEGER NOT NULL,
    id_pessoa INTEGER NOT NULL,
    parentesco VARCHAR(100) NOT NULL,
    situacao_operacional VARCHAR(50) DEFAULT 'presente',
    CONSTRAINT fk_membro_chefe
        FOREIGN KEY (id_chefe) REFERENCES "CHEFE_DE_FAMILIA"(id) ON DELETE CASCADE,
    CONSTRAINT fk_membro_pessoa
        FOREIGN KEY (id_pessoa) REFERENCES "PESSOA"(id) ON DELETE CASCADE,
    CONSTRAINT uq_membro_chefe_pessoa
        UNIQUE (id_chefe, id_pessoa),
    CONSTRAINT chk_membro_parentesco
        CHECK (parentesco IN ('conjuge', 'filho', 'filha', 'pai', 'mae', 'irmao', 'irma', 'avo', 'avoa', 'neto', 'neta', 'tio', 'tia', 'sobrinho', 'sobrinha', 'outro_parente', 'nao_parente')),
    CONSTRAINT chk_membro_situacao
        CHECK (situacao_operacional IN ('presente', 'evacuado', 'desaparecido', 'hospitalizado', 'falecido'))
);

CREATE TABLE IF NOT EXISTS "VULNERABILIDADE" (
    id SERIAL PRIMARY KEY,
    id_pessoa INTEGER UNIQUE NOT NULL,
    tipo_deficiencia VARCHAR(50) DEFAULT 'nenhuma',
    observacao TEXT,
    tipo_mobilidade VARCHAR(50) DEFAULT 'normal',
    necessita_medicacao BOOLEAN DEFAULT FALSE,
    medicacao TEXT,
    gestante BOOLEAN DEFAULT FALSE,
    periodo_gestacional VARCHAR(50),
    lactante BOOLEAN DEFAULT FALSE,
    periodo_amamentacao VARCHAR(50),
    CONSTRAINT fk_vulnerabilidade_pessoa
        FOREIGN KEY (id_pessoa) REFERENCES "PESSOA"(id) ON DELETE CASCADE,
    CONSTRAINT chk_vulnerabilidade_deficiencia
        CHECK (tipo_deficiencia IN ('motora', 'visual', 'auditiva', 'intelectual', 'multipla', 'nenhuma')),
    CONSTRAINT chk_vulnerabilidade_mobilidade
        CHECK (tipo_mobilidade IN ('normal', 'reduzida', 'acamado')),
    CONSTRAINT chk_vulnerabilidade_gestante
        CHECK ((gestante = FALSE AND periodo_gestacional IS NULL) OR (gestante = TRUE AND periodo_gestacional IS NOT NULL)),
    CONSTRAINT chk_vulnerabilidade_lactante
        CHECK ((lactante = FALSE AND periodo_amamentacao IS NULL) OR (lactante = TRUE AND periodo_amamentacao IS NOT NULL))
);

CREATE TABLE IF NOT EXISTS "ANIMAL" (
    id SERIAL PRIMARY KEY,
    id_moradia INTEGER NOT NULL,
    especie VARCHAR(100) NOT NULL,
    porte VARCHAR(20),
    quantidade INTEGER DEFAULT 1,
    observacoes TEXT,
    CONSTRAINT fk_animal_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id) ON DELETE CASCADE,
    CONSTRAINT chk_animal_especie
        CHECK (especie IN ('cao', 'gato', 'ave', 'roedor', 'reptil', 'outro')),
    CONSTRAINT chk_animal_porte
        CHECK (porte IS NULL OR porte IN ('pequeno', 'medio', 'grande', 'nao_aplicavel')),
    CONSTRAINT chk_animal_quantidade
        CHECK (quantidade > 0)
);

CREATE TABLE IF NOT EXISTS "FOTO" (
    id SERIAL PRIMARY KEY,
    id_endereco INTEGER NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    url TEXT NOT NULL,
    CONSTRAINT fk_foto_endereco
        FOREIGN KEY (id_endereco) REFERENCES "ENDERECO"(id) ON DELETE CASCADE,
    CONSTRAINT chk_foto_tipo
        CHECK (tipo IN ('fachada', 'entorno', 'interior', 'sinal_risco', 'outro'))
);

CREATE TABLE IF NOT EXISTS "HISTORICO_ALTERACAO" (
    id SERIAL PRIMARY KEY,
    id_moradia INTEGER NOT NULL,
    id_profissional INTEGER NOT NULL,
    entidade_alterada VARCHAR(100) NOT NULL,
    campo_alterado VARCHAR(100) NOT NULL,
    valor_anterior TEXT,
    valor_novo TEXT,
    motivo_alteracao TEXT,
    data_alteracao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_historico_moradia
        FOREIGN KEY (id_moradia) REFERENCES "MORADIA"(id),
    CONSTRAINT fk_historico_profissional
        FOREIGN KEY (id_profissional) REFERENCES "PROFISSIONAL"(id)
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
CREATE INDEX IF NOT EXISTS idx_chefe_moradia ON "CHEFE_DE_FAMILIA"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_membro_chefe ON "MEMBRO"(id_chefe);
CREATE INDEX IF NOT EXISTS idx_membro_pessoa ON "MEMBRO"(id_pessoa);
CREATE INDEX IF NOT EXISTS idx_vulnerabilidade_pessoa ON "VULNERABILIDADE"(id_pessoa);
CREATE INDEX IF NOT EXISTS idx_animal_moradia ON "ANIMAL"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_foto_endereco ON "FOTO"(id_endereco);
CREATE INDEX IF NOT EXISTS idx_historico_moradia ON "HISTORICO_ALTERACAO"(id_moradia);
CREATE INDEX IF NOT EXISTS idx_historico_data ON "HISTORICO_ALTERACAO"(data_alteracao);
