import {
  ConstructionType,
  FamilyPayload,
  HealthDto,
  HealthPayload,
  Kinship,
  MobilityType,
  OccupancyCondition,
  OperationalSituation,
  PropertyUse,
  RiskLevel,
  Sex,
  SyncPayload
} from '../types/family.types';
import { normalizeFamilyPayload, normalizeMobility } from '../models/family.model';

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
  'falecido'
];

export function validateCreateFamilyDto(payload: unknown): string[] {
  const errors: string[] = [];
  const body = payload as FamilyPayload | undefined;

  if (!body || typeof body !== 'object') return ['Body deve ser um objeto JSON'];

  const idProfissional = body.idProfissional ?? body.id_profissional;
  if (!idProfissional) {
    errors.push('idProfissional e obrigatorio');
  } else if (!Number.isInteger(Number(idProfissional)) || Number(idProfissional) <= 0) {
    errors.push('idProfissional deve ser um numero inteiro positivo');
  }
  if (!body.responsavel?.nomeCompleto) errors.push('responsavel.nomeCompleto e obrigatorio');
  if (!body.responsavel?.dataNascimento) errors.push('responsavel.dataNascimento e obrigatorio');
  if (!body.responsavel?.sexo) errors.push('responsavel.sexo e obrigatorio');
  if (body.responsavel?.sexo && !VALID_SEXES.includes(body.responsavel.sexo)) {
    errors.push('responsavel.sexo deve ser masculino, feminino ou nao_informado');
  }

  if (!body.moradia || typeof body.moradia !== 'object') errors.push('moradia e obrigatoria (RN01)');

  if (!body.endereco || typeof body.endereco !== 'object') {
    errors.push('endereco e obrigatorio para cadastro georreferenciado');
  } else {
    if (!body.endereco.rua) errors.push('endereco.rua e obrigatorio');
    if (!body.endereco.numero) errors.push('endereco.numero e obrigatorio');
    if (!body.endereco.bairro) errors.push('endereco.bairro e obrigatorio');
  }

  if (!body.construcao || typeof body.construcao !== 'object') {
    errors.push('construcao e obrigatoria');
  } else {
    if (!body.construcao.numeroPavimentos) errors.push('construcao.numeroPavimentos e obrigatorio');
    if (!body.construcao.tipoConstrucao) errors.push('construcao.tipoConstrucao e obrigatorio');
    if (!body.construcao.usoImovel) errors.push('construcao.usoImovel e obrigatorio');
    if (!body.construcao.condicaoOcupacao) errors.push('construcao.condicaoOcupacao e obrigatorio');
    if (!body.construcao.grauRisco) errors.push('construcao.grauRisco e obrigatorio');

    if (body.construcao.tipoConstrucao && !VALID_CONSTRUCTION_TYPES.includes(body.construcao.tipoConstrucao)) {
      errors.push('construcao.tipoConstrucao invalido');
    }
    if (body.construcao.usoImovel && !VALID_PROPERTY_USES.includes(body.construcao.usoImovel)) {
      errors.push('construcao.usoImovel invalido');
    }
    if (body.construcao.condicaoOcupacao && !VALID_OCCUPANCY_CONDITIONS.includes(body.construcao.condicaoOcupacao)) {
      errors.push('construcao.condicaoOcupacao invalida');
    }
    if (body.construcao.grauRisco && !VALID_RISK_LEVELS.includes(body.construcao.grauRisco)) {
      errors.push('construcao.grauRisco deve ser R1, R2, R3 ou R4');
    }
  }

  const areaRisco = body.avaliacaoRisco?.areaRisco || body.moradia?.setorRisco;
  if (!areaRisco) errors.push('avaliacaoRisco.areaRisco ou moradia.setorRisco e obrigatorio');

  if (body.responsavel?.vulnerabilidade) {
    validateVulnerability(body.responsavel.vulnerabilidade, 'responsavel.vulnerabilidade', errors);
  }

  if (body.moradores && !Array.isArray(body.moradores)) {
    errors.push('moradores deve ser um array');
  }

  (body.moradores ?? []).forEach((morador, index) => {
    if (!morador.nomeCompleto) errors.push(`moradores[${index}].nomeCompleto e obrigatorio`);
    if (!morador.dataNascimento) errors.push(`moradores[${index}].dataNascimento e obrigatorio`);
    if (!morador.sexo) errors.push(`moradores[${index}].sexo e obrigatorio`);
    if (!morador.parentesco) errors.push(`moradores[${index}].parentesco e obrigatorio (RN12)`);

    if (morador.sexo && !VALID_SEXES.includes(morador.sexo)) errors.push(`moradores[${index}].sexo invalido`);
    if (morador.parentesco && !VALID_KINSHIPS.includes(morador.parentesco)) {
      errors.push(`moradores[${index}].parentesco invalido`);
    }
    if (morador.situacaoOperacional && !VALID_OPERATIONAL_SITUATIONS.includes(morador.situacaoOperacional)) {
      errors.push(`moradores[${index}].situacaoOperacional invalida`);
    }

    if (morador.vulnerabilidade) {
      validateVulnerability(morador.vulnerabilidade, `moradores[${index}].vulnerabilidade`, errors);
    }
  });

  return errors;
}

export function validateSyncFamiliesDto(payload: unknown): string[] {
  const body = payload as SyncPayload | undefined;
  if (!body || !Array.isArray(body.cadastros)) return ['cadastros deve ser um array'];
  if (body.cadastros.length === 0) return ['cadastros deve conter pelo menos um item'];

  return body.cadastros.flatMap((cadastro, index) => {
    return validateCreateFamilyDto(cadastro).map((error) => `cadastros[${index}]: ${error}`);
  });
}

export function validateHealthDto(payload: unknown): string[] {
  const errors: string[] = [];
  const body = payload as HealthPayload | undefined;

  if (!body || typeof body !== 'object') return ['Body deve ser um objeto JSON'];
  if (!body.moradorId && !body.pessoaId) errors.push('moradorId ou pessoaId e obrigatorio');

  const mobility = body.tipoMobilidade || body.tipo_mobilidade;
  if (mobility && !VALID_MOBILITY_TYPES.includes(mobility)) errors.push('tipoMobilidade invalido');

  const periodoGestacional = body.periodoGestacional || body.periodo_gestacional;
  if (body.gestante === true && !periodoGestacional) {
    errors.push('periodoGestacional e obrigatorio quando gestante=true (RN11)');
  }

  const periodoAmamentacao = body.periodoAmamentacao || body.periodo_amamentacao;
  if (body.lactante === true && !periodoAmamentacao) {
    errors.push('periodoAmamentacao e obrigatorio quando lactante=true (RN11)');
  }

  return errors;
}

export function toCreateFamilyDto(payload: FamilyPayload): FamilyPayload {
  return normalizeFamilyPayload(payload);
}

export function toHealthDto(payload: HealthPayload): HealthDto {
  return {
    moradorId: payload.moradorId || payload.pessoaId!,
    tipoMobilidade: normalizeMobility(payload.tipoMobilidade || payload.tipo_mobilidade),
    tipoDeficiencia: payload.tipoDeficiencia || payload.tipo_deficiencia || 'nenhuma',
    observacao: payload.observacao || null,
    necessitaMedicacao: Boolean(payload.necessitaMedicacao || payload.necessita_medicacao),
    medicacao: payload.medicacao || null,
    gestante: Boolean(payload.gestante),
    periodoGestacional: payload.periodoGestacional || payload.periodo_gestacional || null,
    lactante: Boolean(payload.lactante),
    periodoAmamentacao: payload.periodoAmamentacao || payload.periodo_amamentacao || null
  };
}

function validateVulnerability(
  vulnerability: { tipoMobilidade?: MobilityType; gestante?: boolean; periodoGestacional?: string | null; lactante?: boolean; periodoAmamentacao?: string | null },
  path: string,
  errors: string[]
) {
  if (vulnerability.tipoMobilidade && !VALID_MOBILITY_TYPES.includes(vulnerability.tipoMobilidade)) {
    errors.push(`${path}.tipoMobilidade invalido`);
  }
  if (vulnerability.gestante === true && !vulnerability.periodoGestacional) {
    errors.push(`${path}.periodoGestacional e obrigatorio quando gestante=true (RN11)`);
  }
  if (vulnerability.lactante === true && !vulnerability.periodoAmamentacao) {
    errors.push(`${path}.periodoAmamentacao e obrigatorio quando lactante=true (RN11)`);
  }
}
