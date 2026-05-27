import {
  Family,
  FamilyPayload,
  MobilityType,
  NormalizedMobilityType,
  Priority,
  Resident,
  Vulnerability
} from '../types/family.types';

export const MAX_PRIORITY: Priority = 'maxima';

export function normalizeFamilyPayload(payload: FamilyPayload): FamilyPayload {
  return {
    ...payload,
    moradia: {
      ...payload.moradia,
      grauRisco: payload.construcao?.grauRisco || payload.moradia?.grauRisco,
      setorRisco: payload.avaliacaoRisco?.areaRisco || payload.moradia?.setorRisco,
      bairro: payload.moradia?.bairro || payload.endereco?.bairro
    },
    avaliacaoRisco: {
      ...payload.avaliacaoRisco,
      areaRisco: payload.avaliacaoRisco?.areaRisco || payload.moradia?.setorRisco || ''
    },
    responsavel: payload.responsavel && {
      ...payload.responsavel,
      vulnerabilidade: normalizeVulnerability(payload.responsavel.vulnerabilidade)
    },
    moradores: (payload.moradores ?? []).map((morador) => ({
      ...morador,
      situacaoOperacional: morador.situacaoOperacional || 'presente',
      vulnerabilidade: normalizeVulnerability(morador.vulnerabilidade)
    }))
  };
}

export function calculateEvacuationPriority({
  moradores,
  grauRisco
}: {
  moradores: Array<Pick<Resident, 'vulnerabilidade'>>;
  grauRisco?: string;
}): Priority {
  const hasHighMobilityRisk = moradores.some((morador) => {
    const mobility = morador.vulnerabilidade?.tipoMobilidade;
    return mobility === 'reduzida' || mobility === 'acamado';
  });

  if (hasHighMobilityRisk) return MAX_PRIORITY;
  if (grauRisco === 'R4') return 'alta';
  if (grauRisco === 'R3') return 'media';
  return 'baixa';
}

export function recalculateFamilyPriority(family: Family): Priority {
  const moradores = [
    { vulnerabilidade: family.responsavel.vulnerabilidade },
    ...family.moradores
  ];

  family.prioridadeEvacuacao = calculateEvacuationPriority({
    moradores,
    grauRisco: family.construcao?.grauRisco || family.moradia?.grauRisco
  });

  return family.prioridadeEvacuacao;
}

export function normalizeMobility(value?: MobilityType): NormalizedMobilityType {
  if (value === 'mobilidade_reduzida') return 'reduzida';
  return value || 'normal';
}

export function normalizeVulnerability(vulnerability?: Partial<Vulnerability> & { tipoMobilidade?: MobilityType }): Vulnerability {
  return {
    tipoMobilidade: normalizeMobility(vulnerability?.tipoMobilidade),
    tipoDeficiencia: vulnerability?.tipoDeficiencia || 'nenhuma',
    observacao: vulnerability?.observacao ?? null,
    necessitaMedicacao: Boolean(vulnerability?.necessitaMedicacao),
    medicacao: vulnerability?.medicacao ?? null,
    gestante: Boolean(vulnerability?.gestante),
    periodoGestacional: vulnerability?.periodoGestacional ?? null,
    lactante: Boolean(vulnerability?.lactante),
    periodoAmamentacao: vulnerability?.periodoAmamentacao ?? null
  };
}
