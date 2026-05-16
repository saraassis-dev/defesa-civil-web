
-- GEORISCO SANTO ANDRÉ - MODELO FÍSICO DE DADOS
-- Banco: PostgreSQL (Supabase)

-- 01 - TABELA: profissional
-- Armazena os agentes de campo e gestores da Defesa Civil.
CREATE TABLE IF NOT EXISTS profissional (
    id          BIGSERIAL       PRIMARY KEY,
    cpf         VARCHAR(14)     NOT NULL UNIQUE
                                CHECK (cpf ~ '^\d{3}\.\d{3}\.\d{3}-\d{2}$'),
    nome_completo VARCHAR(255)  NOT NULL CHECK (LENGTH(TRIM(nome_completo)) >= 2),
    cargo       VARCHAR(100)    NOT NULL
                                CHECK (cargo IN ('agente_campo', 'analista', 'gestor'))
);

CREATE INDEX IF NOT EXISTS idx_profissional_cpf   ON profissional (cpf);
CREATE INDEX IF NOT EXISTS idx_profissional_cargo ON profissional (cargo);

COMMENT ON TABLE  profissional              IS 'Agentes de campo, analistas e gestores da Defesa Civil.';
COMMENT ON COLUMN profissional.cargo        IS 'Perfil de acesso: agente_campo | analista | gestor (RN10).';
COMMENT ON COLUMN profissional.cpf          IS 'CPF no formato XXX.XXX.XXX-XX, único por profissional.';

-- 02 - TABELA: moradia
-- Unidade central do cadastro. Cada moradia pertence a um profissional
-- responsável pelo cadastro (ID_PROFISSIONAL)
CREATE TABLE IF NOT EXISTS moradia (
    id                      BIGSERIAL       PRIMARY KEY,
    id_profissional         BIGINT          NOT NULL
                                            REFERENCES profissional (id)
                                            ON DELETE RESTRICT,
    destino_evacuacao       TEXT,
    data_criacao            TIMESTAMP       NOT NULL DEFAULT NOW(),
    meio_recebimento_alerta VARCHAR(100),
    status                  VARCHAR(20)     NOT NULL DEFAULT 'ativo'
                                            CHECK (status IN ('ativo', 'inativo'))
    -- RN08: cadastros nunca são excluídos, apenas inativados via status = 'inativo'
);

CREATE INDEX IF NOT EXISTS idx_moradia_profissional ON moradia (id_profissional);
CREATE INDEX IF NOT EXISTS idx_moradia_status        ON moradia (status);
CREATE INDEX IF NOT EXISTS idx_moradia_data_criacao  ON moradia (data_criacao);

COMMENT ON TABLE  moradia                          IS 'Unidade habitacional cadastrada em área de risco.';
COMMENT ON COLUMN moradia.status                   IS 'ativo | inativo. Nunca deletar — apenas inativar (RN08).';
COMMENT ON COLUMN moradia.destino_evacuacao        IS 'Abrigo ou local de destino planejado para evacuação.';
COMMENT ON COLUMN moradia.meio_recebimento_alerta  IS 'Canal pelo qual a família recebe alertas (WhatsApp, sirene, etc.).';

-- 03 - TABELA: endereco
-- Endereço físico e coordenadas geográficas da moradia.
-- Separado de moradia para isolar dados espaciais (RF001, RF006, RN14, RN15)
CREATE TABLE IF NOT EXISTS endereco (
    id          BIGSERIAL       PRIMARY KEY,
    id_moradia  BIGINT          NOT NULL UNIQUE
                                REFERENCES moradia (id)
                                ON DELETE CASCADE,
    rua         VARCHAR(255)    NOT NULL CHECK (LENGTH(TRIM(rua)) >= 2),
    numero      VARCHAR(20)     NOT NULL,
    bairro      VARCHAR(150)    NOT NULL CHECK (LENGTH(TRIM(bairro)) >= 2),
    complemento TEXT,
    cidade      VARCHAR(150)    NOT NULL DEFAULT 'Santo André',
    cep         VARCHAR(9)
                CHECK (cep IS NULL OR cep ~ '^\d{5}-\d{3}$'),
    referencia  TEXT,
    coordenadas POINT,          -- GPS: POINT(longitude, latitude) — RN02, RN14
    estado      VARCHAR(2)      NOT NULL DEFAULT 'SP'
                                CHECK (estado ~ '^[A-Z]{2}$')
);

CREATE INDEX IF NOT EXISTS idx_endereco_moradia ON endereco (id_moradia);
CREATE INDEX IF NOT EXISTS idx_endereco_bairro  ON endereco (bairro);
-- Índice espacial para consultas georreferenciadas (RF006, RN15)
CREATE INDEX IF NOT EXISTS idx_endereco_coords  ON endereco USING GIST (coordenadas);

COMMENT ON TABLE  endereco             IS 'Localização física e coordenadas GPS da moradia.';
COMMENT ON COLUMN endereco.coordenadas IS 'Ponto GPS (long, lat). NULL permitido quando GPS indisponível (RN14).';
COMMENT ON COLUMN endereco.bairro      IS 'Bairro usado em filtros operacionais (RF011, RF005).';

-- 04 - TABELA: informacoes_construcao
-- Características construtivas e grau de risco do imóvel.
-- O grau_risco (R1–R4) compõe o cálculo de prioridade (RN07)
CREATE TABLE IF NOT EXISTS informacoes_construcao (
    id                  BIGSERIAL   PRIMARY KEY,
    id_moradia          BIGINT      NOT NULL UNIQUE
                                    REFERENCES moradia (id)
                                    ON DELETE CASCADE,
    numero_pavimentos   VARCHAR(10) NOT NULL
                                    CHECK (numero_pavimentos IN ('1','2','3','4','5','6+')),
    tipo_construcao     VARCHAR(100) NOT NULL
                                    CHECK (tipo_construcao IN (
                                        'alvenaria','madeira','misto',
                                        'metalica','outro')),
    uso_imovel          VARCHAR(100) NOT NULL
                                    CHECK (uso_imovel IN (
                                        'residencial','comercial',
                                        'misto','abandonado')),
    condicao_ocupacao   VARCHAR(100) NOT NULL
                                    CHECK (condicao_ocupacao IN (
                                        'proprio','alugado','cedido',
                                        'irregular','invasao')),
    tempo_residencia    VARCHAR(50),
    grau_risco          VARCHAR(2)  NOT NULL
                                    CHECK (grau_risco IN ('R1','R2','R3','R4'))
    -- RN07: grau_risco é obrigatório e compõe o cálculo de prioridade de evacuação
);

CREATE INDEX IF NOT EXISTS idx_construcao_moradia    ON informacoes_construcao (id_moradia);
CREATE INDEX IF NOT EXISTS idx_construcao_grau_risco ON informacoes_construcao (grau_risco);

COMMENT ON TABLE  informacoes_construcao           IS 'Dados construtivos e classificação de risco do imóvel.';
COMMENT ON COLUMN informacoes_construcao.grau_risco IS 'R1=baixo, R2=médio, R3=alto, R4=muito alto. Obrigatório (RN07).';

-- 05 - TABELA: avaliacao_risco
-- Histórico de ocorrências e classificação da área de risco
CREATE TABLE IF NOT EXISTS avaliacao_risco (
    id                      BIGSERIAL   PRIMARY KEY,
    id_moradia              BIGINT      NOT NULL UNIQUE
                                        REFERENCES moradia (id)
                                        ON DELETE CASCADE,
    observacoes             TEXT,
    historico_ocorrencias   TEXT,
    area_risco              VARCHAR(150) NOT NULL
    -- Ex: "Encosta Norte", "Fundo de Vale Setor 3"
);

CREATE INDEX IF NOT EXISTS idx_avaliacao_moradia    ON avaliacao_risco (id_moradia);
CREATE INDEX IF NOT EXISTS idx_avaliacao_area_risco ON avaliacao_risco (area_risco);

COMMENT ON TABLE avaliacao_risco IS 'Avaliação técnica da área de risco associada à moradia.';

-- 06 - TABELA: pessoa
-- Moradores vinculados a uma moradia. Inclui todos os membros do núcleo
-- familiar. Cada pessoa pertence a exatamente uma moradia ativa (RN04)
CREATE TABLE IF NOT EXISTS pessoa (
    id              BIGSERIAL       PRIMARY KEY,
    id_moradia      BIGINT          NOT NULL
                                    REFERENCES moradia (id)
                                    ON DELETE RESTRICT,
    nome_completo   VARCHAR(255)    NOT NULL CHECK (LENGTH(TRIM(nome_completo)) >= 2),
    data_nascimento DATE            NOT NULL
                                    CHECK (data_nascimento <= CURRENT_DATE),
    sexo            VARCHAR(20)     NOT NULL
                                    CHECK (sexo IN ('masculino','feminino','nao_informado')),
    renda           NUMERIC(10,2)   CHECK (renda IS NULL OR renda >= 0),
    escolaridade    VARCHAR(100),
    status_vida     VARCHAR(20)     NOT NULL DEFAULT 'ativo'
                                    CHECK (status_vida IN ('ativo','falecido','evacuado','desaparecido'))
    -- RN04: uma pessoa pode estar vinculada a somente uma moradia ativa por vez
    -- RN13: data_nascimento é a base para contagem automática por faixa etária
);

CREATE INDEX IF NOT EXISTS idx_pessoa_moradia        ON pessoa (id_moradia);
CREATE INDEX IF NOT EXISTS idx_pessoa_nascimento     ON pessoa (data_nascimento);
CREATE INDEX IF NOT EXISTS idx_pessoa_status         ON pessoa (status_vida);

COMMENT ON TABLE  pessoa                  IS 'Morador vinculado a uma moradia em área de risco.';
COMMENT ON COLUMN pessoa.data_nascimento  IS 'Base para cálculo automático de faixa etária (RN13).';
COMMENT ON COLUMN pessoa.status_vida      IS 'Estado atual do morador para rastreabilidade histórica.';

-- 07 - TABELA: chefe_de_familia
-- Responsável legal pelo núcleo familiar. Apenas um chefe por moradia.
-- Nome social coletado exclusivamente para o chefe (RN05)
CREATE TABLE IF NOT EXISTS chefe_de_familia (
    id                  BIGSERIAL       PRIMARY KEY,
    id_moradia          BIGINT          NOT NULL UNIQUE
                                        REFERENCES moradia (id)
                                        ON DELETE RESTRICT,
    id_pessoa           BIGINT          NOT NULL UNIQUE
                                        REFERENCES pessoa (id)
                                        ON DELETE RESTRICT,
    nome_social         VARCHAR(255),   -- RN05: apenas para o chefe
    cpf                 VARCHAR(14)     UNIQUE
                                        CHECK (cpf IS NULL OR cpf ~ '^\d{3}\.\d{3}\.\d{3}-\d{2}$'),
    rg                  VARCHAR(20),
    telefone            VARCHAR(20),
    email               VARCHAR(255),
    nis                 VARCHAR(11)     CHECK (nis IS NULL OR nis ~ '^\d{11}$'),
    cor_raca            VARCHAR(50)     CHECK (cor_raca IN (
                                            'branca','preta','parda',
                                            'amarela','indigena','nao_informado')),
    estado_civil        VARCHAR(30)     CHECK (estado_civil IN (
                                            'solteiro','casado','divorciado',
                                            'viuvo','uniao_estavel','outro')),
    nome_pai            VARCHAR(255),
    nome_mae            VARCHAR(255),
    profissao           VARCHAR(150),
    tempo_residencia    VARCHAR(50),
    telefone_emergencia VARCHAR(20)
);

CREATE INDEX IF NOT EXISTS idx_chefe_moradia ON chefe_de_familia (id_moradia);
CREATE INDEX IF NOT EXISTS idx_chefe_pessoa  ON chefe_de_familia (id_pessoa);
CREATE INDEX IF NOT EXISTS idx_chefe_cpf     ON chefe_de_familia (cpf);
CREATE INDEX IF NOT EXISTS idx_chefe_nome    ON chefe_de_familia (id_moradia, id_pessoa);

COMMENT ON TABLE  chefe_de_familia           IS 'Responsável pelo núcleo familiar — único por moradia.';
COMMENT ON COLUMN chefe_de_familia.nome_social IS 'Coletado somente para o chefe da família (RN05).';
COMMENT ON COLUMN chefe_de_familia.cpf         IS 'Opcional (RF007). Único quando preenchido.';

-- 08 - TABELA: membro
-- Liga demais moradores ao chefe de família, registrando parentesco.
-- Parentesco sempre expresso em relação ao chefe (RN12)
CREATE TABLE IF NOT EXISTS membro (
    id                      BIGSERIAL   PRIMARY KEY,
    id_chefe                BIGINT      NOT NULL
                                        REFERENCES chefe_de_familia (id)
                                        ON DELETE CASCADE,
    id_pessoa               BIGINT      NOT NULL
                                        REFERENCES pessoa (id)
                                        ON DELETE CASCADE,
    parentesco              VARCHAR(100) NOT NULL
                                        CHECK (parentesco IN (
                                            'conjuge','filho','filha','pai','mae',
                                            'irmao','irma','avo','avoa','neto','neta',
                                            'tio','tia','sobrinho','sobrinha',
                                            'outro_parente','nao_parente')),
    situacao_operacional    VARCHAR(50) DEFAULT 'presente'
                                        CHECK (situacao_operacional IN (
                                            'presente','evacuado','desaparecido',
                                            'hospitalizado','falecido')),
    UNIQUE (id_chefe, id_pessoa)        -- impede duplicação de membro no mesmo núcleo
    -- RN12: parentesco expresso em relação ao chefe da família
);

CREATE INDEX IF NOT EXISTS idx_membro_chefe  ON membro (id_chefe);
CREATE INDEX IF NOT EXISTS idx_membro_pessoa ON membro (id_pessoa);

COMMENT ON TABLE  membro             IS 'Demais moradores do núcleo, vinculados ao chefe (RN12).';
COMMENT ON COLUMN membro.parentesco  IS 'Grau de parentesco em relação ao chefe da família (RN12).';

-- 09 - TABELA: vulnerabilidade
-- Registra condições de saúde, deficiência, mobilidade e estado gestacional
-- de cada pessoa. Vincula ao cálculo de prioridade (RF004, RN06, RN11)
CREATE TABLE IF NOT EXISTS vulnerabilidade (
    id                  BIGSERIAL   PRIMARY KEY,
    id_pessoa           BIGINT      NOT NULL UNIQUE
                                    REFERENCES pessoa (id)
                                    ON DELETE CASCADE,
    tipo_deficiencia    VARCHAR(50)
                                    CHECK (tipo_deficiencia IS NULL OR tipo_deficiencia IN (
                                        'motora','visual','auditiva',
                                        'intelectual','multipla','nenhuma')),
    observacao          TEXT,
    tipo_mobilidade     VARCHAR(50) NOT NULL DEFAULT 'normal'
                                    CHECK (tipo_mobilidade IN (
                                        'normal','reduzida','acamado')),
    necessita_medicacao BOOLEAN     NOT NULL DEFAULT FALSE,
    medicacao           TEXT
                                    CHECK (
                                        (necessita_medicacao = FALSE AND medicacao IS NULL)
                                        OR necessita_medicacao = TRUE
                                    ),
    gestante            BOOLEAN     NOT NULL DEFAULT FALSE,
    periodo_gestacional VARCHAR(50)
                                    CHECK (
                                        (gestante = FALSE AND periodo_gestacional IS NULL)
                                        OR (gestante = TRUE AND periodo_gestacional IS NOT NULL)
                                    ),
                                    -- RN11: período gestacional obrigatório se gestante = TRUE
    lactante            BOOLEAN     NOT NULL DEFAULT FALSE,
    periodo_amamentacao VARCHAR(50)
                                    CHECK (
                                        (lactante = FALSE AND periodo_amamentacao IS NULL)
                                        OR (lactante = TRUE AND periodo_amamentacao IS NOT NULL)
                                    )
                                    -- RN11: período amamentação obrigatório se lactante = TRUE
);

CREATE INDEX IF NOT EXISTS idx_vulnerabilidade_pessoa    ON vulnerabilidade (id_pessoa);
CREATE INDEX IF NOT EXISTS idx_vulnerabilidade_mobilidade ON vulnerabilidade (tipo_mobilidade);
CREATE INDEX IF NOT EXISTS idx_vulnerabilidade_gestante  ON vulnerabilidade (gestante);
CREATE INDEX IF NOT EXISTS idx_vulnerabilidade_defic     ON vulnerabilidade (tipo_deficiencia);

COMMENT ON TABLE  vulnerabilidade                   IS 'Condições de saúde, deficiência e mobilidade do morador.';
COMMENT ON COLUMN vulnerabilidade.tipo_mobilidade   IS 'acamado ou mobilidade reduzida → prioridade máxima (RN06).';
COMMENT ON COLUMN vulnerabilidade.periodo_gestacional IS 'Obrigatório quando gestante = TRUE (RN11).';
COMMENT ON COLUMN vulnerabilidade.periodo_amamentacao IS 'Obrigatório quando lactante = TRUE (RN11).';

-- 10 - TABELA: animal
-- Animais domésticos da família. Espécie obrigatória para logística (RN16)
CREATE TABLE IF NOT EXISTS animal (
    id          BIGSERIAL       PRIMARY KEY,
    id_moradia  BIGINT          NOT NULL
                                REFERENCES moradia (id)
                                ON DELETE CASCADE,
    especie     VARCHAR(100)    NOT NULL
                                CHECK (especie IN (
                                    'cao','gato','ave','roedor',
                                    'reptil','outro')),   -- RN16
    porte       VARCHAR(20)     CHECK (porte IS NULL OR porte IN (
                                    'pequeno','medio','grande','nao_aplicavel')),
    quantidade  INTEGER         NOT NULL DEFAULT 1
                                CHECK (quantidade > 0),
    observacoes TEXT
);

CREATE INDEX IF NOT EXISTS idx_animal_moradia  ON animal (id_moradia);
CREATE INDEX IF NOT EXISTS idx_animal_especie  ON animal (especie);

COMMENT ON TABLE  animal         IS 'Animais domésticos para planejamento de logística de resgate (RN16).';
COMMENT ON COLUMN animal.especie IS 'Espécie obrigatória para fins de logística de resgate (RN16).';

-- 11 - TABELA: foto
-- Registros fotográficos da fachada e entorno, vinculados ao endereço (RF013).
-- Ao menos uma foto obrigatória no cadastro (US07-CR1)
CREATE TABLE IF NOT EXISTS foto (
    id          BIGSERIAL       PRIMARY KEY,
    id_endereco BIGINT          NOT NULL
                                REFERENCES endereco (id)
                                ON DELETE CASCADE,
    tipo        VARCHAR(50)     NOT NULL
                                CHECK (tipo IN ('fachada','entorno','interior','sinal_risco','outro')),
    url         TEXT            NOT NULL CHECK (LENGTH(TRIM(url)) > 0)
);

CREATE INDEX IF NOT EXISTS idx_foto_endereco ON foto (id_endereco);
CREATE INDEX IF NOT EXISTS idx_foto_tipo     ON foto (tipo);

COMMENT ON TABLE  foto     IS 'Fotos da residência e entorno vinculadas ao cadastro (RF013, US07).';
COMMENT ON COLUMN foto.url IS 'URL de armazenamento (Supabase Storage ou equivalente).';

-- 12 - TABELA: historico_alteracao
-- Auditoria de todas as modificações em qualquer entidade do sistema.
-- Nunca deletada — preserva rastreabilidade histórica (RN08, RN09, RF017)
CREATE TABLE IF NOT EXISTS historico_alteracao (
    id                  BIGSERIAL       PRIMARY KEY,
    id_moradia          BIGINT          NOT NULL
                                        REFERENCES moradia (id)
                                        ON DELETE RESTRICT,
    id_profissional     BIGINT          NOT NULL
                                        REFERENCES profissional (id)
                                        ON DELETE RESTRICT,
    data_alteracao      TIMESTAMP       NOT NULL DEFAULT NOW(),
    entidade_alterada   VARCHAR(100)    NOT NULL,   -- nome da tabela modificada
    campo_alterado      VARCHAR(100)    NOT NULL,
    valor_anterior      TEXT,
    valor_novo          TEXT,
    motivo_alteracao    TEXT
    -- RN08 e RN09: histórico nunca é excluído
);

CREATE INDEX IF NOT EXISTS idx_historico_moradia      ON historico_alteracao (id_moradia);
CREATE INDEX IF NOT EXISTS idx_historico_profissional ON historico_alteracao (id_profissional);
CREATE INDEX IF NOT EXISTS idx_historico_data         ON historico_alteracao (data_alteracao DESC);
CREATE INDEX IF NOT EXISTS idx_historico_entidade     ON historico_alteracao (entidade_alterada);

COMMENT ON TABLE  historico_alteracao              IS 'Log de auditoria de todas as alterações no sistema (RN08, RN09).';
COMMENT ON COLUMN historico_alteracao.entidade_alterada IS 'Nome da tabela que sofreu a modificação.';
