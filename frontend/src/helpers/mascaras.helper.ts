export function somenteDigitos(valor: string, limite?: number) {
  const digitos = valor.replace(/\D/g, "");
  return limite ? digitos.slice(0, limite) : digitos;
}

export function formatarCpf(valor: string) {
  const digitos = somenteDigitos(valor, 11);
  if (digitos.length <= 3) return digitos;
  if (digitos.length <= 6) return `${digitos.slice(0, 3)}.${digitos.slice(3)}`;
  if (digitos.length <= 9) return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6)}`;
  return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6, 9)}-${digitos.slice(9)}`;
}

export function limparCpf(valor: string) {
  return somenteDigitos(valor, 11);
}

export function formatarTelefone(valor: string) {
  const digitos = somenteDigitos(valor, 11);
  if (digitos.length <= 2) return digitos ? `(${digitos}` : "";
  if (digitos.length <= 7) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
  return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
}

export function formatarCep(valor: string) {
  const digitos = somenteDigitos(valor, 8);
  if (digitos.length <= 5) return digitos;
  return `${digitos.slice(0, 5)}-${digitos.slice(5)}`;
}

export function formatarDataNascimento(valor: string) {
  const texto = String(valor ?? "").trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    const [ano, mes, dia] = texto.split("-");
    return `${dia}/${mes}/${ano}`;
  }

  const digitos = somenteDigitos(texto, 8);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 4) return `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
  return `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
}

export function dataNascimentoParaISO(valor: string) {
  const texto = String(valor ?? "").trim();
  if (!texto) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(texto)) return texto;

  const match = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return texto;

  const [, dia, mes, ano] = match;
  return `${ano}-${mes}-${dia}`;
}

export function dataNascimentoValida(valor: string) {
  const iso = dataNascimentoParaISO(valor);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;

  const [ano, mes, dia] = iso.split("-").map(Number);
  const data = new Date(Date.UTC(ano, mes - 1, dia));

  return data.getUTCFullYear() === ano
    && data.getUTCMonth() === mes - 1
    && data.getUTCDate() === dia;
}
