import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  CHAVE_CADASTROS_OFFLINE,
  marcarComoErro,
  marcarComoPendente,
  marcarComoSincronizado,
  obterCadastrosOffline,
  obterEstatisticas,
  obterPendentes,
  salvarCadastroOffline
} from '../src/services/offline-storage.service';

class LocalStorageMemoria {
  private store = new Map<string, string>();

  getItem(key: string): string | null {
    return this.store.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.store.set(key, value);
  }

  removeItem(key: string): void {
    this.store.delete(key);
  }
}

beforeEach(() => {
  Object.defineProperty(globalThis, 'localStorage', {
    value: new LocalStorageMemoria(),
    configurable: true,
    writable: true
  });
});

test('[frontend offline][storage] salvar cadastro grava status pendente', () => {
  const offlineId = salvarCadastroOffline({ nome: 'Cadastro local' });
  const cadastros = obterCadastrosOffline();

  assert.equal(cadastros.length, 1);
  assert.equal(cadastros[0].offlineId, offlineId);
  assert.equal(cadastros[0].status, 'pendente');
  assert.match(cadastros[0].dataGravacao, /^\d{4}-\d{2}-\d{2}T/);
});

test('[frontend offline][storage] marcar como sincronizado atualiza status e idMoradia', () => {
  const offlineId = salvarCadastroOffline({ nome: 'Cadastro local' });

  marcarComoSincronizado(offlineId, 'moradia-123');

  const cadastro = obterCadastrosOffline()[0];
  assert.equal(cadastro.status, 'sincronizado');
  assert.equal(cadastro.idMoradia, 'moradia-123');
  assert.match(cadastro.dataSincronizacao ?? '', /^\d{4}-\d{2}-\d{2}T/);
});

test('[frontend offline][storage] marcar como erro atualiza status e lista de erros', () => {
  const offlineId = salvarCadastroOffline({ nome: 'Cadastro local' });

  marcarComoErro(offlineId, ['Rua é obrigatória']);

  const cadastro = obterCadastrosOffline()[0];
  assert.equal(cadastro.status, 'erro');
  assert.deepEqual(cadastro.erros, ['Rua é obrigatória']);
  assert.match(cadastro.dataErro ?? '', /^\d{4}-\d{2}-\d{2}T/);
});

test('[frontend offline][storage] obterPendentes filtra apenas status pendente', () => {
  const pendente = salvarCadastroOffline({ nome: 'Pendente' });
  const sincronizado = salvarCadastroOffline({ nome: 'Sincronizado' });
  const comErro = salvarCadastroOffline({ nome: 'Erro' });

  marcarComoSincronizado(sincronizado, 'moradia-1');
  marcarComoErro(comErro, ['Falha individual']);

  const pendentes = obterPendentes();
  assert.equal(pendentes.length, 1);
  assert.equal(pendentes[0].offlineId, pendente);
});

test('[frontend offline][storage] marcar como pendente reabre cadastro com erro para reenvio', () => {
  const offlineId = salvarCadastroOffline({ nome: 'Cadastro local' });

  marcarComoErro(offlineId, ['Falha individual']);
  marcarComoPendente(offlineId);

  const cadastro = obterCadastrosOffline()[0];
  assert.equal(cadastro.status, 'pendente');
  assert.equal(cadastro.erros, undefined);
  assert.equal(cadastro.dataErro, undefined);
});

test('[frontend offline][storage] obterEstatisticas conta todos os status', () => {
  const sincronizado = salvarCadastroOffline({ nome: 'Sincronizado' });
  const comErro = salvarCadastroOffline({ nome: 'Erro' });
  salvarCadastroOffline({ nome: 'Pendente' });

  marcarComoSincronizado(sincronizado, 'moradia-1');
  marcarComoErro(comErro, ['Falha individual']);

  assert.deepEqual(obterEstatisticas(), {
    total: 3,
    pendentes: 1,
    sincronizados: 1,
    erros: 1
  });
});

test('[frontend offline][storage] JSON corrompido retorna array vazio', () => {
  (globalThis as any).localStorage.setItem(CHAVE_CADASTROS_OFFLINE, '{json-invalido');

  const originalConsoleError = console.error;
  console.error = () => undefined;

  try {
    assert.deepEqual(obterCadastrosOffline(), []);
  } finally {
    console.error = originalConsoleError;
  }
});
