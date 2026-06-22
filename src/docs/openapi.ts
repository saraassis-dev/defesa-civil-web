const userProfiles = ['agente_campo', 'analista', 'gestor'];
const riskLevels = ['R1', 'R3', 'R4'];
const priorities = ['baixa', 'media', 'alta', 'maxima'];
const mobilityTypes = ['normal', 'reduzida', 'mobilidade_reduzida', 'acamado'];
const photoTypes = ['fachada', 'entorno', 'interior', 'sinal_risco', 'outro'];
const animalSpecies = ['cao', 'gato', 'ave', 'roedor', 'reptil', 'outro'];
const animalSizes = ['pequeno', 'medio', 'grande', 'nao_aplicavel'];


// ParÃ¢metros compartilhados por listagem, busca, mapa e relatÃ³rios de famÃ­lias.

const familyFilterParameters = [
  query('pagina', 'integer', 'NÃºmero da pÃ¡gina. Valor mÃ­nimo: 1.', undefined, 1),
  query('limite', 'integer', 'Quantidade de itens por pÃ¡gina. Valor mÃ­nimo: 1; o service limita o mÃ¡ximo a 100.', undefined, 1),
  query('incluir_inativos', 'boolean', 'Quando true, inclui famÃ­lias inativas.'),
  query('incluirInativos', 'boolean', 'Alias camelCase de incluir_inativos.'),
  query('nome', 'string', 'Trecho do nome do responsÃ¡vel ou morador.'),
  query('bairro', 'string', 'Bairro da famÃ­lia.'),
  query('area_risco', 'string', 'Ãrea ou setor de risco. TambÃ©m aceito como areaRisco.'),
  query('areaRisco', 'string', 'Alias camelCase de area_risco.'),
  query('setor_risco', 'string', 'Setor de risco. TambÃ©m aceito como setorRisco.'),
  query('setorRisco', 'string', 'Alias camelCase de setor_risco.'),
  query('grau_risco', 'string', 'Grau de risco da construÃ§Ã£o. TambÃ©m aceito como grauRisco.', riskLevels),
  query('grauRisco', 'string', 'Alias camelCase de grau_risco.', riskLevels),
  query('vulnerabilidade', 'string', 'Filtro textual por vulnerabilidade.'),
  query('tipo_mobilidade', 'string', 'Tipo de mobilidade. TambÃ©m aceito como tipoMobilidade.', mobilityTypes),
  query('tipoMobilidade', 'string', 'Alias camelCase de tipo_mobilidade.', mobilityTypes),
  query('tipo_deficiencia', 'string', 'Tipo de deficiÃªncia. TambÃ©m aceito como tipoDeficiencia.'),
  query('tipoDeficiencia', 'string', 'Alias camelCase de tipo_deficiencia.'),
  query('gestante', 'boolean', 'Filtra pessoas gestantes quando true ou false.'),
  query('lactante', 'boolean', 'Filtra pessoas lactantes quando true ou false.'),
  query('crianca', 'boolean', 'Quando true, retorna familias com pelo menos uma pessoa menor de 12 anos. Quando false, retorna familias sem criancas.'),
  query('idoso', 'boolean', 'Quando true, retorna familias com pelo menos uma pessoa maior de 60 anos. Quando false, retorna familias sem idosos.'),
  query('chefe_familia', 'string', 'Trecho do nome do chefe de familia/responsavel. Tambem aceito como chefeFamilia.'),
  query('chefeFamilia', 'string', 'Alias camelCase de chefe_familia.'),
  query('data_alteracao', 'string', 'Data da alteracao do cadastro no formato YYYY-MM-DD. Tambem aceito como dataAlteracao.', undefined, undefined, 'date'),
  query('dataAlteracao', 'string', 'Alias camelCase de data_alteracao.', undefined, undefined, 'date'),
  query('status', 'string', 'Status do cadastro. Sem este filtro, exporta ativos e inativos.', ['ativo', 'inativo']),
  query('prioridade', 'string', 'Prioridade de evacuaÃ§Ã£o.', priorities)
];

// Relatorios aceitam apenas o recorte de filtros gerenciais definido para a exportacao CSV.
const removedReportFilters = new Set([
  'pagina',
  'limite',
  'nome',
  'area_risco',
  'areaRisco',
  'setor_risco',
  'setorRisco',
  'grau_risco',
  'grauRisco',
  'tipo_mobilidade',
  'tipoMobilidade',
  'tipo_deficiencia',
  'tipoDeficiencia',
  'gestante',
  'lactante',
  'incluir_inativos',
  'incluirInativos',
  'prioridade'
]);
const reportFilterParameters = familyFilterParameters.filter((parameter) => !removedReportFilters.has(parameter.name));

// Documento OpenAPI servido em /docs/swagger.json e consumido pela tela Swagger em /docs.
export const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: 'GeoRisco WebAPI',
    version: '1.0.0',
    description: 'DocumentaÃ§Ã£o Swagger/OpenAPI das rotas do backend GeoRisco Santo AndrÃ©.'
  },
  servers: [
    {
      url: '/',
      description: 'Servidor atual'
    }
  ],
  tags: [
    { name: 'Infraestrutura', description: 'Rotas de saÃºde, telas tÃ©cnicas e documentaÃ§Ã£o.' },
    { name: 'FamÃ­lias', description: 'Cadastro, consulta, ediÃ§Ã£o e sincronizaÃ§Ã£o de famÃ­lias em Ã¡reas de risco.' },
    { name: 'SaÃºde', description: 'Registro de vulnerabilidades de moradores.' },
    { name: 'Fotos', description: 'Anexos fotogrÃ¡ficos do cadastro familiar.' },
    { name: 'Animais', description: 'Animais domÃ©sticos considerados no planejamento de resgate.' },
    { name: 'ImÃ³veis', description: 'Sinais observados em imÃ³veis/moradias.' },
    { name: 'RelatÃ³rios', description: 'ExportaÃ§Ãµes gerenciais.' },
    { name: 'TerritÃ³rios', description: 'Leituras agregadas por territÃ³rio ou Ã¡rea de risco.' },
    { name: 'UsuÃ¡rios', description: 'PermissÃµes por perfil no protÃ³tipo.' }
  ],
  components: {
    securitySchemes: {
      UserProfile: {
        type: 'apiKey',
        in: 'header',
        name: 'x-user-profile',
        description: 'Perfil usado pelo protÃ³tipo: agente_campo, analista ou gestor.'
      },
      ProfessionalId: {
        type: 'apiKey',
        in: 'header',
        name: 'x-profissional-id',
        description: 'Identificador do profissional usado em operaÃ§Ãµes com auditoria.'
      }
    },
    parameters: {
      FamilyId: positiveIntegerPath('id', 'Identificador numÃ©rico positivo da moradia/famÃ­lia.'),
      PhotoId: positiveIntegerPath('fotoId', 'Identificador numÃ©rico positivo da foto.'),
      TerritoryId: path('id', 'Identificador, nome ou setor do territÃ³rio.')
    },
    schemas: {
      ErrorResponse: object({
        erro: { type: 'string', example: 'Mensagem do erro' },
        detalhes: {
          oneOf: [{ type: 'array', items: { type: 'string' } }, { type: 'object' }, { type: 'string' }],
          nullable: true,
          // Ajuste atual: exemplo acompanha os novos campos obrigatorios do cadastro minimo.
          example: ['endereco.coordenadas deve ser informado por GPS ou insercao manual']
        }
      }),
      NotFoundResponse: object({
        erro: { type: 'string', example: 'Rota nÃ£o encontrada' },
        metodo: { type: 'string', example: 'GET' },
        rota: { type: 'string', example: '/rota-inexistente' }
      }),
      Coordinates: object({
        latitude: { type: 'number', format: 'double', example: -23.7 },
        longitude: { type: 'number', format: 'double', example: -46.5 }
      }, ['latitude', 'longitude']),
      Vulnerability: object({
        tipoMobilidade: { type: 'string', enum: mobilityTypes, example: 'reduzida' },
        tipo_mobilidade: { type: 'string', enum: mobilityTypes, example: 'reduzida', description: 'Alias snake_case de tipoMobilidade.' },
        tipoDeficiencia: { type: 'string', nullable: true, example: 'motora' },
        tipo_deficiencia: { type: 'string', nullable: true, example: 'motora', description: 'Alias snake_case de tipoDeficiencia.' },
        observacao: { type: 'string', nullable: true, example: 'Necessita apoio para deslocamento' },
        necessitaMedicacao: { type: 'boolean', example: true },
        necessita_medicacao: { type: 'boolean', example: true, description: 'Alias snake_case de necessitaMedicacao.' },
        medicacao: { type: 'string', nullable: true, example: 'Uso contÃ­nuo' },
        gestante: { type: 'boolean', example: false },
        periodoGestacional: { type: 'string', nullable: true, example: '24 semanas' },
        periodo_gestacional: { type: 'string', nullable: true, example: '24 semanas', description: 'Alias snake_case de periodoGestacional.' },
        lactante: { type: 'boolean', example: false },
        periodoAmamentacao: { type: 'string', nullable: true, example: '3 meses' },
        periodo_amamentacao: { type: 'string', nullable: true, example: '3 meses', description: 'Alias snake_case de periodoAmamentacao.' }
      }),
      Person: object({
        id: { type: 'string', example: '10' },
        nomeCompleto: { type: 'string', example: 'Maria Silva' },
        nome_completo: { type: 'string', example: 'Maria Silva', description: 'Alias snake_case de nomeCompleto.' },
        dataNascimento: { type: 'string', format: 'date', example: '1980-05-10' },
        data_nascimento: { type: 'string', format: 'date', example: '1980-05-10', description: 'Alias snake_case de dataNascimento.' },
        sexo: { type: 'string', enum: ['masculino', 'feminino', 'nao_informado'], example: 'feminino' },
        renda: { type: 'number', nullable: true, example: 1800 },
        escolaridade: { type: 'string', nullable: true, example: 'ensino_medio' },
        statusVida: { type: 'string', example: 'ativo' },
        status_vida: { type: 'string', example: 'ativo', description: 'Alias snake_case de statusVida.' },
        vulnerabilidade: { $ref: '#/components/schemas/Vulnerability' }
      }, ['nomeCompleto', 'dataNascimento', 'sexo']),
      Responsible: allOf('#/components/schemas/Person', object({
        nomeSocial: { type: 'string', nullable: true, example: 'Maria' },
        nome_social: { type: 'string', nullable: true, example: 'Maria', description: 'Alias snake_case de nomeSocial.' },
        cpf: { type: 'string', nullable: true, example: '12345678900' },
        telefone: { type: 'string', nullable: true, example: '11999999999' },
        email: { type: 'string', nullable: true, example: 'maria@example.com' },
        nis: { type: 'string', nullable: true, example: '12345678901' },
        corRaca: { type: 'string', nullable: true, example: 'parda' },
        cor_raca: { type: 'string', nullable: true, example: 'parda', description: 'Alias snake_case de corRaca.' },
        estadoCivil: { type: 'string', nullable: true, example: 'solteira' },
        estado_civil: { type: 'string', nullable: true, example: 'solteira', description: 'Alias snake_case de estadoCivil.' },
        nomePai: { type: 'string', nullable: true, example: 'JosÃ© Silva' },
        nome_pai: { type: 'string', nullable: true, example: 'Jose Silva', description: 'Alias snake_case de nomePai.' },
        nomeMae: { type: 'string', nullable: true, example: 'Ana Silva' },
        nome_mae: { type: 'string', nullable: true, example: 'Ana Silva', description: 'Alias snake_case de nomeMae.' },
        tempoResidencia: { type: 'string', nullable: true, example: '2 anos' },
        tempo_residencia: { type: 'string', nullable: true, example: '2 anos', description: 'Alias snake_case de tempoResidencia.' },
        telefoneEmergencia: { type: 'string', nullable: true, example: '11888888888' },
        telefone_emergencia: { type: 'string', nullable: true, example: '11888888888', description: 'Alias snake_case de telefoneEmergencia.' }
      }, ['telefone'])),
      Member: allOf('#/components/schemas/Person', object({
        parentesco: {
          type: 'string',
          enum: ['conjuge', 'filho', 'filha', 'pai', 'mae', 'irmao', 'irma', 'avo', 'avoa', 'neto', 'neta', 'tio', 'tia', 'sobrinho', 'sobrinha', 'outro_parente', 'nao_parente'],
          example: 'filho'
        },
        situacaoOperacional: {
          type: 'string',
          enum: ['presente', 'evacuado', 'desaparecido', 'hospitalizado', 'falecido', 'transferido'],
          example: 'presente'
        }
      })),
      Housing: object({
        status: { type: 'string', enum: ['ativo', 'inativo'], example: 'ativo' },
        destinoEvacuacao: { type: 'string', nullable: true, example: 'Abrigo Municipal' },
        destino_evacuacao: { type: 'string', nullable: true, example: 'Abrigo Municipal', description: 'Alias snake_case de destinoEvacuacao.' },
        meioRecebimentoAlerta: { type: 'string', nullable: true, example: 'WhatsApp' },
        meio_recebimento_alerta: { type: 'string', nullable: true, example: 'WhatsApp', description: 'Alias snake_case de meioRecebimentoAlerta.' },
        possuiVeiculo: { type: 'boolean', nullable: true, example: false },
        possui_veiculo: { type: 'boolean', nullable: true, example: false, description: 'Alias snake_case de possuiVeiculo.' },
        setorRisco: { type: 'string', example: 'Setor 1', description: 'Alias aceito para preencher avaliacaoRisco.areaRisco no cadastro.' },
        grauRisco: { type: 'string', enum: riskLevels, example: 'R4', readOnly: true },
        areaRisco: { type: 'string', example: 'Setor 1', readOnly: true },
        bairro: { type: 'string', example: 'Vila Teste', readOnly: true }
      }),
      Address: object({
        rua: { type: 'string', example: 'Rua A' },
        numero: { type: 'string', example: '100' },
        bairro: { type: 'string', example: 'Vila Teste' },
        complemento: { type: 'string', nullable: true, example: 'Casa 2' },
        cidade: { type: 'string', example: 'Santo AndrÃ©' },
        cep: { type: 'string', nullable: true, example: '09000000' },
        referencia: { type: 'string', nullable: true, example: 'PrÃ³ximo Ã  escola' },
        estado: { type: 'string', example: 'SP' },
        coordenadas: { $ref: '#/components/schemas/Coordinates' },
        localizacaoManual: { type: 'boolean', example: false },
        localizacao_manual: { type: 'boolean', example: false, description: 'Alias snake_case de localizacaoManual.' },
        justificativaLocalizacaoManual: { type: 'string', nullable: true, example: 'GPS indisponÃ­vel em campo' },
        justificativa_localizacao_manual: { type: 'string', nullable: true, example: 'GPS indisponÃ­vel em campo', description: 'Alias snake_case de justificativaLocalizacaoManual.' }
      // Ajuste atual: somente bairro e coordenadas sao obrigatorios no endereco de cadastro.
      }, ['bairro', 'coordenadas']),
      Construction: object({
        numeroPavimentos: { type: 'string', example: '1' },
        numero_pavimentos: { type: 'string', example: '1', description: 'Alias snake_case de numeroPavimentos.' },
        tipoConstrucao: { type: 'string', enum: ['alvenaria', 'madeira', 'misto', 'metalica', 'outro'], example: 'alvenaria' },
        tipo_construcao: { type: 'string', enum: ['alvenaria', 'madeira', 'misto', 'metalica', 'outro'], example: 'alvenaria', description: 'Alias snake_case de tipoConstrucao.' },
        usoImovel: { type: 'string', enum: ['residencial', 'comercial', 'misto', 'abandonado'], example: 'residencial' },
        uso_imovel: { type: 'string', enum: ['residencial', 'comercial', 'misto', 'abandonado'], example: 'residencial', description: 'Alias snake_case de usoImovel.' },
        condicaoOcupacao: { type: 'string', enum: ['proprio', 'alugado', 'cedido', 'irregular', 'invasao'], example: 'proprio' },
        condicao_ocupacao: { type: 'string', enum: ['proprio', 'alugado', 'cedido', 'irregular', 'invasao'], example: 'proprio', description: 'Alias snake_case de condicaoOcupacao.' },
        tempoResidencia: { type: 'string', nullable: true, example: '2 anos' },
        tempo_residencia: { type: 'string', nullable: true, example: '2 anos', description: 'Alias snake_case de tempoResidencia.' },
        grauRisco: { type: 'string', enum: riskLevels, example: 'R4' },
        grau_risco: { type: 'string', enum: riskLevels, example: 'R4', description: 'Alias snake_case de grauRisco.' }
      // Ajuste atual: somente tipoConstrucao e obrigatorio no cadastro inicial.
      }, ['tipoConstrucao']),
      RiskAssessment: object({
        areaRisco: { type: 'string', example: 'Setor 1' },
        area_risco: { type: 'string', example: 'Setor 1', description: 'Alias snake_case de areaRisco.' },
        observacoes: { type: 'string', nullable: true, example: 'Talude prÃ³ximo' },
        sinaisRisco: { type: 'string', nullable: true, example: 'Deslizamento, Inundacao' },
        sinais_risco: { type: 'string', nullable: true, example: 'Deslizamento, Inundacao', description: 'Alias para sinaisRisco, persistido em historico_ocorrencias.' },
        historicoOcorrencias: { type: 'string', nullable: true, example: 'Deslizamento em 2024' },
        historico_ocorrencias: { type: 'string', nullable: true, example: 'Deslizamento em 2024', description: 'Alias snake_case de historicoOcorrencias.' }
      }),
      Photo: object({
        id: { type: 'string', example: '99', readOnly: true },
        tipo: { type: 'string', enum: photoTypes, example: 'fachada' },
        url: { type: 'string', format: 'uri', example: 'https://exemplo.local/foto.jpg' },
      }, ['tipo', 'url']),
      Animal: object({
        id: { type: 'string', example: '4', readOnly: true },
        especie: { type: 'string', enum: animalSpecies, example: 'cao' },
        porte: { type: 'string', enum: animalSizes, nullable: true, example: 'medio' },
        quantidade: { type: 'integer', minimum: 1, example: 1 },
        observacoes: { type: 'string', nullable: true, example: 'Calmo' }
      }, ['especie']),
      HousingPatch: object({
        status: { type: 'string', enum: ['ativo', 'inativo'], example: 'ativo' },
        destinoEvacuacao: { type: 'string', nullable: true, example: 'Abrigo Municipal' },
        destino_evacuacao: { type: 'string', nullable: true, example: 'Abrigo Municipal', description: 'Alias snake_case de destinoEvacuacao.' },
        meioRecebimentoAlerta: { type: 'string', nullable: true, example: 'WhatsApp' },
        meio_recebimento_alerta: { type: 'string', nullable: true, example: 'WhatsApp', description: 'Alias snake_case de meioRecebimentoAlerta.' },
        possuiVeiculo: { type: 'boolean', nullable: true, example: false },
        possui_veiculo: { type: 'boolean', nullable: true, example: false, description: 'Alias snake_case de possuiVeiculo.' }
      }),
      AddressPatch: object({
        rua: { type: 'string', example: 'Rua A' },
        numero: { type: 'string', example: '100' },
        bairro: { type: 'string', example: 'Vila Teste' },
        complemento: { type: 'string', nullable: true, example: 'Casa 2' },
        cidade: { type: 'string', example: 'Santo AndrÃ©' },
        cep: { type: 'string', nullable: true, example: '09000000' },
        referencia: { type: 'string', nullable: true, example: 'PrÃ³ximo Ã  escola' },
        estado: { type: 'string', example: 'SP' },
        coordenadas: { $ref: '#/components/schemas/Coordinates' },
        localizacaoManual: { type: 'boolean', example: false },
        localizacao_manual: { type: 'boolean', example: false, description: 'Alias snake_case de localizacaoManual.' },
        justificativaLocalizacaoManual: { type: 'string', nullable: true, example: 'GPS indisponÃ­vel em campo' },
        justificativa_localizacao_manual: { type: 'string', nullable: true, example: 'GPS indisponÃ­vel em campo', description: 'Alias snake_case de justificativaLocalizacaoManual.' }
      }),
      ConstructionPatch: object({
        numeroPavimentos: { type: 'string', example: '1' },
        numero_pavimentos: { type: 'string', example: '1', description: 'Alias snake_case de numeroPavimentos.' },
        tipoConstrucao: { type: 'string', enum: ['alvenaria', 'madeira', 'misto', 'metalica', 'outro'], example: 'alvenaria' },
        tipo_construcao: { type: 'string', enum: ['alvenaria', 'madeira', 'misto', 'metalica', 'outro'], example: 'alvenaria', description: 'Alias snake_case de tipoConstrucao.' },
        usoImovel: { type: 'string', enum: ['residencial', 'comercial', 'misto', 'abandonado'], example: 'residencial' },
        uso_imovel: { type: 'string', enum: ['residencial', 'comercial', 'misto', 'abandonado'], example: 'residencial', description: 'Alias snake_case de usoImovel.' },
        condicaoOcupacao: { type: 'string', enum: ['proprio', 'alugado', 'cedido', 'irregular', 'invasao'], example: 'proprio' },
        condicao_ocupacao: { type: 'string', enum: ['proprio', 'alugado', 'cedido', 'irregular', 'invasao'], example: 'proprio', description: 'Alias snake_case de condicaoOcupacao.' },
        tempoResidencia: { type: 'string', nullable: true, example: '2 anos' },
        tempo_residencia: { type: 'string', nullable: true, example: '2 anos', description: 'Alias snake_case de tempoResidencia.' },
        grauRisco: { type: 'string', enum: riskLevels, example: 'R4' },
        grau_risco: { type: 'string', enum: riskLevels, example: 'R4', description: 'Alias snake_case de grauRisco.' }
      }),
      RiskAssessmentPatch: object({
        areaRisco: { type: 'string', example: 'Setor 1' },
        area_risco: { type: 'string', example: 'Setor 1', description: 'Alias snake_case de areaRisco.' },
        observacoes: { type: 'string', nullable: true, example: 'Talude prÃ³ximo' },
        sinaisRisco: { type: 'string', nullable: true, example: 'Deslizamento, Inundacao' },
        sinais_risco: { type: 'string', nullable: true, example: 'Deslizamento, Inundacao', description: 'Alias para sinaisRisco, persistido em historico_ocorrencias.' },
        historicoOcorrencias: { type: 'string', nullable: true, example: 'Deslizamento em 2024' },
        historico_ocorrencias: { type: 'string', nullable: true, example: 'Deslizamento em 2024', description: 'Alias snake_case de historicoOcorrencias.' }
      }),
      ResponsiblePatch: object({
        idProfissional: { type: 'integer', minimum: 1, example: 1 },
        id_profissional: { type: 'integer', minimum: 1, example: 1, description: 'Alias snake_case de idProfissional.' },
        baseVersion: { type: 'integer', minimum: 1, example: 3 },
        base_version: { type: 'integer', minimum: 1, example: 3, description: 'Alias snake_case de baseVersion.' },
        clientMutationId: { type: 'string', example: 'mutacao-local-001' },
        client_mutation_id: { type: 'string', example: 'mutacao-local-001', description: 'Alias snake_case de clientMutationId.' },
        nomeCompleto: { type: 'string', example: 'Maria Silva' },
        nome_completo: { type: 'string', example: 'Maria Silva', description: 'Alias snake_case de nomeCompleto.' },
        dataNascimento: { type: 'string', format: 'date', example: '1980-05-10' },
        data_nascimento: { type: 'string', format: 'date', example: '1980-05-10', description: 'Alias snake_case de dataNascimento.' },
        sexo: { type: 'string', enum: ['masculino', 'feminino', 'nao_informado'], example: 'feminino' },
        renda: { type: 'number', nullable: true, example: 1800 },
        escolaridade: { type: 'string', nullable: true, example: 'ensino_medio' },
        statusVida: { type: 'string', example: 'ativo' },
        status_vida: { type: 'string', example: 'ativo', description: 'Alias snake_case de statusVida.' },
        nomeSocial: { type: 'string', nullable: true, example: 'Maria' },
        nome_social: { type: 'string', nullable: true, example: 'Maria', description: 'Alias snake_case de nomeSocial.' },
        cpf: { type: 'string', nullable: true, example: '12345678900' },
        telefone: { type: 'string', nullable: true, example: '11999999999' },
        email: { type: 'string', nullable: true, example: 'maria@example.com' },
        vulnerabilidade: { $ref: '#/components/schemas/Vulnerability' }
      }),
      MemberPatch: object({
        id: { type: 'string', example: '10' },
        nomeCompleto: { type: 'string', example: 'JoÃ£o Silva' },
        nome_completo: { type: 'string', example: 'JoÃ£o Silva', description: 'Alias snake_case de nomeCompleto.' },
        dataNascimento: { type: 'string', format: 'date', example: '2015-08-20' },
        data_nascimento: { type: 'string', format: 'date', example: '2015-08-20', description: 'Alias snake_case de dataNascimento.' },
        sexo: { type: 'string', enum: ['masculino', 'feminino', 'nao_informado'], example: 'masculino' },
        parentesco: {
          type: 'string',
          enum: ['conjuge', 'filho', 'filha', 'pai', 'mae', 'irmao', 'irma', 'avo', 'avoa', 'neto', 'neta', 'tio', 'tia', 'sobrinho', 'sobrinha', 'outro_parente', 'nao_parente'],
          example: 'filho'
        },
        situacaoOperacional: {
          type: 'string',
          enum: ['presente', 'evacuado', 'desaparecido', 'hospitalizado', 'falecido', 'transferido'],
          example: 'presente'
        },
        situacao_operacional: {
          type: 'string',
          enum: ['presente', 'evacuado', 'desaparecido', 'hospitalizado', 'falecido', 'transferido'],
          example: 'presente',
          description: 'Alias snake_case de situacaoOperacional.'
        },
        vulnerabilidade: { $ref: '#/components/schemas/Vulnerability' }
      }),
      HistoryEntry: object({
        id: { type: 'string', example: '1' },
        idMoradia: { type: 'string', example: '1' },
        idProfissional: { type: 'string', example: '5' },
        idPessoa: { type: 'string', nullable: true, example: '10' },
        entidadeAlterada: { type: 'string', example: 'moradia' },
        campoAlterado: { type: 'string', example: 'status' },
        valorAnterior: { nullable: true, example: 'ativo' },
        valorNovo: { nullable: true, example: 'inativo' },
        motivoAlteracao: { type: 'string', example: 'AtualizaÃ§Ã£o em campo' },
        dataAlteracao: { type: 'string', format: 'date-time', example: '2026-05-29T12:00:00.000Z' },
        statusVinculo: { type: 'string', nullable: true, example: 'historico' },
        dataInicio: { type: 'string', nullable: true, example: null },
        dataFim: { type: 'string', nullable: true, example: null }
      }),
      FamilyAggregate: object({
        id: { type: 'string', example: '1' },
        idMoradia: { type: 'string', example: '1' },
        idProfissional: { type: 'string', example: '5' },
        offlineId: { type: 'string', nullable: true, example: 'cadastro-campo-001' },
        moradia: { $ref: '#/components/schemas/Housing' },
        endereco: { $ref: '#/components/schemas/Address' },
        construcao: { $ref: '#/components/schemas/Construction' },
        avaliacaoRisco: { $ref: '#/components/schemas/RiskAssessment' },
        responsavel: { $ref: '#/components/schemas/Responsible' },
        membros: { type: 'array', items: { $ref: '#/components/schemas/Member' } },
        moradores: { type: 'array', items: { $ref: '#/components/schemas/Person' } },
        fotos: { type: 'array', items: { $ref: '#/components/schemas/Photo' } },
        animais: { type: 'array', items: { $ref: '#/components/schemas/Animal' } },
        historicoAlteracao: { type: 'array', items: { $ref: '#/components/schemas/HistoryEntry' } },
        prioridadeEvacuacao: { type: 'string', enum: priorities, example: 'alta' },
        pontuacaoPrioridade: { type: 'integer', example: 80 },
        totalMoradores: { type: 'integer', example: 2 },
        criadoEm: { type: 'string', format: 'date-time' },
        sincronizadoEm: { type: 'string', format: 'date-time', nullable: true },
        versao: { type: 'integer', minimum: 1, example: 1 },
        dataAtualizacao: { type: 'string', format: 'date-time', nullable: true },
        ultimaMutacaoCliente: { type: 'string', nullable: true, example: 'cadastro-local-123' }
      }),
      CreateFamilyRequest: object({
        idProfissional: { type: 'integer', example: 1 },
        id_profissional: { type: 'integer', example: 1, description: 'Alias snake_case de idProfissional.' },
        offlineId: { type: 'string', example: 'cadastro-campo-001' },
        offline_id: { type: 'string', example: 'cadastro-campo-001', description: 'Alias snake_case de offlineId.' },
        moradia: { $ref: '#/components/schemas/Housing' },
        endereco: { $ref: '#/components/schemas/Address' },
        construcao: { $ref: '#/components/schemas/Construction' },
        avaliacaoRisco: { $ref: '#/components/schemas/RiskAssessment' },
        avaliacao_risco: { $ref: '#/components/schemas/RiskAssessment' },
        responsavel: { $ref: '#/components/schemas/Responsible' },
        membros: { type: 'array', items: { $ref: '#/components/schemas/Member' } },
        moradores: { type: 'array', items: { $ref: '#/components/schemas/Member' }, description: 'Alias de membros aceito pela API.' },
        fotos: { type: 'array', items: { $ref: '#/components/schemas/Photo' } },
        animais: { type: 'array', items: { $ref: '#/components/schemas/Animal' } }
      }, ['moradia', 'endereco', 'construcao', 'responsavel']),
      UpdateFamilyRequest: object({
        idProfissional: { type: 'integer', minimum: 1, example: 1 },
        id_profissional: { type: 'integer', minimum: 1, example: 1, description: 'Alias snake_case de idProfissional.' },
        motivoAlteracao: { type: 'string', example: 'AtualizaÃ§Ã£o em campo' },
        motivo_alteracao: { type: 'string', example: 'AtualizaÃ§Ã£o em campo', description: 'Alias snake_case de motivoAlteracao.' },
        baseVersion: { type: 'integer', minimum: 1, example: 3 },
        base_version: { type: 'integer', minimum: 1, example: 3, description: 'Alias snake_case de baseVersion.' },
        clientMutationId: { type: 'string', example: 'mutacao-local-001' },
        client_mutation_id: { type: 'string', example: 'mutacao-local-001', description: 'Alias snake_case de clientMutationId.' },
        moradia: { $ref: '#/components/schemas/HousingPatch' },
        endereco: { $ref: '#/components/schemas/AddressPatch' },
        construcao: { $ref: '#/components/schemas/ConstructionPatch' },
        avaliacaoRisco: { $ref: '#/components/schemas/RiskAssessmentPatch' },
        avaliacao_risco: { $ref: '#/components/schemas/RiskAssessmentPatch' },
        responsavel: { $ref: '#/components/schemas/ResponsiblePatch' },
        membros: { type: 'array', items: { $ref: '#/components/schemas/MemberPatch' } },
        moradores: { type: 'array', items: { $ref: '#/components/schemas/MemberPatch' }, description: 'Alias de membros aceito pela API.' }
      }),
      ListFamiliesResponse: object({
        pagina: { type: 'integer', example: 1 },
        limite: { type: 'integer', example: 20 },
        total: { type: 'integer', example: 1 },
        registros: { type: 'array', items: { $ref: '#/components/schemas/FamilyAggregate' } }
      }),
      SearchFamiliesResponse: object({
        total: { type: 'integer', example: 1 },
        registros: { type: 'array', items: { $ref: '#/components/schemas/FamilyAggregate' } }
      }),
      MapResponse: object({
        totalPontos: { type: 'integer', example: 1 },
        pontos: {
          type: 'array',
          items: object({
            idMoradia: { type: 'string', example: '1' },
            responsavel: { type: 'string', example: 'Maria Silva' },
            bairro: { type: 'string', example: 'Vila Teste' },
            areaRisco: { type: 'string', example: 'Setor 1' },
            grauRisco: { type: 'string', enum: riskLevels, example: 'R4' },
            prioridadeEvacuacao: { type: 'string', enum: priorities, example: 'alta' },
            totalMoradores: { type: 'integer', example: 2 },
            coordenadas: { $ref: '#/components/schemas/Coordinates' },
            perfisPrioritarios: { type: 'array', items: { type: 'object' } }
          })
        },
        alertas: object({
          semCoordenadas: {
            type: 'array',
            items: object({
              idMoradia: { type: 'string', example: '2' },
              responsavel: { type: 'string', example: 'JoÃ£o Silva' }
            })
          }
        })
      }),
      PriorityRequest: object({
        grauRisco: { type: 'string', enum: riskLevels, example: 'R4' },
        grau_risco: { type: 'string', enum: riskLevels, example: 'R4', description: 'Alias snake_case de grauRisco.' },
        construcao: { $ref: '#/components/schemas/ConstructionPatch' },
        responsavel: { $ref: '#/components/schemas/Responsible' },
        vulnerabilidade: { $ref: '#/components/schemas/Vulnerability' },
        membros: { type: 'array', items: { $ref: '#/components/schemas/Member' } },
        moradores: { type: 'array', items: { $ref: '#/components/schemas/Member' }, description: 'Alias de membros aceito pela API.' }
      }),
      PriorityResponse: object({
        prioridadeEvacuacao: { type: 'string', enum: priorities, example: 'maxima' },
        pontuacaoPrioridade: { type: 'integer', example: 100 }
      }),
      SyncRequest: object({
        cadastros: { type: 'array', items: { $ref: '#/components/schemas/CreateFamilyRequest' }, minItems: 1 }
      }, ['cadastros']),
      SyncResponse: object({
        mensagem: { type: 'string', example: 'SincronizaÃ§Ã£o finalizada' },
        resultado: object({
          totalRecebidos: { type: 'integer', example: 2 },
          totalSucesso: { type: 'integer', example: 1 },
          totalFalhas: { type: 'integer', example: 1 },
          resultados: {
            type: 'array',
            items: object({
              indice: { type: 'integer', example: 0 },
              offlineId: { type: 'string', nullable: true, example: 'cadastro-local-123' },
              sucesso: { type: 'boolean', example: true },
              status: { type: 'string', enum: ['sincronizado', 'reutilizado', 'erro'], example: 'sincronizado' },
              reutilizado: { type: 'boolean', example: false },
              idMoradia: { type: 'string', example: '1' },
              prioridadeEvacuacao: { type: 'string', enum: priorities, example: 'alta' },
              erros: { type: 'array', items: { type: 'string' }, example: [] }
            }, ['indice', 'sucesso', 'status', 'erros'])
          }
        })
      }),
      SyncOperationsRequest: object({
        operacoes: {
          type: 'array',
          minItems: 1,
          items: object({
            clientMutationId: { type: 'string', example: 'op-001' },
            client_mutation_id: { type: 'string', example: 'op-001', description: 'Alias snake_case de clientMutationId.' },
            tipo: {
              type: 'string',
              enum: [
                'atualizar_residencia',
                'atualizar_responsavel',
                'atualizar_familia',
                'registrar_saude',
                'adicionar_animais',
                'adicionar_foto',
                'registrar_sinais_risco',
                'transferir_moradores',
                'inativar_familia'
              ],
              example: 'atualizar_residencia'
            },
            idMoradia: { type: 'string', example: '10' },
            id_moradia: { type: 'string', example: '10', description: 'Alias snake_case de idMoradia.' },
            baseVersion: { type: 'integer', minimum: 1, example: 3 },
            base_version: { type: 'integer', minimum: 1, example: 3, description: 'Alias snake_case de baseVersion.' },
            payload: { type: 'object', additionalProperties: true, example: { endereco: { rua: 'Rua Atualizada' } } }
          }, ['tipo'])
        }
      }, ['operacoes']),
      SyncOperationsResponse: object({
        mensagem: { type: 'string', example: 'Sincronizacao de operacoes finalizada' },
        resultado: object({
          totalRecebidos: { type: 'integer', example: 2 },
          totalSucesso: { type: 'integer', example: 1 },
          totalFalhas: { type: 'integer', example: 1 },
          totalConflitos: { type: 'integer', example: 0 },
          resultados: {
            type: 'array',
            items: object({
              indice: { type: 'integer', example: 0 },
              clientMutationId: { type: 'string', nullable: true, example: 'op-001' },
              tipo: { type: 'string', example: 'atualizar_residencia' },
              sucesso: { type: 'boolean', example: true },
              status: {
                type: 'string',
                enum: ['sincronizado', 'conflito', 'erro', 'revisao_manual', 'nao_suportado'],
                example: 'sincronizado'
              },
              idMoradia: { type: 'string', example: '10' },
              versaoServidor: { type: 'integer', nullable: true, example: 4 },
              erros: { type: 'array', items: { type: 'string' }, example: [] }
            }, ['indice', 'sucesso', 'status', 'erros'])
          }
        })
      }),
      HealthRequest: allOf('#/components/schemas/Vulnerability', object({
        pessoaId: { type: 'string', example: '10' },
        pessoa_id: { type: 'string', example: '10', description: 'Alias snake_case de pessoaId.' },
        moradorId: { type: 'string', example: '10', description: 'Alias aceito para pessoaId.' }
      })),
      TransferResidentsRequest: object({
        idMoradiaDestino: { type: 'string', example: '2' },
        id_moradia_destino: { type: 'string', example: '2', description: 'Alias snake_case de idMoradiaDestino.' },
        idChefeDestino: { type: 'string', example: '20' },
        id_chefe_destino: { type: 'string', example: '20', description: 'Alias snake_case de idChefeDestino.' },
        idProfissional: { type: 'integer', example: 1 },
        id_profissional: { type: 'integer', example: 1, description: 'Alias snake_case de idProfissional.' },
        motivoAlteracao: { type: 'string', example: 'MudanÃ§a de endereÃ§o' },
        motivo_alteracao: { type: 'string', example: 'MudanÃ§a de endereÃ§o', description: 'Alias snake_case de motivoAlteracao.' }
      }),
      TerritorySummary: object({
        territorio: { type: 'string', example: 'Setor 1' },
        totalFamilias: { type: 'integer', example: 10 },
        totalPessoas: { type: 'integer', example: 35 },
        prioridade: object({
          baixa: { type: 'integer', example: 2 },
          media: { type: 'integer', example: 3 },
          alta: { type: 'integer', example: 4 },
          maxima: { type: 'integer', example: 1 }
        }),
        faixasEtarias: { type: 'object', additionalProperties: { type: 'integer' } },
        perfisPrioritarios: object({
          mobilidadeReduzida: { type: 'integer', example: 5 },
          acamados: { type: 'integer', example: 1 },
          gestantes: { type: 'integer', example: 2 },
          lactantes: { type: 'integer', example: 1 }
        })
      })
    },
    responses: {
      BadRequest: error(400, 'RequisiÃ§Ã£o invÃ¡lida ou violaÃ§Ã£o de regra de negÃ³cio.'),
      Forbidden: error(403, 'Perfil sem permissÃ£o ou cadastro inativo.'),
      NotFound: error(404, 'Recurso nÃ£o encontrado.'),
      Conflict: error(409, 'Conflito de estado do recurso.'),
      InternalError: error(500, 'Erro interno ou falha de persistÃªncia.')
    }
  },
  paths: {
    '/docs': {
      get: op('Infraestrutura', 'Abrir Swagger UI', 'Renderiza a interface Swagger UI apontando para o documento OpenAPI em /docs/swagger.json.', {}, {
        200: html('Swagger UI renderizado.')
      })
    },
    '/docs/swagger.json': {
      get: op('Infraestrutura', 'Obter especificaÃ§Ã£o OpenAPI', 'Retorna o contrato OpenAPI 3.0 usado pelo Swagger UI.', {}, {
        200: json('Documento OpenAPI retornado.', { type: 'object' })
      })
    },
    '/health': {
      get: op('Infraestrutura', 'Verificar saÃºde da API', 'Confirma que a WebAPI subiu e informa a configuraÃ§Ã£o de banco detectada.', {}, {
        200: json('API disponÃ­vel.', object({
          status: { type: 'string', example: 'ok' },
          service: { type: 'string', example: 'GeoRisco WebAPI' },
          timestamp: { type: 'string', format: 'date-time' },
          database: { type: 'object' }
        }))
      })
    },
    '/familias': {
      get: op('FamÃ­lias', 'Listar cadastros de famÃ­lias', 'Lista famÃ­lias com paginaÃ§Ã£o e filtros por territÃ³rio, risco, vulnerabilidade e prioridade.', { parameters: familyFilterParameters }, {
        200: json('Listagem retornada.', { $ref: '#/components/schemas/ListFamiliesResponse' }),
        400: refResponse('BadRequest'),
        500: refResponse('InternalError')
      }),
      post: op('FamÃ­lias', 'Cadastrar famÃ­lia em Ã¡rea de risco', 'Cria o agregado de moradia, endereÃ§o, construÃ§Ã£o, avaliaÃ§Ã£o de risco, responsÃ¡vel, membros, fotos e animais.', {
        requestBody: body('#/components/schemas/CreateFamilyRequest')
      }, {
        201: json('FamÃ­lia cadastrada.', messageWith('familia', '#/components/schemas/FamilyAggregate', 'FamÃ­lia cadastrada com sucesso')),
        400: refResponse('BadRequest'),
        500: refResponse('InternalError')
      })
    },
    '/familias/sincronizar': {
      post: op('FamÃ­lias', 'Sincronizar cadastros offline', 'Recebe lote de cadastros offline com resultado individual por item, permitindo falhas parciais.', {
        requestBody: body('#/components/schemas/SyncRequest')
      }, {
        200: json('SincronizaÃ§Ã£o concluÃ­da.', { $ref: '#/components/schemas/SyncResponse' }),
        400: refResponse('BadRequest'),
        500: refResponse('InternalError')
      })
    },
    '/familias/sincronizar-operacoes': {
      post: op('FamÃ­lias', 'Sincronizar fila de operacoes offline', 'Recebe fila de operacoes feitas offline, processa cada item individualmente e sinaliza conflitos por versao sem derrubar o lote.', {
        requestBody: body('#/components/schemas/SyncOperationsRequest')
      }, {
        200: json('SincronizaÃ§Ã£o de operaÃ§Ãµes concluÃ­da.', { $ref: '#/components/schemas/SyncOperationsResponse' }),
        400: refResponse('BadRequest'),
        500: refResponse('InternalError')
      })
    },
    '/familias/prioridade': {
      post: op('FamÃ­lias', 'Calcular prioridade de evacuaÃ§Ã£o', 'Calcula prioridade e pontuaÃ§Ã£o sem persistir cadastro.', {
        requestBody: body('#/components/schemas/PriorityRequest')
      }, {
        200: json('Prioridade calculada.', { $ref: '#/components/schemas/PriorityResponse' }),
        500: refResponse('InternalError')
      })
    },
    '/familias/mapa': {
      get: op('FamÃ­lias', 'Listar pontos georreferenciados para mapa', 'Retorna famÃ­lias com coordenadas e alerta cadastros sem localizaÃ§Ã£o.', { parameters: familyFilterParameters }, {
        200: json('Pontos retornados.', { $ref: '#/components/schemas/MapResponse' }),
        400: refResponse('BadRequest'),
        500: refResponse('InternalError')
      })
    },
    '/familias/busca': {
      get: op('FamÃ­lias', 'Buscar famÃ­lias por filtros operacionais', 'Busca famÃ­lias e ordena os resultados por prioridade e pontuaÃ§Ã£o.', { parameters: familyFilterParameters }, {
        200: json('Busca retornada.', { $ref: '#/components/schemas/SearchFamiliesResponse' }),
        400: refResponse('BadRequest'),
        500: refResponse('InternalError')
      })
    },
    '/familias/desatualizadas': {
      get: op('FamÃ­lias', 'Listar cadastros desatualizados', 'Retorna cadastros sem atualizaÃ§Ã£o hÃ¡ mais de 12 meses a partir da data de referÃªncia.', {
        parameters: [query('data_referencia', 'string', 'Data base em formato YYYY-MM-DD. Quando ausente, usa a data atual do servidor.', undefined, undefined, 'date')]
      }, {
        200: json('Cadastros desatualizados retornados.', object({
          total: { type: 'integer', example: 1 },
          referencia: { type: 'string', format: 'date-time' },
          registros: { type: 'array', items: { $ref: '#/components/schemas/FamilyAggregate' } }
        })),
        400: refResponse('BadRequest'),
        500: refResponse('InternalError')
      })
    },
    '/familias/{id}/historico': {
      get: op('FamÃ­lias', 'Consultar histÃ³rico de alteraÃ§Ãµes', 'Retorna histÃ³rico operacional de alteraÃ§Ãµes vinculadas a uma famÃ­lia.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }]
      }, {
        200: json('HistÃ³rico retornado.', object({
          total: { type: 'integer', example: 1 },
          historicoAlteracao: { type: 'array', items: { $ref: '#/components/schemas/HistoryEntry' } }
        })),
        400: refResponse('BadRequest'),
        403: refResponse('Forbidden'),
        404: refResponse('NotFound'),
        500: refResponse('InternalError')
      })
    },
    '/familias/{id}': {
      get: op('FamÃ­lias', 'Consultar famÃ­lia por ID', 'Retorna o agregado completo da famÃ­lia/moradia informada.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }]
      }, {
        200: json('FamÃ­lia encontrada.', object({ familia: { $ref: '#/components/schemas/FamilyAggregate' } })),
        400: refResponse('BadRequest'),
        404: refResponse('NotFound'),
        500: refResponse('InternalError')
      }),
      put: op('FamÃ­lias', 'Atualizar cadastro completo', 'Atualiza partes do agregado de famÃ­lia e registra histÃ³rico por diferenÃ§a antes/depois.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }],
        requestBody: body('#/components/schemas/UpdateFamilyRequest')
      }, {
        200: json('Cadastro atualizado.', messageWithHistory('Cadastro atualizado com sucesso')),
        400: refResponse('BadRequest'),
        403: refResponse('Forbidden'),
        404: refResponse('NotFound'),
        409: refResponse('Conflict'),
        500: refResponse('InternalError')
      })
    },
    '/familias/{id}/saude': {
      post: op('SaÃºde', 'Registrar saÃºde e vulnerabilidades', 'Registra vulnerabilidade de um morador e retorna a famÃ­lia com prioridade atualizada.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }],
        requestBody: body('#/components/schemas/HealthRequest')
      }, {
        201: json('Vulnerabilidade registrada.', object({
          mensagem: { type: 'string', example: 'Vulnerabilidade registrada com sucesso' },
          vulnerabilidade: { $ref: '#/components/schemas/Vulnerability' },
          prioridadeEvacuacao: { type: 'string', enum: priorities, example: 'alta' },
          familia: { $ref: '#/components/schemas/FamilyAggregate' }
        })),
        400: refResponse('BadRequest'),
        404: refResponse('NotFound'),
        500: refResponse('InternalError')
      })
    },
    '/familias/{id}/fotos': {
      post: op('Fotos', 'Adicionar foto ao cadastro', 'Adiciona foto da fachada, entorno, interior, sinal de risco ou outro tipo permitido.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }],
        requestBody: body('#/components/schemas/Photo')
      }, {
        201: json('Foto cadastrada.', messageWith('foto', '#/components/schemas/Photo', 'Foto cadastrada com sucesso')),
        400: refResponse('BadRequest'),
        404: refResponse('NotFound'),
        500: refResponse('InternalError')
      })
    },
    '/familias/{id}/fotos/{fotoId}': {
      delete: op('Fotos', 'Remover foto do cadastro', 'Remove uma foto vinculada Ã  famÃ­lia, respeitando permissÃ£o de ediÃ§Ã£o.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }, { $ref: '#/components/parameters/PhotoId' }]
      }, {
        200: json('Foto removida.', object({
          mensagem: { type: 'string', example: 'Foto removida do cadastro' },
          idFoto: { type: 'string', example: '99' },
          removida: { type: 'boolean', example: true }
        })),
        400: refResponse('BadRequest'),
        403: refResponse('Forbidden'),
        404: refResponse('NotFound'),
        500: refResponse('InternalError')
      })
    },
    '/familias/{id}/animais': {
      post: op('Animais', 'Registrar animais domÃ©sticos', 'Registra animais da famÃ­lia para planejamento de logÃ­stica de resgate.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                oneOf: [
                  object({ animais: { type: 'array', items: { $ref: '#/components/schemas/Animal' } } }, ['animais']),
                  { type: 'array', items: { $ref: '#/components/schemas/Animal' } }
                ]
              }
            }
          }
        }
      }, {
        201: json('Animais cadastrados.', object({
          mensagem: { type: 'string', example: 'Animais cadastrados com sucesso' },
          animais: { type: 'array', items: { $ref: '#/components/schemas/Animal' } }
        })),
        400: refResponse('BadRequest'),
        403: refResponse('Forbidden'),
        404: refResponse('NotFound'),
        500: refResponse('InternalError')
      })
    },
    '/familias/{id}/responsavel': {
      put: op('FamÃ­lias', 'Atualizar responsÃ¡vel familiar', 'Atualiza dados do chefe de famÃ­lia/responsÃ¡vel e registra histÃ³rico da alteraÃ§Ã£o.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }],
        requestBody: body('#/components/schemas/ResponsiblePatch')
      }, {
        200: json('ResponsÃ¡vel atualizado.', messageWithHistory('ResponsÃ¡vel atualizado com sucesso')),
        400: refResponse('BadRequest'),
        403: refResponse('Forbidden'),
        404: refResponse('NotFound'),
        409: refResponse('Conflict'),
        500: refResponse('InternalError')
      })
    },
    '/familias/{id}/residencia': {
      put: op('FamÃ­lias', 'Atualizar residÃªncia', 'Atualiza endereÃ§o, construÃ§Ã£o e avaliaÃ§Ã£o de risco de uma moradia.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }],
        requestBody: body('#/components/schemas/UpdateFamilyRequest')
      }, {
        200: json('ResidÃªncia atualizada.', messageWithHistory('ResidÃªncia atualizada com sucesso')),
        400: refResponse('BadRequest'),
        403: refResponse('Forbidden'),
        404: refResponse('NotFound'),
        409: refResponse('Conflict'),
        500: refResponse('InternalError')
      })
    },
    '/familias/{id}/transferir-moradores': {
      post: op('FamÃ­lias', 'Transferir moradores', 'Transfere moradores de uma moradia para outra, mantendo histÃ³rico de alteraÃ§Ã£o.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }],
        requestBody: body('#/components/schemas/TransferResidentsRequest')
      }, {
        200: json('Moradores transferidos.', object({
          mensagem: { type: 'string', example: 'Moradores transferidos com sucesso' },
          transferencia: { type: 'object' },
          historicoAlteracao: { type: 'array', items: { $ref: '#/components/schemas/HistoryEntry' } }
        })),
        400: refResponse('BadRequest'),
        403: refResponse('Forbidden'),
        404: refResponse('NotFound'),
        500: refResponse('InternalError')
      })
    },
    '/familias/{id}/inativar': {
      put: op('FamÃ­lias', 'Inativar cadastro', 'Inativa a moradia sem excluir permanentemente os dados.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: object({
                idProfissional: { type: 'integer', example: 1 },
                motivoAlteracao: { type: 'string', example: 'FamÃ­lia removida da Ã¡rea de risco' }
              }, ['idProfissional'])
            }
          }
        }
      }, {
        200: json('Cadastro inativado.', messageWithHistory('Cadastro inativado com sucesso')),
        400: refResponse('BadRequest'),
        403: refResponse('Forbidden'),
        404: refResponse('NotFound'),
        409: refResponse('Conflict'),
        500: refResponse('InternalError')
      })
    },
    '/imoveis/{id}/sinais-risco': {
      post: op('ImÃ³veis', 'Registrar sinais de risco do imÃ³vel', 'Registra sinais observados no local e, opcionalmente, uma foto do tipo sinal_risco.', {
        parameters: [{ $ref: '#/components/parameters/FamilyId' }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: object({
                idProfissional: { type: 'integer', example: 1 },
                motivoAlteracao: { type: 'string', example: 'Vistoria em campo' },
                baseVersion: { type: 'integer', minimum: 1, example: 3 },
                base_version: { type: 'integer', minimum: 1, example: 3, description: 'Alias snake_case de baseVersion.' },
                clientMutationId: { type: 'string', example: 'mutacao-local-001' },
                client_mutation_id: { type: 'string', example: 'mutacao-local-001', description: 'Alias snake_case de clientMutationId.' },
                avaliacaoRisco: { $ref: '#/components/schemas/RiskAssessmentPatch' },
                foto: { $ref: '#/components/schemas/Photo' }
              })
            }
          }
        }
      }, {
        201: json('Sinais de risco registrados.', object({
          mensagem: { type: 'string', example: 'Sinais de risco registrados com sucesso' },
          familia: { $ref: '#/components/schemas/FamilyAggregate' }
        })),
        400: refResponse('BadRequest'),
        404: refResponse('NotFound'),
        409: refResponse('Conflict'),
        500: refResponse('InternalError')
      })
    },
    '/relatorios/exportar': {
      get: op('RelatÃ³rios', 'Exportar relatÃ³rio CSV', 'Gera arquivo CSV com famÃ­lias filtradas. DisponÃ­vel para analista e gestor.', { parameters: reportFilterParameters }, {
        200: {
          description: 'CSV gerado.',
          content: {
            'text/csv': {
              schema: { type: 'string', example: '"ID";"ResponsÃ¡vel";"Bairro";"Ãrea de Risco";"Grau de Risco";"Prioridade";"Total de Moradores";"Status"' }
            }
          },
          headers: {
            'Content-Disposition': {
              schema: { type: 'string' },
              description: 'attachment; filename="relatorio-familias-2026.csv"'
            }
          }
        },
        400: refResponse('BadRequest'),
        403: refResponse('Forbidden'),
        500: refResponse('InternalError')
      })
    },
    '/territorios/{id}/resumo': {
      get: op('TerritÃ³rios', 'Resumo de territÃ³rio monitorado', 'Retorna quantidade de pessoas, famÃ­lias e perfis prioritÃ¡rios de um territÃ³rio/setor.', {
        parameters: [{ $ref: '#/components/parameters/TerritoryId' }]
      }, {
        200: json('Resumo retornado.', object({ resumo: { $ref: '#/components/schemas/TerritorySummary' } })),
        500: refResponse('InternalError')
      })
    },
    '/usuarios/permissoes': {
      get: op('UsuÃ¡rios', 'Consultar permissÃµes do perfil', 'Retorna o perfil reconhecido pela API e sua lista de permissÃµes no protÃ³tipo. Quando query e header sÃ£o enviados juntos, a query `perfil` tem precedÃªncia nessa rota.', {
        parameters: [query('perfil', 'string', 'Perfil consultado. TambÃ©m pode ser enviado no header x-user-profile; a query tem precedÃªncia.', userProfiles)]
      }, {
        200: json('PermissÃµes retornadas.', object({
          perfil: { type: 'string', enum: userProfiles, example: 'analista' },
          permissoes: { type: 'array', items: { type: 'string' }, example: ['familias:consultar', 'relatorios:exportar'] }
        }))
      })
    }
  }
} as const;

function op(tag: string, summary: string, description: string, extra: Record<string, unknown>, responses: Record<number, unknown>) {

  // Helper para manter tags, resumo, descriÃ§Ã£o e respostas com o mesmo formato em todas as rotas.

 
  return {
    tags: [tag],
    summary,
    description,
    security: [{ UserProfile: [], ProfessionalId: [] }],
    ...extra,
    responses
  };
}

function object(properties: Record<string, unknown>, required?: string[]) {
  // Cria schema de objeto de forma compacta para reduzir repeticao no documento.
  return {
    type: 'object',
    properties,
    ...(required?.length ? { required } : {})
  };
}

function allOf(ref: string, schema: Record<string, unknown>) {
  // Combina um schema base com campos adicionais, usado em respostas derivadas.
  return {
    allOf: [{ $ref: ref }, schema]
  };
}

function path(name: string, description: string) {
  // Define parametro de caminho reutilizavel.
  return {
    name,
    in: 'path',
    required: true,
    description,
    schema: { type: 'string' }
  };
}

function positiveIntegerPath(name: string, description: string) {

  // Variante para IDs numÃ©ricos positivos usados nas rotas principais.

  return {
    name,
    in: 'path',
    required: true,
    description,
    schema: { type: 'integer', minimum: 1 }
  };
}

function query(name: string, type: string, description: string, values?: string[], minimum?: number, format?: string) {

  // Define parÃ¢metros de query com suporte opcional a enum, mÃ­nimo e formato.

  return {
    name,
    in: 'query',
    required: false,
    description,
    schema: {
      type,
      ...(minimum !== undefined ? { minimum } : {}),
      ...(format ? { format } : {}),
      ...(values ? { enum: values } : {})
    }
  };
}

function body(schemaRef: string) {
  // Monta requestBody JSON apontando para um schema em components.schemas.
  return {
    required: true,
    content: {
      'application/json': {
        schema: { $ref: schemaRef }
      }
    }
  };
}

function json(description: string, schema: Record<string, unknown>) {
  // Resposta JSON padronizada para os endpoints da API.
  return {
    description,
    content: {
      'application/json': {
        schema
      }
    }
  };
}

function html(description: string) {
  // Resposta HTML usada pela interface do Swagger.
  return {
    description,
    content: {
      'text/html': {
        schema: { type: 'string' }
      }
    }
  };
}

function error(statusCode: number, description: string) {
  // Resposta de erro comum, sempre apontando para ErrorResponse.
  return {
    description,
    content: {
      'application/json': {
        schema: {
          $ref: statusCode === 404 && description.includes('Rota') ? '#/components/schemas/NotFoundResponse' : '#/components/schemas/ErrorResponse'
        }
      }
    }
  };
}

function refResponse(name: string) {
  // Atalho para respostas reutilizaveis em components.responses.
  return { $ref: `#/components/responses/${name}` };
}

function messageWith(name: string, ref: string, message: string) {
  // Schema composto por mensagem textual e o objeto principal da operacao.
  return object({
    mensagem: { type: 'string', example: message },
    [name]: { $ref: ref }
  });
}

function messageWithHistory(message: string) {

  // Schema comum para updates que devolvem famÃ­lia e histÃ³rico de alteraÃ§Ã£o.

  return object({
    mensagem: { type: 'string', example: message },
    familia: { $ref: '#/components/schemas/FamilyAggregate' },
    historicoAlteracao: { type: 'array', items: { $ref: '#/components/schemas/HistoryEntry' } }
  });
}
