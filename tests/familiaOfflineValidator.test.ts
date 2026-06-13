import test from 'node:test';
import assert from 'node:assert/strict';
import { validarCadastroParaOffline } from '../src/validators/familia-offline.validator';
import { validFamily } from './helpers';

test('[frontend offline][validacao] cadastro valido completo retorna lista vazia', () => {
  assert.deepEqual(validarCadastroParaOffline(validFamily({ fotos: [], animais: [] })), []);
});

test('[frontend offline][validacao] falta moradia retorna erro claro', () => {
  assert.deepEqual(validarCadastroParaOffline(validFamily({ moradia: undefined })), ['Moradia é obrigatória']);
});

test('[frontend offline][validacao] falta endereco.rua retorna erro claro', () => {
  assert.deepEqual(validarCadastroParaOffline(validFamily({ endereco: { rua: '' } })), ['Rua é obrigatória']);
});

test('[frontend offline][validacao] grauRisco invalido retorna lista de valores aceitos', () => {
  assert.deepEqual(validarCadastroParaOffline(validFamily({ construcao: { grauRisco: 'R5' } })), [
    'Grau de risco deve ser R1, R2, R3 ou R4'
  ]);
});

test('[frontend offline][validacao] falta nome do responsavel retorna erro claro', () => {
  assert.deepEqual(validarCadastroParaOffline(validFamily({ responsavel: { nomeCompleto: '' } })), [
    'Nome do responsável é obrigatório'
  ]);
});

test('[frontend offline][validacao] multiplos erros sao retornados juntos', () => {
  assert.deepEqual(validarCadastroParaOffline({}), [
    'ID do profissional deve ser um número inteiro positivo',
    'Moradia é obrigatória',
    'Endereço é obrigatório',
    'Construção é obrigatória',
    'Área de risco é obrigatória',
    'Responsável é obrigatório'
  ]);
});

test('[frontend offline][validacao] payload null retorna erro de objeto', () => {
  assert.deepEqual(validarCadastroParaOffline(null), ['Cadastro deve ser um objeto']);
});
