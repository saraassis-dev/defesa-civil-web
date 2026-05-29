import {
  AnimalDto,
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
  UpdateFamilyDto
} from '../types/dominio.types';
import { normalizeMobility, normalizeVulnerability } from '../utils/prioridade.util';

// Listas de dominio aceitas pela API. Elas evitam valores livres chegando ao service.
const VALID_RISK_LEVELS: RiskLevel[] = ['R1', 'R2', 'R3', 'R4'];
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

export function validateCreateFamilyDto(payload: unknown): string[] {
  const errors: string[] = [];
  const body = payload as Record<string, any> | undefined;

  if (!body || typeof body !== 'object') return ['Body deve ser um objeto JSON'];

  // Validacao mais cedo possivel: evita chegar no repository com agregado incompleto.
  const idProfissional = body.idProfissional ?? body.id_profissional;
  if (!isPositiveInteger(idProfissional)) errors.push('idProfissional deve ser um numero inteiro positivo');

  if (!body.moradia || typeof body.moradia !== 'object') errors.push('moradia e obrigatoria (RN01)');

  if (!body.endereco || typeof body.endereco !== 'object') {
    errors.push('endereco e obrigatorio para iniciar o cadastro (RN01)');
  } else {
    if (!body.endereco.rua) errors.push('endereco.rua e obrigatorio');
    if (!body.endereco.numero) errors.push('endereco.numero e obrigatorio');
    if (!body.endereco.bairro) errors.push('endereco.bairro e obrigatorio');
    if (body.endereco.localizacaoManual === true && !body.endereco.justificativaLocalizacaoManual) {
      errors.push('endereco.justificativaLocalizacaoManual e obrigatoria quando localizacaoManual=true (RN14)');
    }
  }

  if (!body.construcao || typeof body.construcao !== 'object') {
    errors.push('construcao e obrigatoria');
  } else {
    if (!body.construcao.numeroPavimentos) errors.push('construcao.numeroPavimentos e obrigatorio');
    if (!VALID_CONSTRUCTION_TYPES.includes(body.construcao.tipoConstrucao)) errors.push('construcao.tipoConstrucao invalido');
    if (!VALID_PROPERTY_USES.includes(body.construcao.usoImovel)) errors.push('construcao.usoImovel invalido');
    if (!VALID_OCCUPANCY_CONDITIONS.includes(body.construcao.condicaoOcupacao)) errors.push('construcao.condicaoOcupacao invalida');
    if (!VALID_RISK_LEVELS.includes(body.construcao.grauRisco)) errors.push('construcao.grauRisco deve ser R1, R2, R3 ou R4 (RN07)');
  }

  const areaRisco = body.avaliacaoRisco?.areaRisco ?? body.avaliacao_risco?.area_risco ?? body.moradia?.setorRisco;
  if (!areaRisco) errors.push('avaliacaoRisco.areaRisco e obrigatorio');

  validatePerson(body.responsavel, 'responsavel', errors);
  validateVulnerability(body.responsavel?.vulnerabilidade, 'responsavel.vulnerabilidade', errors);

  const membros = body.membros ?? body.moradores ?? [];
  if (!Array.isArray(membros)) errors.push('membros deve ser um array');

  (Array.isArray(membros) ? membros : []).forEach((membro, index) => {
    validatePerson(membro, `membros[${index}]`, errors);
    if (!membro.parentesco) errors.push(`membros[${index}].parentesco e obrigatorio (RN12)`);
    if (membro.parentesco && !VALID_KINSHIPS.includes(membro.parentesco)) errors.push(`membros[${index}].parentesco invalido`);
    if (membro.situacaoOperacional && !VALID_OPERATIONAL_SITUATIONS.includes(membro.situacaoOperacional)) {
      errors.push(`membros[${index}].situacaoOperacional invalida`);
    }
    validateVulnerability(membro.vulnerabilidade, `membros[${index}].vulnerabilidade`, errors);
  });

  (body.fotos ?? []).forEach((foto: unknown, index: number) => {
    validatePhotoDto(foto).forEach((error) => errors.push(`fotos[${index}]: ${error}`));
  });

  (body.animais ?? []).forEach((animal: Record<string, unknown>, index: number) => {
    if (!animal?.especie) errors.push(`animais[${index}].especie e obrigatoria (RN16)`);
  });

  return errors;
}

export function toCreateFamilyDto(payload: Record<string, any>): CreateFamilyDto {
  // O front pode mandar "moradores"; no service mantemos "membros" como nome de contrato da API.
  const membros = payload.membros ?? payload.moradores ?? [];

  return {
    idProfissional: Number(payload.idProfissional ?? payload.id_profissional),
    offlineId: payload.offlineId ?? payload.offline_id,
    moradia: {
      status: payload.moradia?.status ?? 'ativo',
      destinoEvacuacao: payload.moradia?.destinoEvacuacao ?? payload.moradia?.destino_evacuacao ?? null,
      meioRecebimentoAlerta: payload.moradia?.meioRecebimentoAlerta ?? payload.moradia?.meio_recebimento_alerta ?? null
    },
    endereco: {
      rua: payload.endereco.rua,
      numero: String(payload.endereco.numero),
      bairro: payload.endereco.bairro,
      complemento: payload.endereco.complemento ?? null,
      cidade: payload.endereco.cidade ?? 'Santo Andre',
      cep: payload.endereco.cep ?? null,
      referencia: payload.endereco.referencia ?? null,
      estado: payload.endereco.estado ?? 'SP',
      coordenadas: payload.endereco.coordenadas ?? null,
      localizacaoManual: Boolean(payload.endereco.localizacaoManual ?? payload.endereco.localizacao_manual),
      justificativaLocalizacaoManual: payload.endereco.justificativaLocalizacaoManual ?? payload.endereco.justificativa_localizacao_manual ?? null
    },
    construcao: {
      numeroPavimentos: payload.construcao.numeroPavimentos ?? payload.construcao.numero_pavimentos,
      tipoConstrucao: payload.construcao.tipoConstrucao ?? payload.construcao.tipo_construcao,
      usoImovel: payload.construcao.usoImovel ?? payload.construcao.uso_imovel,
      condicaoOcupacao: payload.construcao.condicaoOcupacao ?? payload.construcao.condicao_ocupacao,
      tempoResidencia: payload.construcao.tempoResidencia ?? payload.construcao.tempo_residencia ?? null,
      grauRisco: payload.construcao.grauRisco ?? payload.construcao.grau_risco
    },
    avaliacaoRisco: {
      areaRisco: payload.avaliacaoRisco?.areaRisco ?? payload.avaliacaoRisco?.area_risco ?? payload.moradia?.setorRisco,
      observacoes: payload.avaliacaoRisco?.observacoes ?? null,
      historicoOcorrencias: payload.avaliacaoRisco?.historicoOcorrencias ?? payload.avaliacaoRisco?.historico_ocorrencias ?? null
    },
    responsavel: {
      ...normalizePerson(payload.responsavel),
      nomeSocial: payload.responsavel?.nomeSocial ?? payload.responsavel?.nome_social ?? null,
      cpf: payload.responsavel?.cpf ?? null,
      rg: payload.responsavel?.rg ?? null,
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
      situacaoOperacional: membro.situacaoOperacional ?? membro.situacao_operacional ?? 'presente',
      vulnerabilidade: normalizeIncomingVulnerability(membro.vulnerabilidade)
    })),
    fotos: (payload.fotos ?? []).map(toPhotoDto),
    animais: (payload.animais ?? []).map(toAnimalDto)
  };
}

export function validateSyncFamiliesDto(payload: unknown): string[] {
  const body = payload as Record<string, unknown> | undefined;
  if (!body || !Array.isArray(body.cadastros)) return ['cadastros deve ser um array'];
  if (body.cadastros.length === 0) return ['cadastros deve conter pelo menos um item'];
  return [];
}

export function toSyncFamiliesDto(payload: Record<string, any>): SyncFamiliesDto {
  return {
    cadastros: payload.cadastros.map((item: Record<string, any>) => toCreateFamilyDto(item))
  };
}

export function validateHealthDto(payload: unknown): string[] {
  const errors: string[] = [];
  const body = payload as Record<string, any> | undefined;

  if (!body || typeof body !== 'object') return ['Body deve ser um objeto JSON'];
  if (!body.pessoaId && !body.pessoa_id && !body.moradorId) errors.push('pessoaId e obrigatorio');
  validateVulnerability(body, 'vulnerabilidade', errors);

  return errors;
}

export function toHealthDto(payload: Record<string, any>): HealthDto {
  return {
    pessoaId: String(payload.pessoaId ?? payload.pessoa_id ?? payload.moradorId),
    ...normalizeIncomingVulnerability(payload)
  };
}

export function validatePhotoDto(payload: unknown): string[] {
  const errors: string[] = [];
  const body = payload as Record<string, any> | undefined;

  if (!body || typeof body !== 'object') return ['foto deve ser um objeto JSON'];
  if (!VALID_PHOTO_TYPES.includes(body.tipo)) errors.push('tipo de foto invalido');
  if (!body.url) errors.push('url da foto e obrigatoria');

  return errors;
}

export function toPhotoDto(payload: Record<string, any>): PhotoDto {
  return {
    tipo: payload.tipo,
    url: payload.url
  };
}

export function toAnimalDto(payload: Record<string, any>): AnimalDto {
  return {
    especie: payload.especie,
    porte: payload.porte ?? null,
    quantidade: Number(payload.quantidade || 1),
    observacoes: payload.observacoes ?? null
  };
}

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
    vulnerabilidade: query.vulnerabilidade,
    tipoMobilidade: query.tipo_mobilidade ?? query.tipoMobilidade,
    tipoDeficiencia: query.tipo_deficiencia ?? query.tipoDeficiencia,
    gestante: query.gestante === undefined ? undefined : query.gestante === 'true',
    lactante: query.lactante === undefined ? undefined : query.lactante === 'true',
    prioridade: query.prioridade
  };
}

export function toUpdateFamilyDto(payload: Record<string, any>): UpdateFamilyDto {
  return {
    idProfissional: payload.idProfissional ? Number(payload.idProfissional) : payload.id_profissional ? Number(payload.id_profissional) : undefined,
    motivoAlteracao: payload.motivoAlteracao ?? payload.motivo_alteracao,
    moradia: payload.moradia,
    endereco: payload.endereco,
    construcao: payload.construcao,
    avaliacaoRisco: payload.avaliacaoRisco ?? payload.avaliacao_risco,
    responsavel: payload.responsavel,
    membros: payload.membros ?? payload.moradores
  };
}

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

function validateVulnerability(vulnerability: Record<string, any> | undefined, path: string, errors: string[]) {
  // Gestante e lactante precisam de periodo para apoiar priorizacao e atendimento.
  if (!vulnerability) return;

  const mobility = vulnerability.tipoMobilidade ?? vulnerability.tipo_mobilidade;
  if (mobility && !VALID_MOBILITY_TYPES.includes(mobility)) errors.push(`${path}.tipoMobilidade invalido`);

  const gestante = vulnerability.gestante === true;
  const periodoGestacional = vulnerability.periodoGestacional ?? vulnerability.periodo_gestacional;
  if (gestante && !periodoGestacional) errors.push(`${path}.periodoGestacional e obrigatorio quando gestante=true (RN11)`);

  const lactante = vulnerability.lactante === true;
  const periodoAmamentacao = vulnerability.periodoAmamentacao ?? vulnerability.periodo_amamentacao;
  if (lactante && !periodoAmamentacao) errors.push(`${path}.periodoAmamentacao e obrigatorio quando lactante=true (RN11)`);
}

function normalizePerson(person: Record<string, any>) {
  return {
    id: person?.id ? String(person.id) : undefined,
    nomeCompleto: person.nomeCompleto ?? person.nome_completo,
    dataNascimento: person.dataNascimento ?? person.data_nascimento,
    sexo: person.sexo,
    renda: person.renda ?? null,
    escolaridade: person.escolaridade ?? null,
    statusVida: person.statusVida ?? person.status_vida ?? 'ativo'
  };
}

function normalizeIncomingVulnerability(value?: Record<string, any>) {
  // Mantem compatibilidade com camelCase e snake_case nos payloads do front.
  return normalizeVulnerability({
    tipoMobilidade: normalizeMobility(value?.tipoMobilidade ?? value?.tipo_mobilidade),
    tipoDeficiencia: value?.tipoDeficiencia ?? value?.tipo_deficiencia,
    observacao: value?.observacao,
    necessitaMedicacao: value?.necessitaMedicacao ?? value?.necessita_medicacao,
    medicacao: value?.medicacao,
    gestante: value?.gestante,
    periodoGestacional: value?.periodoGestacional ?? value?.periodo_gestacional,
    lactante: value?.lactante,
    periodoAmamentacao: value?.periodoAmamentacao ?? value?.periodo_amamentacao
  });
}

function isPositiveInteger(value: unknown): boolean {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0;
}
