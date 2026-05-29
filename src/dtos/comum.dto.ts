// Conversores pequenos usados por controllers para validar parametros comuns.
import { createHttpError } from '../utils/http.util';

export function requirePositiveId(value: unknown, field = 'id'): string {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw createHttpError(400, `${field} deve ser um identificador numerico positivo`);
  }

  return String(parsed);
}

export function parseOptionalDate(value: unknown): Date | undefined {
  if (!value) return undefined;
  const parsed = new Date(String(value));
  if (Number.isNaN(parsed.getTime())) {
    throw createHttpError(400, 'data_referencia deve ser uma data valida');
  }

  return parsed;
}
