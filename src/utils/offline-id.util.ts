export function gerarOfflineId(): string {
  const timestamp = Date.now();
  const random = gerarSufixoAleatorio();

  return `cadastro-local-${timestamp}-${random}`;
}

export function garantirOfflineIdNoCadastro<T extends Record<string, any>>(
  cadastro: T
): T & { offlineId: string } {
  if (cadastro.offlineId) {
    return cadastro as T & { offlineId: string };
  }

  return {
    ...cadastro,
    offlineId: gerarOfflineId()
  };
}

function gerarSufixoAleatorio(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "").slice(0, 8);
  }

  return Math.random().toString(36).substr(2, 8).padEnd(8, "0").slice(0, 8);
}
