import { CreateFamilyDto, FamilyAggregate, NormalizedMobilityType, Priority, RiskLevel, VulnerabilityDto } from '../types/dominio.types';

// Normaliza vocabularios antigos e novos antes da regra de pontuacao.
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
  // Faixas calibradas para deixar mobilidade reduzida/acamado no topo da fila.
  const score = calculatePriorityScoreFromInputs(vulnerabilities, grauRisco);
  if (score >= 100) return 'maxima';
  if (score >= 70) return 'alta';
  if (score >= 40) return 'media';
  return 'baixa';
}

export function calculatePriorityScoreFromInputs(vulnerabilities: VulnerabilityDto[], grauRisco?: RiskLevel | string): number {
  const riskScore = { R4: 70, R3: 40, R2: 20, R1: 10 }[String(grauRisco)] ?? 10;
  const vulnerabilityScore = vulnerabilities.reduce((total, item) => {
    const mobility = item.tipoMobilidade === 'acamado' ? 110 : item.tipoMobilidade === 'reduzida' ? 100 : 0;
    const disability = item.tipoDeficiencia && item.tipoDeficiencia !== 'nenhuma' ? 45 : 0;
    const medication = item.necessitaMedicacao ? 25 : 0;
    const pregnancy = item.gestante ? 35 : 0;
    const breastfeeding = item.lactante ? 25 : 0;

    // A soma separa prioridades iguais: um R4 com PCD fica acima de um R4 simples.
    return total + mobility + disability + medication + pregnancy + breastfeeding;
  }, 0);

  return riskScore + vulnerabilityScore;
}

export function calculatePriorityFromPayload(payload: Partial<CreateFamilyDto>): Priority {
  const vulnerabilities = [
    payload.responsavel?.vulnerabilidade,
    ...(payload.membros ?? []).map((membro) => membro.vulnerabilidade)
  ].filter(Boolean) as VulnerabilityDto[];

  return calculatePriorityFromInputs(vulnerabilities, payload.construcao?.grauRisco);
}

export function calculatePriorityScoreFromPayload(payload: Partial<CreateFamilyDto>): number {
  const vulnerabilities = [
    payload.responsavel?.vulnerabilidade,
    ...(payload.membros ?? []).map((membro) => membro.vulnerabilidade)
  ].filter(Boolean) as VulnerabilityDto[];

  return calculatePriorityScoreFromInputs(vulnerabilities, payload.construcao?.grauRisco);
}

export function calculatePriorityFromAggregate(family: FamilyAggregate): Priority {
  const vulnerabilities = [
    family.responsavel.vulnerabilidade,
    ...family.membros.map((membro) => membro.vulnerabilidade)
  ];

  return calculatePriorityFromInputs(vulnerabilities, family.construcao.grauRisco);
}

export function calculatePriorityScoreFromAggregate(family: FamilyAggregate): number {
  const vulnerabilities = [
    family.responsavel.vulnerabilidade,
    ...family.membros.map((membro) => membro.vulnerabilidade)
  ];

  return calculatePriorityScoreFromInputs(vulnerabilities, family.construcao.grauRisco);
}
