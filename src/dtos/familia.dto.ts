import {
  AnimalDto,
  AnimalSize,
  AnimalSpecies,
  ConstructionType,
  CreateFamilyDto,
  FamilyFilters,
  HealthDto,
  Kinship,
  MobilityType,
  OccupancyCondition,
  OperationalSituation,
  PhotoDto,
  PhotoType,
  PropertyUse,
  RiskLevel,
  Sex,
  SyncFamiliesDto,
  SyncOperationsDto,
  UpdateFamilyDto
} from '../types/dominio.types';
import { normalizeDisability, normalizeMobility, normalizeVulnerability } from '../utils/prioridade.util';

// Listas de dominio aceitas pela API. Elas evitam valores livres chegando ao service.
const VALID_RISK_LEVELS: RiskLevel[] = ['R1', 'R3', 'R4'];
const VALID_MOBILITY_TYPES: MobilityType[] = ['normal', 'reduzida', 'mobilidade_reduzida', 'acamado'];
const VALID_SEXES: Sex[] = ['masculino', 'feminino', 'nao_informado'];
const VALID_CONSTRUCTION_TYPES: ConstructionType[] = ['alvenaria', 'madeira', 'misto', 'metalica', 'outro'];
const VALID_PROPERTY_USES: PropertyUse[] = ['residencial', 'comercial', 'misto', 'abandonado'];
const VALID_OCCUPANCY_CONDITIONS: OccupancyCondition[] = ['proprio', 'alugado', 'cedido', 'irregular', 'invasao'];
const VALID_KINSHIPS: Kinship[] = [
  'conjuge',
  'filho',
  'filha',
  'pai',
  'mae',
  'irmao',
  'irma',
  'avo',
  'avoa',
  'neto',
  'neta',
  'tio',
  'tia',
  'sobrinho',
  'sobrinha',
  'outro_parente',
  'nao_parente'
];
const VALID_OPERATIONAL_SITUATIONS: OperationalSituation[] = [
  'presente',
  'evacuado',
  'desaparecido',
  'hospitalizado',
  'falecido',
  'transferido'
];
const VALID_PHOTO_TYPES: PhotoType[] = ['fachada', 'entorno', 'interior', 'sinal_risco', 'outro'];
const VALID_ANIMAL_SPECIES: AnimalSpecies[] = ['cao', 'gato', 'ave', 'roedor', 'reptil', 'outro'];
const VALID_ANIMAL_SIZES: AnimalSize[] = ['pequeno', 'medio', 'grande', 'nao_aplicavel'];
const VALID_DISABILITY_TYPES = ['motora', 'visual', 'auditiva', 'intelectual', 'multipla', 'nenhuma'];
const VALID_LISTABLE_DISABILITY_TYPES = ['motora', 'visual', 'auditiva', 'intelectual'];

// Valida o payload completo usado para criar uma familia.
// A ideia e barrar cedo tudo que deixaria o agregado incompleto ou fora do dominio.
export function validateCreateFamilyDto(payload: unknown): string[] {
  const errors: string[] = [];
  const body = payload as Record<string, any> | undefined;

  if (!body || typeof body !== 'object') return ['Body deve ser um objeto JSON'];

  // Validacao mais cedo possivel: evita chegar no repository com agregado incompleto.
  const idProfissional = body.idProfissional ?? body.id_profissional;
  if (idProfissional !== undefined && idProfissional !== null && idProfissional !== '' && !isPositiveInteger(idProfissional)) {
    errors.push('idProfissional deve ser um numero inteiro positivo');
  }

  if (!body.moradia || typeof body.moradia !== 'object') errors.push('moradia e obrigatoria (RN01)');

  if (!body.endereco || typeof body.endereco !== 'object') {
    errors.push('endereco e obrigatorio para iniciar o cadastro (RN01)');
  } else {
    // Ajuste atual: o cadastro minimo exige GPS sincronizado/manual e bairro/regiao.
    if (!hasValidCoordinates(body.endereco.coordenadas)) errors.push('endereco.coordenadas deve ser informado por GPS ou insercao manual');
    if (!body.endereco.bairro) errors.push('endereco.bairro e obrigatorio');
  }

  if (!body.construcao || typeof body.construcao !== 'object') {
    errors.push('construcao e obrigatoria');
  } else {
    // Ajuste atual: somente tipoConstrucao fica obrigatorio; os demais campos recebem padrao seguro antes do banco.
    if (!VALID_CONSTRUCTION_TYPES.includes(body.construcao.tipoConstrucao)) errors.push('construcao.tipoConstrucao invalido');
    if (body.construcao.usoImovel && !VALID_PROPERTY_USES.includes(body.construcao.usoImovel)) errors.push('construcao.usoImovel invalido');
    if (body.construcao.condicaoOcupacao && !VALID_OCCUPANCY_CONDITIONS.includes(body.construcao.condicaoOcupacao)) errors.push('construcao.condicaoOcupacao invalida');
    if (body.construcao.grauRisco && !VALID_RISK_LEVELS.includes(body.construcao.grauRisco)) errors.push('construcao.grauRisco deve ser R1, R3 ou R4 (RN07)');
  }

  validatePerson(body.responsavel, 'responsavel', errors);
  // Ajuste atual: telefone e obrigatorio apenas para o chefe de familia.
  if (!body.responsavel?.telefone) errors.push('responsavel.telefone e obrigatorio');
  validateVulnerability(body.responsavel?.vulnerabilidade, 'responsavel.vulnerabilidade', errors);

  const membros = body.membros ?? body.moradores ?? [];
  if (!Array.isArray(membros)) errors.push('membros deve ser um array');

  (Array.isArray(membros) ? membros : []).forEach((membro, index) => {
    validatePerson(membro, `membros[${index}]`, errors);
    if (membro.parentesco && !VALID_KINSHIPS.includes(membro.parentesco)) errors.push(`membros[${index}].parentesco invalido`);
    if (membro.situacaoOperacional && !VALID_OPERATIONAL_SITUATIONS.includes(membro.situacaoOperacional)) {
      errors.push(`membros[${index}].situacaoOperacional invalida`);
    }
    validateVulnerability(membro.vulnerabilidade, `membros[${index}].vulnerabilidade`, errors);
  });

  const fotos = body.fotos ?? [];
  if (!Array.isArray(fotos)) {
    errors.push('fotos deve ser um array');
  } else {
    fotos.forEach((foto: unknown, index: number) => {
      validatePhotoDto(foto).forEach((error) => errors.push(`fotos[${index}]: ${error}`));
    });
  }

  const animais = body.animais ?? [];
  if (!Array.isArray(animais)) {
    errors.push('animais deve ser um array');
  } else {
    animais.forEach((animal: Record<string, unknown>, index: number) => {
      validateAnimalDto(animal).forEach((error) => errors.push(`animais[${index}]: ${error}`));
    });
  }

  return errors;
}

// Transforma o JSON aceito pela API no formato interno usado pelo service.
// Tambem resolve aliases como moradores/membros e snake_case/camelCase.
export function toCreateFamilyDto(payload: Record<string, any>): CreateFamilyDto {
  // O front pode mandar "moradores"; no service mantemos "membros" como nome de contrato da API.
  const membros = payload.membros ?? payload.moradores ?? [];

  return {
    idProfissional: toOptionalNumber(payload.idProfissional ?? payload.id_profissional),
    operadorNome: payload.operadorNome ?? payload.operador_nome ?? payload.operador?.nome ?? null,
    operadorCpf: payload.operadorCpf ?? payload.operador_cpf ?? payload.operador?.cpf ?? null,
    offlineId: payload.offlineId ?? payload.offline_id,
    moradia: {
      status: payload.moradia?.status ?? 'ativo',
      destinoEvacuacao: payload.moradia?.destinoEvacuacao ?? payload.moradia?.destino_evacuacao ?? null,
      meioRecebimentoAlerta: payload.moradia?.meioRecebimentoAlerta ?? payload.moradia?.meio_recebimento_alerta ?? null,
      possuiVeiculo: payload.moradia?.possuiVeiculo ?? payload.moradia?.possui_veiculo ?? null
    },
    endereco: {
      // Ajuste atual: campos nao obrigatorios recebem padroes para respeitar NOT NULL do banco.
      rua: payload.endereco.rua || 'nao_informado',
      numero: String(payload.endereco.numero || 'S/N'),
      bairro: payload.endereco.bairro,
      complemento: payload.endereco.complemento ?? null,
      cidade: payload.endereco.cidade ?? 'Santo Andre',
      cep: payload.endereco.cep || null,
      pais: payload.endereco.pais || 'Brasil',
      referencia: payload.endereco.referencia ?? null,
      estado: payload.endereco.estado ?? 'SP',
      coordenadas: payload.endereco.coordenadas ?? null,
      localizacaoManual: Boolean(payload.endereco.localizacaoManual ?? payload.endereco.localizacao_manual),
      justificativaLocalizacaoManual: payload.endereco.justificativaLocalizacaoManual ?? payload.endereco.justificativa_localizacao_manual ?? null
    },
    construcao: {
      // Ajuste atual: somente tipoConstrucao vem obrigatorio do front; demais campos seguem defaults persistiveis.
      numeroPavimentos: payload.construcao.numeroPavimentos ?? payload.construcao.numero_pavimentos ?? '1',
      tipoConstrucao: payload.construcao.tipoConstrucao ?? payload.construcao.tipo_construcao,
      tipoConstrucaoOutro: payload.construcao.tipoConstrucaoOutro ?? payload.construcao.tipo_construcao_outro ?? null,
      usoImovel: payload.construcao.usoImovel ?? payload.construcao.uso_imovel ?? 'residencial',
      condicaoOcupacao: payload.construcao.condicaoOcupacao || payload.construcao.condicao_ocupacao || 'proprio',
      tempoResidencia: payload.construcao.tempoResidencia ?? payload.construcao.tempo_residencia ?? null,
      grauRisco: payload.construcao.grauRisco ?? payload.construcao.grau_risco ?? 'R1'
    },
    avaliacaoRisco: {
      // Ajuste atual: areaRisco deixa de ser obrigatoria e usa o bairro como area inicial.
      areaRisco: payload.avaliacaoRisco?.areaRisco ?? payload.avaliacaoRisco?.area_risco ?? payload.moradia?.setorRisco ?? payload.endereco.bairro,
      observacoes: payload.avaliacaoRisco?.observacoes ?? null,
      historicoOcorrencias: payload.avaliacaoRisco?.sinaisRisco ?? payload.avaliacaoRisco?.sinais_risco ?? payload.avaliacaoRisco?.historicoOcorrencias ?? payload.avaliacaoRisco?.historico_ocorrencias ?? null
    },
    responsavel: {
      ...normalizePerson(payload.responsavel),
      nomeSocial: payload.responsavel?.nomeSocial ?? payload.responsavel?.nome_social ?? null,
      apelido: payload.responsavel?.apelido ?? null,
      cpf: payload.responsavel?.cpf ?? null,
      telefone: payload.responsavel?.telefone ?? null,
      email: payload.responsavel?.email ?? null,
      nis: payload.responsavel?.nis ?? null,
      corRaca: payload.responsavel?.corRaca ?? payload.responsavel?.cor_raca ?? null,
      estadoCivil: payload.responsavel?.estadoCivil ?? payload.responsavel?.estado_civil ?? null,
      nomePai: payload.responsavel?.nomePai ?? payload.responsavel?.nome_pai ?? null,
      nomeMae: payload.responsavel?.nomeMae ?? payload.responsavel?.nome_mae ?? null,
      profissao: payload.responsavel?.profissao ?? null,
      tempoResidencia: payload.responsavel?.tempoResidencia ?? payload.responsavel?.tempo_residencia ?? null,
      telefoneEmergencia: payload.responsavel?.telefoneEmergencia ?? payload.responsavel?.telefone_emergencia ?? null,
      vulnerabilidade: normalizeIncomingVulnerability(payload.responsavel?.vulnerabilidade)
    },
    membros: membros.map((membro: Record<string, any>) => ({
      ...normalizePerson(membro),
      parentesco: membro.parentesco,
      parentescoOutro: membro.parentescoOutro ?? membro.parentesco_outro ?? null,
      situacaoOperacional: membro.situacaoOperacional ?? membro.situacao_operacional ?? 'presente',
      vulnerabilidade: normalizeIncomingVulnerability(membro.vulnerabilidade)
    })),
    fotos: (payload.fotos ?? []).map(toPhotoDto),
    animais: (payload.animais ?? []).map(toAnimalDto)
  };
}

// Confere se o lote de sincronizacao offline tem a estrutura minima.
export function validateSyncFamiliesDto(payload: unknown): string[] {
  const body = payload as Record<string, unknown> | undefined;
  if (!body || !Array.isArray(body.cadastros)) return ['cadastros deve ser um array'];
  if (body.cadastros.length === 0) return ['cadastros deve conter pelo menos um item'];
  return [];
}

// Converte cada item do lote offline para o DTO de cadastro comum.
export function toSyncFamiliesDto(payload: Record<string, any>): SyncFamiliesDto {
  return {
    cadastros: payload.cadastros.map((item: Record<string, any>) => toCreateFamilyDto(item))
  };
}

export function validateSyncOperationsDto(payload: unknown): string[] {
  const body = payload as Record<string, unknown> | undefined;
  if (!body || !Array.isArray(body.operacoes)) return ['operacoes deve ser um array'];
  if (body.operacoes.length === 0) return ['operacoes deve conter pelo menos um item'];
  return [];
}

export function toSyncOperationsDto(payload: Record<string, any>): SyncOperationsDto {
  return {
    operacoes: payload.operacoes.map((operacao: Record<string, any>) => ({
      clientMutationId: operacao?.clientMutationId ?? operacao?.client_mutation_id,
      tipo: operacao?.tipo,
      idMoradia: operacao?.idMoradia || operacao?.id_moradia ? String(operacao.idMoradia ?? operacao.id_moradia) : undefined,
      baseVersion: operacao?.baseVersion ? Number(operacao.baseVersion) : operacao?.base_version ? Number(operacao.base_version) : undefined,
      payload: operacao?.payload && typeof operacao.payload === 'object' && !Array.isArray(operacao.payload) ? operacao.payload : {}
    }))
  };
}

// Valida o registro de vulnerabilidade/saude de uma pessoa da familia.
export function validateHealthDto(payload: unknown): string[] {
  const errors: string[] = [];
  const body = payload as Record<string, any> | undefined;

  if (!body || typeof body !== 'object') return ['Body deve ser um objeto JSON'];
  if (!body.pessoaId && !body.pessoa_id && !body.moradorId) errors.push('pessoaId e obrigatorio');
  validateVulnerability(body, 'vulnerabilidade', errors);

  return errors;
}

// Normaliza aliases do payload de saude antes de chamar o service.
export function toHealthDto(payload: Record<string, any>): HealthDto {
  return {
    pessoaId: String(payload.pessoaId ?? payload.pessoa_id ?? payload.moradorId),
    ...normalizeIncomingVulnerability(payload)
  };
}

// Valida foto enviada separadamente ou dentro do cadastro completo.
export function validatePhotoDto(payload: unknown): string[] {
  const errors: string[] = [];
  const body = payload as Record<string, any> | undefined;

  if (!body || typeof body !== 'object') return ['foto deve ser um objeto JSON'];
  if (!VALID_PHOTO_TYPES.includes(body.tipo)) errors.push('tipo de foto invalido');
  if (!body.url) errors.push('url da foto e obrigatoria');

  return errors;
}

// Valida animal enviado em cadastro ou endpoint proprio.
export function validateAnimalDto(payload: unknown): string[] {
  const errors: string[] = [];
  const body = payload as Record<string, any> | undefined;

  if (!body || typeof body !== 'object' || Array.isArray(body)) return ['animal deve ser um objeto JSON'];
  if (!body.especie) {
    errors.push('especie e obrigatoria (RN16)');
  } else if (!VALID_ANIMAL_SPECIES.includes(body.especie)) {
    errors.push('especie invalida');
  }

  const porte = normalizeAnimalSizeAlias(body.porte);
  if (porte !== undefined && porte !== null && !VALID_ANIMAL_SIZES.includes(porte)) {
    errors.push('porte invalido');
  }

  if (body.quantidade !== undefined) {
    const quantidade = Number(body.quantidade);
    if (!Number.isInteger(quantidade) || quantidade <= 0) errors.push('quantidade deve ser um numero inteiro positivo');
  }

  return errors;
}

// Valida filtros de consulta para evitar valores silenciosamente ignorados.
export function validateFamilyFilters(query: Record<string, any>): string[] {
  const errors: string[] = [];

  validatePositiveIntegerQuery(query.pagina, 'pagina', errors);
  validatePositiveIntegerQuery(query.limite, 'limite', errors);
  validateBooleanQuery(query.incluir_inativos ?? query.incluirInativos, 'incluir_inativos', errors);
  validateBooleanQuery(query.gestante, 'gestante', errors);
  validateBooleanQuery(query.lactante, 'lactante', errors);
  validateBooleanQuery(query.crianca, 'crianca', errors);
  validateBooleanQuery(query.idoso, 'idoso', errors);

  const grauRisco = query.grau_risco ?? query.grauRisco;
  if (grauRisco && !VALID_RISK_LEVELS.includes(grauRisco)) errors.push('grau_risco deve ser R1, R3 ou R4');

  if (query.status && !['ativo', 'inativo'].includes(query.status)) {
    errors.push('status deve ser ativo ou inativo');
  }

  const tipoConstrucao = query.tipo_construcao ?? query.tipoConstrucao;
  if (tipoConstrucao && !VALID_CONSTRUCTION_TYPES.includes(tipoConstrucao)) errors.push('tipo_construcao invalido');

  const tipoMobilidade = query.tipo_mobilidade ?? query.tipoMobilidade;
  if (tipoMobilidade && !VALID_MOBILITY_TYPES.includes(tipoMobilidade)) errors.push('tipo_mobilidade invalido');

  const tipoDeficiencia = query.tipo_deficiencia ?? query.tipoDeficiencia;
  if (tipoDeficiencia && !isValidDisabilityValue(tipoDeficiencia)) {
    errors.push('tipo_deficiencia invalido');
  }

  validateDateQuery(query.dataAlteracao ?? query.data_alteracao, 'dataAlteracao', errors);
  validateDateQuery(query.dataInicio ?? query.data_inicio, 'dataInicio', errors);
  validateDateQuery(query.dataFim ?? query.data_fim, 'dataFim', errors);
  validatePositiveIntegerQuery(query.idProfissional ?? query.id_profissional, 'idProfissional', errors);

  if (query.prioridade && !['baixa', 'media', 'alta', 'maxima'].includes(query.prioridade)) {
    errors.push('prioridade deve ser baixa, media, alta ou maxima');
  }

  return errors;
}

// Valida atualizacoes parciais. Diferente do cadastro, aqui nenhum bloco e obrigatorio.
export function validateUpdateFamilyDto(payload: unknown): string[] {
  const errors: string[] = [];
  const body = payload as Record<string, any> | undefined;

  if (!body || typeof body !== 'object' || Array.isArray(body)) return ['Body deve ser um objeto JSON'];

  validatePositiveIntegerBody(body.idProfissional ?? body.id_profissional, 'idProfissional', errors, false);
  validatePositiveIntegerBody(body.baseVersion ?? body.base_version, 'baseVersion', errors, false);
  validateHousingPatch(body.moradia, 'moradia', errors);
  validateAddressPatch(body.endereco, 'endereco', errors);
  validateConstructionPatch(body.construcao, 'construcao', errors);
  validateRiskAssessmentPatch(body.avaliacaoRisco ?? body.avaliacao_risco, 'avaliacaoRisco', errors);
  validatePersonPatch(body.responsavel, 'responsavel', errors);

  const membros = body.membros ?? body.moradores;
  if (membros !== undefined) {
    if (!Array.isArray(membros)) {
      errors.push('membros deve ser um array');
    } else {
      membros.forEach((membro, index) => {
        if (!membro || typeof membro !== 'object' || Array.isArray(membro)) {
          errors.push(`membros[${index}] deve ser um objeto`);
          return;
        }
        validatePersonPatch(membro, `membros[${index}]`, errors);
        if (membro.parentesco && !VALID_KINSHIPS.includes(membro.parentesco)) errors.push(`membros[${index}].parentesco invalido`);
        const situacaoOperacional = membro.situacaoOperacional ?? membro.situacao_operacional;
        if (situacaoOperacional && !VALID_OPERATIONAL_SITUATIONS.includes(situacaoOperacional)) {
          errors.push(`membros[${index}].situacaoOperacional invalida`);
        }
      });
    }
  }

  return errors;
}

// Converte o payload de foto para o formato interno.
export function toPhotoDto(payload: Record<string, any>): PhotoDto {
  return {
    tipo: payload.tipo,
    url: payload.url,
    nomeArquivo: payload.nomeArquivo ?? payload.nome_arquivo ?? null,
    anexadaEm: payload.anexadaEm ?? payload.anexada_em ?? null
  };
}

// Converte animal para o formato interno e aplica quantidade padrao 1.
export function toAnimalDto(payload: Record<string, any>): AnimalDto {
  return {
    especie: payload.especie,
    // Ajuste atual: aceita a grafia antiga do frontend e persiste no valor aceito pelo banco.
    porte: normalizeAnimalSizeAlias(payload.porte) ?? null,
    quantidade: Number(payload.quantidade ?? 1),
    observacoes: payload.observacoes ?? null,
    fotos: Array.isArray(payload.fotos) ? payload.fotos : []
  };
}

// Converte query string em filtros tipados usados por repository/service.
export function toFamilyFilters(query: Record<string, any>): FamilyFilters {
  // Query string chega como texto; aqui nasce o contrato tipado usado no service.
  return {
    pagina: query.pagina ? Number(query.pagina) : undefined,
    limite: query.limite ? Number(query.limite) : undefined,
    incluirInativos: query.incluir_inativos === 'true' || query.incluirInativos === 'true',
    nome: query.nome,
    bairro: query.bairro,
    areaRisco: query.area_risco ?? query.areaRisco,
    setorRisco: query.setor_risco ?? query.setorRisco,
    grauRisco: query.grau_risco ?? query.grauRisco,
    tipoConstrucao: query.tipo_construcao ?? query.tipoConstrucao,
    vulnerabilidade: query.vulnerabilidade,
    tipoMobilidade: query.tipo_mobilidade ?? query.tipoMobilidade,
    tipoDeficiencia: query.tipo_deficiencia ?? query.tipoDeficiencia,
    gestante: query.gestante === undefined ? undefined : query.gestante === 'true',
    lactante: query.lactante === undefined ? undefined : query.lactante === 'true',
    crianca: query.crianca === undefined ? undefined : query.crianca === 'true',
    idoso: query.idoso === undefined ? undefined : query.idoso === 'true',
    chefeFamilia: query.chefe_familia ?? query.chefeFamilia,
    dataAlteracao: query.data_alteracao ?? query.dataAlteracao,
    dataInicio: query.data_inicio ?? query.dataInicio,
    dataFim: query.data_fim ?? query.dataFim,
    idProfissional: query.idProfissional || query.id_profissional ? Number(query.idProfissional ?? query.id_profissional) : undefined,
    status: query.status,
    prioridade: query.prioridade
  };
}

// Converte body de atualizacao para o DTO parcial usado pelos services.
export function toUpdateFamilyDto(payload: Record<string, any>): UpdateFamilyDto {
  return {
    idProfissional: toOptionalNumber(payload.idProfissional ?? payload.id_profissional),
    operadorNome: payload.operadorNome ?? payload.operador_nome ?? payload.operador?.nome ?? null,
    operadorCpf: payload.operadorCpf ?? payload.operador_cpf ?? payload.operador?.cpf ?? null,
    motivoAlteracao: payload.motivoAlteracao ?? payload.motivo_alteracao,
    baseVersion: payload.baseVersion ? Number(payload.baseVersion) : payload.base_version ? Number(payload.base_version) : undefined,
    clientMutationId: payload.clientMutationId ?? payload.client_mutation_id,
    moradia: payload.moradia,
    endereco: payload.endereco,
    construcao: payload.construcao,
    avaliacaoRisco: normalizeRiskAssessmentPatch(payload.avaliacaoRisco ?? payload.avaliacao_risco),
    responsavel: payload.responsavel ? normalizePersonPatch(payload.responsavel) : undefined,
    membros: Array.isArray(payload.membros ?? payload.moradores)
      ? (payload.membros ?? payload.moradores).map(normalizePersonPatch)
      : undefined,
    fotos: Array.isArray(payload.fotos) ? payload.fotos.map(toPhotoDto) : undefined,
    animais: Array.isArray(payload.animais) ? payload.animais.map(toAnimalDto) : undefined
  };
}

// Regras minimas de pessoa para cadastro inicial.
function validatePerson(person: Record<string, any> | undefined, path: string, errors: string[]) {
  // Pessoa tem campos minimos comuns a responsavel e membros.
  if (!person || typeof person !== 'object') {
    errors.push(`${path} e obrigatorio`);
    return;
  }

  if (!person.nomeCompleto && !person.nome_completo) errors.push(`${path}.nomeCompleto e obrigatorio`);
  if (!person.dataNascimento && !person.data_nascimento) errors.push(`${path}.dataNascimento e obrigatorio`);
  const sexo = person.sexo;
  if (!VALID_SEXES.includes(sexo)) errors.push(`${path}.sexo deve ser masculino, feminino ou nao_informado`);
}

// Regras de vulnerabilidade comuns a cadastro, saude e atualizacao.
function validateVulnerability(vulnerability: Record<string, any> | undefined, path: string, errors: string[]) {
  // Gestante e lactante precisam de periodo para apoiar priorizacao e atendimento.
  if (!vulnerability) return;

  const mobility = vulnerability.tipoMobilidade ?? vulnerability.tipo_mobilidade;
  if (mobility && !VALID_MOBILITY_TYPES.includes(mobility)) errors.push(`${path}.tipoMobilidade invalido`);

  const disability = vulnerability.tipoDeficiencia ?? vulnerability.tipo_deficiencia;
  if (disability && !isValidDisabilityValue(disability)) {
    errors.push(`${path}.tipoDeficiencia invalido`);
  }

  const gestante = vulnerability.gestante === true;
  const periodoGestacional = vulnerability.periodoGestacional ?? vulnerability.periodo_gestacional;
  if (gestante && !periodoGestacional) errors.push(`${path}.periodoGestacional e obrigatorio quando gestante=true (RN11)`);

  const lactante = vulnerability.lactante === true;
  const periodoAmamentacao = vulnerability.periodoAmamentacao ?? vulnerability.periodo_amamentacao;
  if (lactante && !periodoAmamentacao) errors.push(`${path}.periodoAmamentacao e obrigatorio quando lactante=true (RN11)`);
}

// Valida somente os campos de moradia que podem aparecer em uma atualizacao parcial.
function validateHousingPatch(value: unknown, path: string, errors: string[]) {
  if (value === undefined) return;
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    errors.push(`${path} deve ser um objeto`);
    return;
  }

  const housing = value as Record<string, any>;
  if (housing.status && !['ativo', 'inativo'].includes(housing.status)) errors.push(`${path}.status invalido`);
}

// Valida endereco parcial, incluindo coordenadas e regra de justificativa para localizacao manual.
function validateAddressPatch(value: unknown, path: string, errors: string[]) {
  if (value === undefined) return;
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    errors.push(`${path} deve ser um objeto`);
    return;
  }

  const address = value as Record<string, any>;
  ['rua', 'numero', 'bairro', 'cidade', 'estado'].forEach((field) => {
    if (address[field] !== undefined && !address[field]) errors.push(`${path}.${field} nao pode ser vazio`);
  });

  const coordenadas = address.coordenadas;
  if (coordenadas !== undefined && coordenadas !== null) {
    if (typeof coordenadas !== 'object' || Array.isArray(coordenadas)) {
      errors.push(`${path}.coordenadas deve ser um objeto`);
    } else {
      if (typeof coordenadas.latitude !== 'number') errors.push(`${path}.coordenadas.latitude deve ser numero`);
      if (typeof coordenadas.longitude !== 'number') errors.push(`${path}.coordenadas.longitude deve ser numero`);
    }
  }

  const localizacaoManual = address.localizacaoManual ?? address.localizacao_manual;
  const justificativa = address.justificativaLocalizacaoManual ?? address.justificativa_localizacao_manual;
  if (localizacaoManual !== undefined && typeof localizacaoManual !== 'boolean') errors.push(`${path}.localizacaoManual deve ser booleano`);
  if (localizacaoManual === true && !justificativa) {
    errors.push(`${path}.justificativaLocalizacaoManual e obrigatoria quando localizacaoManual=true (RN14)`);
  }
}

// Valida campos construtivos sem exigir todos os campos do cadastro inicial.
function validateConstructionPatch(value: unknown, path: string, errors: string[]) {
  if (value === undefined) return;
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    errors.push(`${path} deve ser um objeto`);
    return;
  }

  const construction = value as Record<string, any>;
  const numeroPavimentos = construction.numeroPavimentos ?? construction.numero_pavimentos;
  if (numeroPavimentos !== undefined && !numeroPavimentos) errors.push(`${path}.numeroPavimentos nao pode ser vazio`);

  const tipoConstrucao = construction.tipoConstrucao ?? construction.tipo_construcao;
  if (tipoConstrucao && !VALID_CONSTRUCTION_TYPES.includes(tipoConstrucao)) errors.push(`${path}.tipoConstrucao invalido`);

  const usoImovel = construction.usoImovel ?? construction.uso_imovel;
  if (usoImovel && !VALID_PROPERTY_USES.includes(usoImovel)) errors.push(`${path}.usoImovel invalido`);

  const condicaoOcupacao = construction.condicaoOcupacao ?? construction.condicao_ocupacao;
  if (condicaoOcupacao && !VALID_OCCUPANCY_CONDITIONS.includes(condicaoOcupacao)) errors.push(`${path}.condicaoOcupacao invalida`);

  const grauRisco = construction.grauRisco ?? construction.grau_risco;
  if (grauRisco && !VALID_RISK_LEVELS.includes(grauRisco)) errors.push(`${path}.grauRisco deve ser R1, R3 ou R4 (RN07)`);
}

// Valida a avaliacao de risco parcial usada em updates e sinais de risco.
function validateRiskAssessmentPatch(value: unknown, path: string, errors: string[]) {
  if (value === undefined) return;
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    errors.push(`${path} deve ser um objeto`);
    return;
  }

  const riskAssessment = value as Record<string, any>;
  const areaRisco = riskAssessment.areaRisco ?? riskAssessment.area_risco;
  if (areaRisco !== undefined && !areaRisco) errors.push(`${path}.areaRisco nao pode ser vazio`);
}

// Valida pessoa em atualizacao parcial: campos ausentes sao permitidos, valores invalidos nao.
function validatePersonPatch(value: unknown, path: string, errors: string[]) {
  if (value === undefined) return;
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    errors.push(`${path} deve ser um objeto`);
    return;
  }

  const person = value as Record<string, any>;
  const nomeCompleto = person.nomeCompleto ?? person.nome_completo;
  if (nomeCompleto !== undefined && !nomeCompleto) errors.push(`${path}.nomeCompleto nao pode ser vazio`);

  const dataNascimento = person.dataNascimento ?? person.data_nascimento;
  if (dataNascimento !== undefined && !dataNascimento) errors.push(`${path}.dataNascimento nao pode ser vazio`);

  if (person.sexo !== undefined && !VALID_SEXES.includes(person.sexo)) {
    errors.push(`${path}.sexo deve ser masculino, feminino ou nao_informado`);
  }

  validateVulnerability(person.vulnerabilidade, `${path}.vulnerabilidade`, errors);
}

// Ajuda para validar numeros positivos vindos como string na query.
function validatePositiveIntegerQuery(value: unknown, field: string, errors: string[]) {
  if (value === undefined) return;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) errors.push(`${field} deve ser um numero inteiro positivo`);
}

// Ajuda para validar ids numericos no body quando eles forem enviados.
function validatePositiveIntegerBody(value: unknown, field: string, errors: string[], required: boolean) {
  if (value === undefined || value === null || value === '') {
    if (required) errors.push(`${field} deve ser um numero inteiro positivo`);
    return;
  }

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) errors.push(`${field} deve ser um numero inteiro positivo`);
}

function toOptionalNumber(value: unknown): number | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

// Ajuda para booleanos de query, que chegam como texto em HTTP.
function validateBooleanQuery(value: unknown, field: string, errors: string[]) {
  if (value === undefined) return;
  if (value !== 'true' && value !== 'false') errors.push(`${field} deve ser true ou false`);
}

function validateDateQuery(value: unknown, field: string, errors: string[]) {
  if (value === undefined) return;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(new Date(`${value}T00:00:00.000Z`).getTime())) {
    errors.push(`${field} deve estar no formato YYYY-MM-DD`);
  }
}

function isValidDisabilityValue(value: unknown): boolean {
  const normalized = normalizeDisability(String(value ?? ''));
  if (VALID_DISABILITY_TYPES.includes(normalized)) return true;

  const values = normalized
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  return values.length > 0 && values.every((item) => VALID_LISTABLE_DISABILITY_TYPES.includes(item));
}

// Normaliza os campos basicos de pessoa para nomes usados internamente.
function normalizePerson(person: Record<string, any>) {
  return {
    id: person?.id ? String(person.id) : undefined,
    nomeCompleto: person.nomeCompleto ?? person.nome_completo,
    nomeSocial: person.nomeSocial ?? person.nome_social ?? null,
    apelido: person.apelido ?? null,
    cpf: person.cpf ?? null,
    dataNascimento: person.dataNascimento ?? person.data_nascimento,
    sexo: person.sexo,
    renda: person.renda === '' ? null : person.renda ?? null,
    escolaridade: person.escolaridade ?? null,
    statusVida: person.statusVida ?? person.status_vida ?? 'ativo'
  };
}

function normalizePersonPatch(person: Record<string, any>) {
  return {
    ...person,
    id: person.id ? String(person.id) : undefined,
    nomeCompleto: person.nomeCompleto ?? person.nome_completo,
    dataNascimento: person.dataNascimento ?? person.data_nascimento,
    statusVida: person.statusVida ?? person.status_vida,
    nomeSocial: person.nomeSocial ?? person.nome_social,
    corRaca: person.corRaca ?? person.cor_raca,
    estadoCivil: person.estadoCivil ?? person.estado_civil,
    nomePai: person.nomePai ?? person.nome_pai,
    nomeMae: person.nomeMae ?? person.nome_mae,
    tempoResidencia: person.tempoResidencia ?? person.tempo_residencia,
    telefoneEmergencia: person.telefoneEmergencia ?? person.telefone_emergencia,
    situacaoOperacional: person.situacaoOperacional ?? person.situacao_operacional,
    parentescoOutro: person.parentescoOutro ?? person.parentesco_outro,
    vulnerabilidade: person.vulnerabilidade ? normalizeIncomingVulnerability(person.vulnerabilidade) : undefined
  };
}

function normalizeRiskAssessmentPatch(value?: Record<string, any>) {
  if (!value || typeof value !== 'object') return undefined;
  return {
    ...value,
    historicoOcorrencias: value.sinaisRisco ?? value.sinais_risco ?? value.historicoOcorrencias ?? value.historico_ocorrencias
  };
}

// Normaliza vulnerabilidade e aplica os defaults de mobilidade usados na prioridade.
function normalizeIncomingVulnerability(value?: Record<string, any>) {
  // Mantem compatibilidade com camelCase e snake_case nos payloads do front.
  return normalizeVulnerability({
    tipoMobilidade: normalizeMobility(value?.tipoMobilidade ?? value?.tipo_mobilidade),
    tipoDeficiencia: normalizeDisability(value?.tipoDeficiencia ?? value?.tipo_deficiencia),
    observacao: value?.observacao ?? value?.observacoes ?? value?.doencasCronicas,
    necessitaMedicacao: value?.necessitaMedicacao ?? value?.necessita_medicacao,
    medicacao: value?.medicacao,
    gestante: value?.gestante,
    periodoGestacional: value?.periodoGestacional ?? value?.periodo_gestacional,
    lactante: value?.lactante,
    periodoAmamentacao: value?.periodoAmamentacao ?? value?.periodo_amamentacao
  });
}

// Pequeno helper para garantir inteiros positivos, usado em validacoes de cadastro.
function isPositiveInteger(value: unknown): boolean {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0;
}

function hasValidCoordinates(value: unknown): boolean {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const coordinates = value as Record<string, unknown>;
  return typeof coordinates.latitude === 'number'
    && typeof coordinates.longitude === 'number'
    && Number.isFinite(coordinates.latitude)
    && Number.isFinite(coordinates.longitude);
}

function normalizeAnimalSizeAlias(value: unknown): AnimalSize | undefined | null {
  if (value === 'nao_se_aplica') return 'nao_aplicavel';
  return value as AnimalSize | undefined | null;
}
