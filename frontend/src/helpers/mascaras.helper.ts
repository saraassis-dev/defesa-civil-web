export function somenteDigitos(valor: unknown, limite?: number) {
  // Aceita null/undefined porque dados vindos do backend podem chegar incompletos em edição.
  const digitos = String(valor ?? "").replace(/\D/g, "");
  return limite ? digitos.slice(0, limite) : digitos;
}

export function formatarCpf(valor: unknown) {
  // Máscara progressiva usada enquanto o usuário digita o CPF.
  const digitos = somenteDigitos(valor, 11);
  if (digitos.length <= 3) return digitos;
  if (digitos.length <= 6) return `${digitos.slice(0, 3)}.${digitos.slice(3)}`;
  if (digitos.length <= 9) return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6)}`;
  return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6, 9)}-${digitos.slice(9)}`;
}

export function limparCpf(valor: unknown) {
  return somenteDigitos(valor, 11);
}

export function formatarTelefone(valor: unknown) {
  // Mantém o padrão brasileiro de celular com DDD.
  const digitos = somenteDigitos(valor, 11);
  if (digitos.length <= 2) return digitos ? `(${digitos}` : "";
  if (digitos.length <= 7) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
  return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
}

export function formatarCep(valor: unknown) {
  const digitos = somenteDigitos(valor, 8);
  if (digitos.length <= 5) return digitos;
  return `${digitos.slice(0, 5)}-${digitos.slice(5)}`;
}

export function formatarMoedaReal(valor: unknown) {
  // Exibe valores numéricos ou strings monetárias no padrão brasileiro.
  const texto = String(valor ?? "").trim();
  if (!texto) return "";

  const numero = typeof valor === "number"
    ? valor
    : Number(
      texto
        .replace(/\s/g, "")
        .replace("R$", "")
        .replace(/\./g, "")
        .replace(",", ".")
    );

  if (!Number.isFinite(numero)) return texto;

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(numero);
}

export function formatarMoedaRealInput(valor: unknown) {
  if (typeof valor === "number") return formatarMoedaReal(valor);

  const digitos = somenteDigitos(String(valor ?? ""));
  if (!digitos) return "";

  const centavos = Number(digitos) / 100;
  return formatarMoedaReal(centavos);
}

export function normalizarMoedaRealParaNumero(valor: unknown) {
  if (valor === null || valor === undefined || valor === "") return null;
  if (typeof valor === "number") return Number.isFinite(valor) ? valor : null;

  const texto = String(valor).trim();
  if (!texto) return null;

  const numero = Number(
    texto
      .replace(/\s/g, "")
      .replace("R$", "")
      .replace(/\./g, "")
      .replace(",", ".")
  );

  return Number.isFinite(numero) ? numero : null;
}

export function moedaRealValida(valor: unknown) {
  if (valor === null || valor === undefined || valor === "") return true;
  return normalizarMoedaRealParaNumero(valor) !== null;
}

export function formatarDataNascimento(valor: unknown) {
  const texto = String(valor ?? "").trim();

  const dataIso = texto.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (dataIso) {
    const [, ano, mes, dia] = dataIso;
    return `${dia}/${mes}/${ano}`;
  }

  const digitos = somenteDigitos(texto, 8);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 4) return `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
  return `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
}

export function dataNascimentoParaISO(valor: unknown) {
  const texto = String(valor ?? "").trim();
  if (!texto) return "";
  const dataIso = texto.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (dataIso) return `${dataIso[1]}-${dataIso[2]}-${dataIso[3]}`;

  const match = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return texto;

  const [, dia, mes, ano] = match;
  return `${ano}-${mes}-${dia}`;
}

export function dataNascimentoValida(valor: unknown) {
  // Valida datas reais, evitando aceitar combinações impossíveis como 31/02.
  const iso = dataNascimentoParaISO(valor);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;

  const [ano, mes, dia] = iso.split("-").map(Number);
  const data = new Date(Date.UTC(ano, mes - 1, dia));

  return data.getUTCFullYear() === ano
    && data.getUTCMonth() === mes - 1
    && data.getUTCDate() === dia;
}

export function formatarDataBrasileira(valor: unknown, fallback = "Não informado") {
  const texto = String(valor ?? "").trim();
  if (!texto) return fallback;

  const dataIso = texto.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (dataIso) return `${dataIso[3]}/${dataIso[2]}/${dataIso[1]}`;

  if (/^\d{2}\/\d{2}\/\d{4}$/.test(texto)) return texto;

  const data = new Date(texto);
  if (Number.isNaN(data.getTime())) return fallback;

  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
