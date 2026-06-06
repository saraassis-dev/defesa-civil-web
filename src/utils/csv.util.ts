// Serializador simples usado pelo RF019 para exportar dados sem depender de pacote externo.
export function toCsv<T extends object>(rows: T[], columns: Array<{ key: keyof T; header: string }>): string {
  // Delimitador ; reduz conflitos com textos em portugues e padrao regional de planilhas.
  const header = columns.map((column) => csvValue(column.header)).join(';');
  const body = rows.map((row) => {
    return columns.map((column) => csvValue(row[column.key])).join(';');
  });

  return [header, ...body].join('\n');
}

export function csvValue(value: unknown): string {
  // CSV sempre sai entre aspas para preservar virgulas, quebras e valores vazios.
  if (value === null || value === undefined) return '""';
  const escaped = String(value).replace(/"/g, '""');
  return `"${escaped}"`;
}
