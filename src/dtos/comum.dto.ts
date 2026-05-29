// Conversores pequenos usados por controllers para validar parametros comuns.
export function requirePositiveId(value: unknown, field = 'id'): string {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`${field} deve ser um identificador numerico positivo`);
  }

  return String(parsed);
}

export function parseOptionalDate(value: unknown): Date | undefined {
  if (!value) return undefined;
  const parsed = new Date(String(value));
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}
