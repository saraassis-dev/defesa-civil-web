const PALAVRAS_MINUSCULAS = new Set(["da", "de", "do", "das", "dos", "e"]);

export function normalizarTextoCapitalizado(valor: unknown) {
  return String(valor ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("pt-BR")
    .split(" ")
    .map((palavra, indice) => {
      if (indice > 0 && PALAVRAS_MINUSCULAS.has(palavra)) return palavra;
      return palavra.charAt(0).toLocaleUpperCase("pt-BR") + palavra.slice(1);
    })
    .join(" ");
}

export function normalizarTextoAoDigitar(valor: string) {
  if (!valor.trim()) return valor;

  return valor
    .toLocaleLowerCase("pt-BR")
    .replace(/(^|[\s])(\S)/g, (_trecho, separador: string, letra: string) =>
      `${separador}${letra.toLocaleUpperCase("pt-BR")}`
    );
}
