// Regras de faixa etaria usadas no resumo territorial.
export function calculateAge(birthDate: string, referenceDate = new Date()): number {
  const born = new Date(`${birthDate}T00:00:00`);
  if (Number.isNaN(born.getTime())) return 0;

  let age = referenceDate.getFullYear() - born.getFullYear();
  const monthDelta = referenceDate.getMonth() - born.getMonth();
  const dayDelta = referenceDate.getDate() - born.getDate();

  if (monthDelta < 0 || (monthDelta === 0 && dayDelta < 0)) age -= 1;
  return Math.max(age, 0);
}

export function emptyAgeGroups(): Record<string, number> {
  // Todas as faixas aparecem mesmo quando o total for zero.
  return {
    '0-5': 0,
    '6-11': 0,
    '12-17': 0,
    '18-59': 0,
    '60+': 0
  };
}

export function getAgeGroup(birthDate: string, referenceDate = new Date()): string {
  const age = calculateAge(birthDate, referenceDate);
  if (age <= 5) return '0-5';
  if (age <= 11) return '6-11';
  if (age <= 17) return '12-17';
  if (age <= 59) return '18-59';
  return '60+';
}

export function calculateAgeGroups(birthDates: string[], referenceDate = new Date()): Record<string, number> {
  const groups = emptyAgeGroups();
  birthDates.forEach((birthDate) => {
    groups[getAgeGroup(birthDate, referenceDate)] += 1;
  });
  return groups;
}
