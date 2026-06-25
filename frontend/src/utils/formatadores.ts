// Exibe um valor textual seguro quando o campo ainda não foi preenchido.
export function formatarTextoVazio(valor?: string) {
  return valor?.trim() ? valor : "N/A";
}
