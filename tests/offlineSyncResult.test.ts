import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  obterCadastrosOffline,
  salvarCadastroOffline
} from '../src/services/offline-storage.service';
import {
  processarResultadoSincronizacao,
  type ResultadoSincronizacao
} from '../src/services/offline-sync-result.service';

class LocalStorageMemoria {
  private store = new Map<string, string>();

  getItem(key: string): string | null {
    return this.store.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.store.set(key, value);
  }
}

beforeEach(() => {
  Object.defineProperty(globalThis, 'localStorage', {
    value: new LocalStorageMemoria(),
    configurable: true,
    writable: true
  });
});

test('[frontend offline][sincronizacao] processa resposta parcial com sucesso erro e reutilizado', () => {
  const sucesso = salvarCadastroOffline({ nome: 'Sucesso' });
  const erro = salvarCadastroOffline({ nome: 'Erro' });
  const reutilizado = salvarCadastroOffline({ nome: 'Reutilizado' });
  const cadastrosEnviados = obterCadastrosOffline();

  const resposta: ResultadoSincronizacao = {
    mensagem: 'Sincronizacao finalizada com falhas parciais',
    resultado: {
      totalRecebidos: 3,
      totalSucesso: 2,
      totalFalhas: 1,
      resultados: [
        { indice: 0, sucesso: true, reutilizado: false, idMoradia: '12', prioridadeEvacuacao: 'media' },
        { indice: 1, sucesso: false, erros: ['endereco.rua e obrigatorio'] },
        { indice: 2, sucesso: true, reutilizado: true, idMoradia: '8' }
      ]
    }
  };

  const originalConsoleLog = console.log;
  console.log = () => undefined;

  const resumo = (() => {
    try {
      return processarResultadoSincronizacao(resposta, cadastrosEnviados);
    } finally {
      console.log = originalConsoleLog;
    }
  })();
  const cadastros = obterCadastrosOffline();

  assert.deepEqual(resumo, { sincronizados: 1, erros: 1, reutilizados: 1 });

  assert.equal(cadastros.find((cadastro) => cadastro.offlineId === sucesso)?.status, 'sincronizado');
  assert.equal(cadastros.find((cadastro) => cadastro.offlineId === sucesso)?.idMoradia, '12');

  assert.equal(cadastros.find((cadastro) => cadastro.offlineId === erro)?.status, 'erro');
  assert.deepEqual(cadastros.find((cadastro) => cadastro.offlineId === erro)?.erros, ['endereco.rua e obrigatorio']);

  assert.equal(cadastros.find((cadastro) => cadastro.offlineId === reutilizado)?.status, 'sincronizado');
  assert.equal(cadastros.find((cadastro) => cadastro.offlineId === reutilizado)?.idMoradia, '8');
});

test('[frontend offline][sincronizacao] rejeita resposta malformada sem resultados', () => {
  assert.throws(
    () =>
      processarResultadoSincronizacao(
        {
          mensagem: 'Sincronizacao finalizada',
          resultado: {
            totalRecebidos: 1,
            totalSucesso: 1,
            totalFalhas: 0
          }
        } as unknown as ResultadoSincronizacao,
        []
      ),
    /resultado\.resultados deve ser array/
  );
});
