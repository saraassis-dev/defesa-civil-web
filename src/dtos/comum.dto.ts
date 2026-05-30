// Conversores pequenos usados por controllers para validar parametros comuns.
import { createHttpError } from '../utils/http.util';

// Garante que parametros de rota como :id sejam numeros positivos.
// Se estiver invalido, gera erro HTTP 400 antes de chegar ao banco.
export function requirePositiveId(value: unknown, field = 'id'): string {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw createHttpError(400, `${field} deve ser um identificador numerico positivo`);
  }

  return String(parsed);
}

// Converte uma data opcional de query string.
// Datas invalidas viram 400 para evitar erro interno ao usar toISOString.
export function parseOptionalDate(value: unknown): Date | undefined {
  if (!value) return undefined;
  const parsed = new Date(String(value));
  if (Number.isNaN(parsed.getTime())) {
    throw createHttpError(400, 'data_referencia deve ser uma data valida');
  }

  return parsed;
}
