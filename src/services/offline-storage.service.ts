import { garantirOfflineIdNoCadastro } from '../utils/offline-id.util';

export interface CadastroOffline {
  offlineId: string;
  status: 'pendente' | 'sincronizado' | 'erro';
  dataGravacao: string;
  dataSincronizacao?: string;
  dataErro?: string;
  idMoradia?: string;
  erros?: string[];
  [key: string]: any;
}

export type EstatisticasOffline = {
  total: number;
  pendentes: number;
  sincronizados: number;
  erros: number;
};

export const CHAVE_CADASTROS_OFFLINE = 'georisco_offline_cadastros';
const CHAVE_CADASTROS_OFFLINE_LEGADA = 'georisco_fila_cadastro';

type StorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
};

export function salvarCadastroOffline(familia: any): string {
  const cadastroComOfflineId = garantirOfflineIdNoCadastro({ ...(familia ?? {}) });
  const cadastro: CadastroOffline = {
    ...cadastroComOfflineId,
    offlineId: cadastroComOfflineId.offlineId,
    status: 'pendente',
    dataGravacao: new Date().toISOString()
  };

  const cadastros = obterCadastrosOffline();
  cadastros.push(cadastro);
  salvarCadastrosOffline(cadastros);

  return cadastro.offlineId;
}

export function obterCadastrosOffline(): CadastroOffline[] {
  const itens = carregarCadastrosBrutos();
  return itens.map(normalizarCadastroOffline).filter((item): item is CadastroOffline => Boolean(item));
}

export function obterPendentes(): CadastroOffline[] {
  return obterCadastrosOffline().filter((cadastro) => cadastro.status === 'pendente');
}

export function obterSincronizados(): CadastroOffline[] {
  return obterCadastrosOffline().filter((cadastro) => cadastro.status === 'sincronizado');
}

export function obterComErro(): CadastroOffline[] {
  return obterCadastrosOffline().filter((cadastro) => cadastro.status === 'erro');
}

export function marcarComoSincronizado(offlineId: string, idMoradia: string): void {
  atualizarCadastro(offlineId, (cadastro) => ({
    ...cadastro,
    status: 'sincronizado',
    idMoradia,
    dataSincronizacao: new Date().toISOString(),
    erros: []
  }));
}

export function marcarComoErro(offlineId: string, erros: string[]): void {
  atualizarCadastro(offlineId, (cadastro) => ({
    ...cadastro,
    status: 'erro',
    erros,
    dataErro: new Date().toISOString()
  }));
}

export function marcarComoPendente(offlineId: string): void {
  atualizarCadastro(offlineId, (cadastro) => ({
    ...cadastro,
    status: 'pendente',
    dataErro: undefined,
    erros: undefined
  }));
}

export function removerCadastro(offlineId: string): void {
  const cadastros = obterCadastrosOffline().filter((cadastro) => cadastro.offlineId !== offlineId);
  salvarCadastrosOffline(cadastros);
}

export function obterEstatisticas(): EstatisticasOffline {
  const cadastros = obterCadastrosOffline();

  return {
    total: cadastros.length,
    pendentes: cadastros.filter((cadastro) => cadastro.status === 'pendente').length,
    sincronizados: cadastros.filter((cadastro) => cadastro.status === 'sincronizado').length,
    erros: cadastros.filter((cadastro) => cadastro.status === 'erro').length
  };
}

export function salvarCadastrosOffline(cadastros: CadastroOffline[]): void {
  const storage = obterLocalStorage();
  if (!storage) return;

  storage.setItem(CHAVE_CADASTROS_OFFLINE, JSON.stringify(cadastros));
  notificarFilaAtualizada();
}

function atualizarCadastro(
  offlineId: string,
  atualizar: (cadastro: CadastroOffline) => CadastroOffline
): void {
  const cadastros = obterCadastrosOffline();
  const proximaFila = cadastros.map((cadastro) => (
    cadastro.offlineId === offlineId ? atualizar(cadastro) : cadastro
  ));

  salvarCadastrosOffline(proximaFila);
}

function carregarCadastrosBrutos(): unknown[] {
  const storage = obterLocalStorage();
  if (!storage) return [];

  const conteudo = storage.getItem(CHAVE_CADASTROS_OFFLINE) ?? storage.getItem(CHAVE_CADASTROS_OFFLINE_LEGADA) ?? '[]';

  try {
    const parsed = JSON.parse(conteudo);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Fila Offline: JSON local corrompido. Usando fila vazia.', error);
    return [];
  }
}

function normalizarCadastroOffline(item: unknown): CadastroOffline | null {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return null;

  const bruto = item as Record<string, any>;
  const dados = bruto.dados && typeof bruto.dados === 'object' && !Array.isArray(bruto.dados)
    ? bruto.dados
    : bruto;

  const cadastroComOfflineId = garantirOfflineIdNoCadastro({ ...dados });
  const status = ['pendente', 'sincronizado', 'erro'].includes(bruto.status)
    ? bruto.status
    : 'pendente';

  return {
    ...cadastroComOfflineId,
    offlineId: cadastroComOfflineId.offlineId,
    status,
    dataGravacao: bruto.dataGravacao ?? bruto.salvoEm ?? new Date().toISOString(),
    dataSincronizacao: bruto.dataSincronizacao ?? bruto.sincronizadoEm,
    dataErro: bruto.dataErro,
    idMoradia: bruto.idMoradia ?? cadastroComOfflineId.idMoradia,
    erros: bruto.erros ?? cadastroComOfflineId.erros
  };
}

function obterLocalStorage(): StorageLike | null {
  const storage = (globalThis as { localStorage?: StorageLike }).localStorage;
  return storage ?? null;
}

function notificarFilaAtualizada(): void {
  const windowLike = (globalThis as { window?: { dispatchEvent?: (event: Event) => void } }).window;

  if (windowLike?.dispatchEvent && typeof Event !== 'undefined') {
    windowLike.dispatchEvent(new Event('georisco:fila-offline-atualizada'));
  }
}
