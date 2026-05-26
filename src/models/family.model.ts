import { Family, FamilyPayload, MobilityType, Priority, Resident } from '../types/family.types';

export const MAX_PRIORITY: Priority = 'maxima';

export function createFamilyModel(payload: FamilyPayload): Family {
  const moradores = (payload.moradores ?? []).map((morador, index) => ({
    ...morador,
    id: morador.id || `morador-${Date.now()}-${index + 1}`,
    vulnerabilidade: {
      tipoMobilidade: normalizeMobility(morador.vulnerabilidade?.tipoMobilidade),
      tipoDeficiencia: morador.vulnerabilidade?.tipoDeficiencia || 'nenhuma',
      gestante: Boolean(morador.vulnerabilidade?.gestante),
      lactante: Boolean(morador.vulnerabilidade?.lactante)
    }
  }));

  const prioridadeEvacuacao = calculateEvacuationPriority({
    moradores,
    grauRisco: payload.moradia?.grauRisco
  });

  return {
    id: payload.id || `familia-${Date.now()}`,
    offlineId: payload.offlineId || null,
    sincronizadoEm: payload.sincronizadoEm || null,
    responsavel: payload.responsavel!,
    moradia: {
      status: payload.moradia?.status || 'ativo',
      grauRisco: payload.moradia?.grauRisco,
      setorRisco: payload.moradia?.setorRisco,
      bairro: payload.moradia?.bairro || payload.endereco?.bairro
    },
    endereco: payload.endereco!,
    moradores,
    prioridadeEvacuacao,
    criadoEm: new Date().toISOString()
  };
}

export function calculateEvacuationPriority({
  moradores,
  grauRisco
}: {
  moradores: Resident[];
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
  family.prioridadeEvacuacao = calculateEvacuationPriority({
    moradores: family.moradores,
    grauRisco: family.moradia?.grauRisco
  });

  return family.prioridadeEvacuacao;
}

export function normalizeMobility(value?: MobilityType): 'normal' | 'reduzida' | 'acamado' {
  if (value === 'mobilidade_reduzida') return 'reduzida';
  return value || 'normal';
}
