import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildHistoryEntries, flattenObject } from '../src/utils/auditoria.util';
import { calculateAge, calculateAgeGroups, emptyAgeGroups, getAgeGroup } from '../src/utils/idade.util';
import { csvValue, toCsv } from '../src/utils/csv.util';
import { createHttpError } from '../src/utils/http.util';
import { getDatabaseConfig } from '../src/config/banco.config';
import { toReportFilters, validateReportFilters } from '../src/dtos/relatorio.dto';
import { assertCanEdit, assertCanExport, assertCanInactivate, getPermissions } from '../src/services/usuario.service';

// Migration e utilitarios puros entram nesta suite para proteger regras sem subir banco.
const migrationSql = readFileSync('src/database/migration/migracao.sql', 'utf8');

test('[utils idade][RN13] calcula idade antes do aniversario', () => {
  assert.equal(calculateAge('2000-12-10', new Date('2026-05-26T00:00:00')), 25);
});

test('[utils idade][RN13] calcula idade depois do aniversario', () => {
  assert.equal(calculateAge('2000-01-10', new Date('2026-05-26T00:00:00')), 26);
});

test('[utils idade][RN13] data invalida retorna zero', () => {
  assert.equal(calculateAge('data-invalida'), 0);
});

test('[utils idade][RN13] classifica faixa 0-5', () => {
  assert.equal(getAgeGroup('2024-01-01', new Date('2026-05-26T00:00:00')), '0-5');
});

test('[utils idade][RN13] classifica faixa 6-11', () => {
  assert.equal(getAgeGroup('2018-01-01', new Date('2026-05-26T00:00:00')), '6-11');
});

test('[utils idade][RN13] classifica faixa 12-17', () => {
  assert.equal(getAgeGroup('2010-01-01', new Date('2026-05-26T00:00:00')), '12-17');
});

test('[utils idade][RN13] classifica faixa 18-59', () => {
  assert.equal(getAgeGroup('1990-01-01', new Date('2026-05-26T00:00:00')), '18-59');
});

test('[utils idade][RN13] classifica faixa 60+', () => {
  assert.equal(getAgeGroup('1950-01-01', new Date('2026-05-26T00:00:00')), '60+');
});

test('[utils idade][RN13] gera grupos vazios', () => {
  assert.deepEqual(emptyAgeGroups(), { '0-5': 0, '6-11': 0, '12-17': 0, '18-59': 0, '60+': 0 });
});

test('[utils idade][RN13] agrega faixas etarias', () => {
  assert.deepEqual(calculateAgeGroups(['2024-01-01', '2018-01-01', '2010-01-01', '1990-01-01', '1950-01-01'], new Date('2026-05-26T00:00:00')), {
    '0-5': 1,
    '6-11': 1,
    '12-17': 1,
    '18-59': 1,
    '60+': 1
  });
});

test('[utils csv][RF019] escapa aspas', () => {
  assert.equal(csvValue('Maria "A"'), '"Maria ""A"""');
});

test('[utils csv][RF019] serializa nulo como vazio', () => {
  assert.equal(csvValue(null), '""');
});

test('[utils csv][RF019] monta cabecalho e linhas', () => {
  const csv = toCsv([{ id: '1', nome: 'Maria' }], [{ key: 'id', header: 'id' }, { key: 'nome', header: 'nome' }]);
  assert.equal(csv, '"id";"nome"\n"1";"Maria"');
});

test('[GET /relatorios/exportar][RF019] filtros ignoram paginacao', () => {
  const filters = toReportFilters({
    nome: 'Maria',
    bairro: 'Centro',
    area_risco: 'Area 1',
    setor_risco: 'Setor 1',
    grau_risco: 'R4',
    vulnerabilidade: 'visual',
    tipo_mobilidade: 'acamado',
    tipo_deficiencia: 'motora',
    gestante: 'true',
    lactante: 'false',
    crianca: 'true',
    idoso: 'false',
    chefe_familia: 'Maria',
    data_alteracao: '2026-06-02',
    status: 'ativo',
    prioridade: 'alta',
    incluir_inativos: 'true',
    pagina: 'abc',
    limite: '1'
  });

  assert.deepEqual(filters, {
    bairro: 'Centro',
    vulnerabilidade: 'visual',
    crianca: true,
    idoso: false,
    chefeFamilia: 'Maria',
    dataAlteracao: '2026-06-02',
    status: 'ativo',
    incluirInativos: true
  });
  assert.deepEqual(validateReportFilters({ pagina: 'abc', limite: '0' }), []);
  assert.deepEqual(validateReportFilters({ area_risco: 'x', setor_risco: 'y', grau_risco: 'R9', tipo_mobilidade: 'x', gestante: 'sim', prioridade: 'urgente' }), []);
  assert.deepEqual(validateReportFilters({ crianca: 'sim', idoso: 'nao' }), ['crianca deve ser true ou false', 'idoso deve ser true ou false']);
  assert.deepEqual(validateReportFilters({ data_alteracao: 'data-invalida', status: 'arquivado' }), ['data_alteracao deve ser uma data valida', 'status deve ser ativo ou inativo']);
});

test('[utils auditoria][RN09] achata objeto simples', () => {
  assert.deepEqual(flattenObject({ moradia: { status: 'ativo' } }), { 'moradia.status': 'ativo' });
});

test('[utils auditoria][RN09] preserva array como valor auditavel', () => {
  assert.deepEqual(flattenObject({ membros: [{ id: '1' }] }), { membros: [{ id: '1' }] });
});

test('[utils auditoria][RN09] cria entrada para campo alterado', () => {
  const entries = buildHistoryEntries(
    { moradia: { status: 'ativo' } },
    { moradia: { status: 'inativo' } },
    { idMoradia: '1', idProfissional: '2', motivoAlteracao: 'teste' }
  );
  assert.equal(entries.length, 1);
  assert.equal(entries[0].campoAlterado, 'moradia.status');
  assert.equal(entries[0].valorAnterior, 'ativo');
  assert.equal(entries[0].valorNovo, 'inativo');
});

test('[utils auditoria][RN09] ignora campos sem alteracao', () => {
  const entries = buildHistoryEntries({ nome: 'Maria' }, { nome: 'Maria' }, { idMoradia: '1', idProfissional: '2', motivoAlteracao: 'teste' });
  assert.equal(entries.length, 0);
});

test('[utils http] cria HttpError com status e detalhes', () => {
  const error = createHttpError(400, 'Erro teste', ['detalhe']);
  assert.equal(error.statusCode, 400);
  assert.equal(error.message, 'Erro teste');
  assert.deepEqual(error.details, ['detalhe']);
});

test('[config banco] expoe provider Supabase', () => {
  assert.equal(getDatabaseConfig().provider, 'supabase');
});

test('[config banco] expoe obrigatoriedade do Supabase', () => {
  assert.equal(getDatabaseConfig().supabaseRequired, true);
});

test('[config banco] normaliza pooler mode desconhecido', () => {
  const original = process.env.SUPABASE_POOLER_MODE;
  process.env.SUPABASE_POOLER_MODE = 'invalid';
  assert.equal(getDatabaseConfig().poolerMode, 'unknown');
  process.env.SUPABASE_POOLER_MODE = original;
});

test('[config banco] reconhece pooler por DATABASE_URL', () => {
  const original = process.env.DATABASE_URL;
  process.env.DATABASE_URL = 'postgres://user:pass@host:6543/postgres';
  assert.equal(getDatabaseConfig().poolerConfigured, true);
  process.env.DATABASE_URL = original;
});

test('[database DER] migration remove tabela MEMBRO do modelo antigo', () => {
  assert.equal(migrationSql.includes('CREATE TABLE IF NOT EXISTS "MEMBRO"'), false);
});

test('[database DER] migration usa CHEFE_FAMILIA do DER novo', () => {
  assert.ok(migrationSql.includes('CREATE TABLE IF NOT EXISTS "CHEFE_FAMILIA"'));
});

test('[database DER] migration usa VINCULO_MORADIA_PESSOA para vinculo e historico', () => {
  assert.ok(migrationSql.includes('CREATE TABLE IF NOT EXISTS "VINCULO_MORADIA_PESSOA"'));
  assert.equal(migrationSql.includes('CREATE TABLE IF NOT EXISTS "HISTORICO_ALTERACAO"'), false);
});

test('[database offline] migration adiciona metadados de versionamento em MORADIA', () => {
  assert.ok(migrationSql.includes('versao INTEGER NOT NULL DEFAULT 1'));
  assert.ok(migrationSql.includes('ADD COLUMN IF NOT EXISTS versao INTEGER NOT NULL DEFAULT 1'));
  assert.ok(migrationSql.includes('ultima_mutacao_cliente VARCHAR(100)'));
  assert.ok(migrationSql.includes('ADD COLUMN IF NOT EXISTS ultima_mutacao_cliente VARCHAR(100)'));
});

test('[database offline] migration cria trigger idempotente para atualizar versao da MORADIA', () => {
  assert.ok(migrationSql.includes('CREATE OR REPLACE FUNCTION atualizar_metadados_moradia()'));
  assert.ok(migrationSql.includes('NEW.data_atualizacao = CURRENT_TIMESTAMP'));
  assert.ok(migrationSql.includes('NEW.versao = COALESCE(OLD.versao, 1) + 1'));
  assert.ok(migrationSql.includes("tgname = 'trg_moradia_atualizar_metadados'"));
  assert.ok(migrationSql.includes('CREATE TRIGGER trg_moradia_atualizar_metadados'));
});

test('[GET /usuarios/permissoes][RF008/RN10] perfil gestor tem permissoes administrativas', () => {
  const result = getPermissions('gestor');
  assert.equal(result.perfil, 'gestor');
  assert.ok(result.permissoes.includes('familias:editar'));
  assert.ok(result.permissoes.includes('familias:inativar'));
});

test('[GET /usuarios/permissoes][RF008/RN10] perfil analista exporta relatorios', () => {
  const result = getPermissions('analista');
  assert.ok(result.permissoes.includes('relatorios:exportar'));
});

test('[GET /usuarios/permissoes][RF008/RN10] perfil agente vira agente_campo', () => {
  assert.equal(getPermissions('agente').perfil, 'agente_campo');
});

test('[GET /usuarios/permissoes][RF008/RN10] perfil desconhecido cai para agente_campo', () => {
  assert.equal(getPermissions('desconhecido').perfil, 'agente_campo');
});

test('[permissoes][RN10] gestor pode editar', () => {
  assert.doesNotThrow(() => assertCanEdit('gestor'));
});

test('[permissoes][RN10] agente pode editar cadastro de campo', () => {
  assert.doesNotThrow(() => assertCanEdit('agente_campo'));
});

test('[permissoes][RN10] analista nao pode editar', () => {
  assert.throws(() => assertCanEdit('analista'), /Perfil sem permissao para editar/);
});

test('[permissoes][RN10] gestor pode inativar', () => {
  assert.doesNotThrow(() => assertCanInactivate('gestor'));
});

test('[permissoes][RN10] agente pode inativar cadastro de campo', () => {
  assert.doesNotThrow(() => assertCanInactivate('agente_campo'));
});

test('[permissoes][RN10] analista nao pode inativar', () => {
  assert.throws(() => assertCanInactivate('analista'), /Perfil sem permissao para inativar/);
});

test('[permissoes][RN10] gestor pode exportar', () => {
  assert.doesNotThrow(() => assertCanExport('gestor'));
});

test('[permissoes][RN10] analista pode exportar', () => {
  assert.doesNotThrow(() => assertCanExport('analista'));
});

test('[permissoes][RN10] agente nao pode exportar', () => {
  assert.throws(() => assertCanExport('agente_campo'), /Perfil sem permissao para exportar/);
});
