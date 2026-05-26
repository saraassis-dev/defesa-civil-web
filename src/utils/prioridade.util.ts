import { CreateFamilyDto, FamilyAggregate, NormalizedMobilityType, Priority, RiskLevel, VulnerabilityDto } from '../types/dominio.types';

export function normalizeMobility(value?: string | null): NormalizedMobilityType {
  if (value === 'mobilidade_reduzida') return 'reduzida';
  if (value === 'reduzida' || value === 'acamado' || value === 'normal') return value;
  return 'normal';
}

export function normalizeVulnerability(value?: Partial<VulnerabilityDto> & { tipoMobilidade?: string | null }): VulnerabilityDto {
  return {
    tipoMobilidade: normalizeMobility(value?.tipoMobilidade),
    tipoDeficiencia: value?.tipoDeficiencia || 'nenhuma',
    observacao: value?.observacao ?? null,
    necessitaMedicacao: Boolean(value?.necessitaMedicacao),
    medicacao: value?.medicacao ?? null,
    gestante: Boolean(value?.gestante),
    periodoGestacional: value?.periodoGestacional ?? null,
    lactante: Boolean(value?.lactante),
    periodoAmamentacao: value?.periodoAmamentacao ?? null
  };
}

export function calculatePriorityFromInputs(vulnerabilities: VulnerabilityDto[], grauRisco?: RiskLevel | string): Priority {
  const hasMobilityPriority = vulnerabilities.some((item) => {
    return item.tipoMobilidade === 'reduzida' || item.tipoMobilidade === 'acamado';
  });

  if (hasMobilityPriority) return 'maxima';
  if (grauRisco === 'R4') return 'alta';
  if (grauRisco === 'R3') return 'media';
  return 'baixa';
}

export function calculatePriorityFromPayload(payload: Partial<CreateFamilyDto>): Priority {
  const vulnerabilities = [
    payload.responsavel?.vulnerabilidade,
    ...(payload.membros ?? []).map((membro) => membro.vulnerabilidade)
  ].filter(Boolean) as VulnerabilityDto[];

  return calculatePriorityFromInputs(vulnerabilities, payload.construcao?.grauRisco);
}

export function calculatePriorityFromAggregate(family: FamilyAggregate): Priority {
  const vulnerabilities = [
    family.responsavel.vulnerabilidade,
    ...family.membros.map((membro) => membro.vulnerabilidade)
  ];

  return calculatePriorityFromInputs(vulnerabilities, family.construcao.grauRisco);
}
