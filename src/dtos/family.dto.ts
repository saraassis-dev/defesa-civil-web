import {
  FamilyPayload,
  HealthDto,
  HealthPayload,
  MobilityType,
  RiskLevel,
  SyncPayload
} from '../types/family.types';
import { normalizeMobility } from '../models/family.model';

const VALID_RISK_LEVELS: RiskLevel[] = ['R1', 'R2', 'R3', 'R4'];
const VALID_MOBILITY_TYPES: MobilityType[] = ['normal', 'reduzida', 'mobilidade_reduzida', 'acamado'];

export function validateCreateFamilyDto(payload: unknown): string[] {
  const errors: string[] = [];
  const body = payload as FamilyPayload | undefined;

  if (!body || typeof body !== 'object') return ['Body deve ser um objeto JSON'];
  if (!body.responsavel?.nomeCompleto) errors.push('responsavel.nomeCompleto e obrigatorio');
  if (!body.moradia || typeof body.moradia !== 'object') errors.push('moradia e obrigatoria (RN01)');
  if (!body.endereco || typeof body.endereco !== 'object') errors.push('endereco e obrigatorio para cadastro georreferenciado');

  if (body.moradia?.grauRisco && !VALID_RISK_LEVELS.includes(body.moradia.grauRisco)) {
    errors.push('moradia.grauRisco deve ser R1, R2, R3 ou R4');
  }

  if (!Array.isArray(body.moradores) || body.moradores.length === 0) {
    errors.push('moradores deve conter pelo menos um morador');
  } else {
    body.moradores.forEach((morador, index) => {
      if (!morador.nomeCompleto) errors.push(`moradores[${index}].nomeCompleto e obrigatorio`);

      const mobility = morador.vulnerabilidade?.tipoMobilidade;
      if (mobility && !VALID_MOBILITY_TYPES.includes(mobility)) {
        errors.push(`moradores[${index}].vulnerabilidade.tipoMobilidade invalido`);
      }
    });
  }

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
  return {
    ...payload,
    moradores: (payload.moradores ?? []).map((morador) => ({
      ...morador,
      vulnerabilidade: {
        ...morador.vulnerabilidade,
        tipoMobilidade: normalizeMobility(morador.vulnerabilidade?.tipoMobilidade)
      }
    }))
  };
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
