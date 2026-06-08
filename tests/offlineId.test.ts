import test from 'node:test';
import assert from 'node:assert/strict';
import { gerarOfflineId, garantirOfflineIdNoCadastro } from '../src/utils/offline-id.util';

test('[frontend offline][RF002/RN03] gerarOfflineId cria ids unicos e compativeis com MORADIA.offline_id', () => {
  const ids = Array.from({ length: 150 }, () => gerarOfflineId());
  const idsUnicos = new Set(ids);

  assert.equal(idsUnicos.size, ids.length);

  ids.forEach((id) => {
    assert.match(id, /^cadastro-local-\d{13}-[a-z0-9]{8}$/i);
    assert.ok(id.length <= 100);
  });
});

test('[frontend offline][RF002/RN03] cadastro offline recebe offlineId antes de salvar localmente', () => {
  const cadastro = garantirOfflineIdNoCadastro({
    idProfissional: 1,
    moradia: { destinoEvacuacao: 'Abrigo A' },
    endereco: { rua: 'Rua A' }
  });

  assert.match(cadastro.offlineId, /^cadastro-local-\d{13}-[a-z0-9]{8}$/i);
  assert.equal(cadastro.idProfissional, 1);
});

test('[frontend offline][RF002/RN03] cadastro offline preserva offlineId existente para reenvio idempotente', () => {
  const cadastro = garantirOfflineIdNoCadastro({
    offlineId: 'cadastro-local-1717254000000-a1b2c3d4',
    idProfissional: 1
  });

  assert.equal(cadastro.offlineId, 'cadastro-local-1717254000000-a1b2c3d4');
});
