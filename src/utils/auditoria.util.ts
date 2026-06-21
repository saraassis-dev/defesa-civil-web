import { HistoryEntry } from '../types/dominio.types';

// Compara duas versoes do agregado e produz registros para VINCULO_MORADIA_PESSOA.
export function buildHistoryEntries(
  before: unknown,
  after: unknown,
  metadata: {
    idMoradia: string;
    idProfissional?: string | null;
    operadorNome?: string | null;
    operadorCpf?: string | null;
    motivoAlteracao: string;
  }
): HistoryEntry[] {
  const entries: HistoryEntry[] = [];
  // Achatar facilita comparar campos sem escrever regra manual para cada tabela.
  const beforeFlat = flattenObject(before);
  const afterFlat = flattenObject(after);
  const now = new Date().toISOString();

  Object.keys(afterFlat).forEach((field) => {
    if (field.includes('historicoAlteracao')) return;
    if (JSON.stringify(beforeFlat[field]) === JSON.stringify(afterFlat[field])) return;

    entries.push({
      idMoradia: metadata.idMoradia,
      idProfissional: metadata.idProfissional,
      operadorNome: metadata.operadorNome,
      operadorCpf: metadata.operadorCpf,
      entidadeAlterada: field.split('.')[0],
      campoAlterado: field,
      valorAnterior: beforeFlat[field] ?? null,
      valorNovo: afterFlat[field] ?? null,
      motivoAlteracao: metadata.motivoAlteracao,
      dataAlteracao: now
    });
  });

  return entries;
}

export function flattenObject(value: unknown, prefix = '', result: Record<string, unknown> = {}): Record<string, unknown> {
  // Arrays permanecem inteiros para nao gerar diff fragil por indice.
  if (value === null || value === undefined || typeof value !== 'object') {
    if (prefix) result[prefix] = value;
    return result;
  }

  if (Array.isArray(value)) {
    result[prefix] = value;
    return result;
  }

  Object.entries(value as Record<string, unknown>).forEach(([key, item]) => {
    const nextPrefix = prefix ? `${prefix}.${key}` : key;
    flattenObject(item, nextPrefix, result);
  });

  return result;
}
