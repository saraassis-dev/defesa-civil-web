import familyRepository from '../repositories/family.repository';
import { createHttpError } from '../utils/http';
import { Family } from '../types/family.types';

const allowedProfiles = ['gestor', 'analista'];

export async function exportFamiliesCsv(profile: string = 'gestor'): Promise<string> {
  if (!allowedProfiles.includes(profile)) {
    throw createHttpError(403, 'Perfil sem permissao para exportar relatorios');
  }

  const families = await familyRepository.findAll();
  const header = [
    'id',
    'responsavel',
    'bairro',
    'setor_risco',
    'prioridade',
    'total_moradores',
    'status'
  ];

  const rows = families.map((family) => serializeFamily(family));
  return [header.join(','), ...rows].join('\n');
}

function serializeFamily(family: Family): string {
  return [
    family.id,
    family.responsavel?.nomeCompleto || '',
    family.moradia?.bairro || '',
    family.moradia?.setorRisco || '',
    family.prioridadeEvacuacao,
    String(family.moradores.length),
    family.moradia.status
  ].map(csvValue).join(',');
}

function csvValue(value: string): string {
  const escaped = value.replace(/"/g, '""');
  return `"${escaped}"`;
}
