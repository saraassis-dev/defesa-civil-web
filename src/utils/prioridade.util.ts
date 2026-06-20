import { CreateFamilyDto, FamilyAggregate, NormalizedMobilityType, Priority, RiskLevel, VulnerabilityDto } from '../types/dominio.types';
import { calculateAge } from './idade.util';

type PriorityPersonInput = VulnerabilityDto & {
  dataNascimento?: string;
};

// Normaliza vocabularios antigos e novos antes da regra de pontuacao.
export function normalizeMobility(value?: string | null): NormalizedMobilityType {
  if (value === 'mobilidade_reduzida') return 'reduzida';
  if (value === 'sem_restricao') return 'normal';
  if (value === 'reduzida' || value === 'acamado' || value === 'normal') return value;
  return 'normal';
}

export function normalizeDisability(value?: string | null): string {
  const normalized = String(value ?? '').trim().toLowerCase();
  if (!normalized || normalized === 'nenhuma') return 'nenhuma';

  const values = normalized
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  if (values.length > 1 && values.every((item) => ['motora', 'visual', 'auditiva', 'intelectual'].includes(item))) {
    return Array.from(new Set(values)).join(',');
  }
  if (['motora', 'visual', 'auditiva', 'intelectual', 'multipla'].includes(values[0])) return values[0];
  return normalized;
}

export function normalizeVulnerability(value?: Partial<VulnerabilityDto> & { tipoMobilidade?: string | null }): VulnerabilityDto {
  return {
    tipoMobilidade: normalizeMobility(value?.tipoMobilidade),
    tipoDeficiencia: normalizeDisability(value?.tipoDeficiencia),
    observacao: value?.observacao ?? null,
    necessitaMedicacao: Boolean(value?.necessitaMedicacao),
    medicacao: value?.medicacao ?? null,
    gestante: Boolean(value?.gestante),
    periodoGestacional: value?.periodoGestacional ?? null,
    lactante: Boolean(value?.lactante),
    periodoAmamentacao: value?.periodoAmamentacao ?? null
  };
}

export function calculatePriorityFromInputs(vulnerabilities: PriorityPersonInput[], grauRisco?: RiskLevel | string): Priority {
  // Faixas calibradas para deixar mobilidade reduzida/acamado no topo da fila.
  const score = calculatePriorityScoreFromInputs(vulnerabilities, grauRisco);
  if (score >= 100) return 'maxima';
  if (score >= 70) return 'alta';
  if (score >= 40) return 'media';
  return 'baixa';
}

export function calculatePriorityScoreFromInputs(vulnerabilities: PriorityPersonInput[], grauRisco?: RiskLevel | string): number {
  const riskScore = { R4: 70, R3: 40, R2: 20, R1: 10 }[String(grauRisco)] ?? 10;
  const childCount = vulnerabilities.filter((item) => isChild(item.dataNascimento)).length;
  const youngChildCount = vulnerabilities.filter((item) => isYoungChild(item.dataNascimento)).length;
  const childRescueBonus = youngChildCount >= 3 ? 45 : childCount >= 4 ? 35 : 0;

  const vulnerabilityScore = vulnerabilities.reduce((total, item) => {
    const age = item.dataNascimento ? calculateAge(item.dataNascimento) : null;
    const mobility = item.tipoMobilidade === 'acamado' ? 110 : item.tipoMobilidade === 'reduzida' ? 100 : 0;
    const disability = item.tipoDeficiencia && item.tipoDeficiencia !== 'nenhuma' ? 45 : 0;
    const medication = item.necessitaMedicacao ? 25 : 0;
    const pregnancy = item.gestante ? 35 : 0;
    const breastfeeding = item.lactante ? 25 : 0;
    const child = age !== null && age <= 5 ? 30 : age !== null && age <= 11 ? 20 : age !== null && age <= 17 ? 10 : 0;
    const elderly = age !== null && age >= 60 ? 30 : 0;
    const elderlyLowMobility = age !== null && age >= 60 && item.tipoMobilidade !== 'normal' ? 40 : 0;
    const rescueCondition = item.observacao ? 20 : 0;

    // A soma separa prioridades iguais: uma casa com pessoas mais dificeis de evacuar sobe na fila.
    return total + mobility + disability + medication + pregnancy + breastfeeding + child + elderly + elderlyLowMobility + rescueCondition;
  }, 0);

  return riskScore + vulnerabilityScore + childRescueBonus;
}

export function calculatePriorityFromPayload(payload: Partial<CreateFamilyDto>): Priority {
  const vulnerabilities = [
    toPriorityPersonInput(payload.responsavel),
    ...(payload.membros ?? []).map(toPriorityPersonInput)
  ].filter(Boolean) as PriorityPersonInput[];

  return calculatePriorityFromInputs(vulnerabilities, payload.construcao?.grauRisco);
}

export function calculatePriorityScoreFromPayload(payload: Partial<CreateFamilyDto>): number {
  const vulnerabilities = [
    toPriorityPersonInput(payload.responsavel),
    ...(payload.membros ?? []).map(toPriorityPersonInput)
  ].filter(Boolean) as PriorityPersonInput[];

  return calculatePriorityScoreFromInputs(vulnerabilities, payload.construcao?.grauRisco);
}

export function calculatePriorityFromAggregate(family: FamilyAggregate): Priority {
  const vulnerabilities = [
    toPriorityPersonInput(family.responsavel),
    ...family.membros.map(toPriorityPersonInput)
  ].filter(isPriorityPersonInput);

  return calculatePriorityFromInputs(vulnerabilities, family.construcao.grauRisco);
}

export function calculatePriorityScoreFromAggregate(family: FamilyAggregate): number {
  const vulnerabilities = [
    toPriorityPersonInput(family.responsavel),
    ...family.membros.map(toPriorityPersonInput)
  ].filter(isPriorityPersonInput);

  return calculatePriorityScoreFromInputs(vulnerabilities, family.construcao.grauRisco);
}

function toPriorityPersonInput(person?: { dataNascimento?: string; vulnerabilidade?: VulnerabilityDto }): PriorityPersonInput | null {
  if (!person?.vulnerabilidade) return null;
  return {
    ...person.vulnerabilidade,
    dataNascimento: person.dataNascimento
  };
}

function isPriorityPersonInput(value: PriorityPersonInput | null): value is PriorityPersonInput {
  return value !== null;
}

function isChild(dataNascimento?: string): boolean {
  return dataNascimento ? calculateAge(dataNascimento) <= 17 : false;
}

function isYoungChild(dataNascimento?: string): boolean {
  return dataNascimento ? calculateAge(dataNascimento) <= 11 : false;
}
