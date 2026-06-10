import test from 'node:test';
import assert from 'node:assert/strict';
import {
  toAnimalDto,
  toCreateFamilyDto,
  toFamilyFilters,
  toHealthDto,
  toPhotoDto,
  toSyncOperationsDto,
  toUpdateFamilyDto,
  validateAnimalDto,
  validateFamilyFilters,
  validateCreateFamilyDto,
  validateHealthDto,
  validatePhotoDto,
  validateSyncFamiliesDto,
  validateSyncOperationsDto,
  validateUpdateFamilyDto
} from '../src/dtos/familia.dto';
import {
  calculatePriorityFromInputs,
  calculatePriorityFromPayload,
  calculatePriorityScoreFromInputs,
  calculatePriorityScoreFromPayload,
  normalizeMobility,
  normalizeVulnerability
} from '../src/utils/prioridade.util';
import { validFamily } from './helpers';

// Suite de unidade: valida contrato dos DTOs e regra de prioridade sem acessar banco.
test('[POST /familias][RF001/RN01] aceita payload completo de familia', () => {
  assert.deepEqual(validateCreateFamilyDto(validFamily()), []);
});

test('[POST /familias][RF001/RN01] exige body objeto', () => {
  assert.ok(validateCreateFamilyDto(null).includes('Body deve ser um objeto JSON'));
});

test('[POST /familias][RF001/RN01] exige idProfissional positivo', () => {
  const errors = validateCreateFamilyDto(validFamily({ idProfissional: 0 }));
  assert.ok(errors.includes('idProfissional deve ser um numero inteiro positivo'));
});

test('[POST /familias][RF001/RN01] exige moradia para iniciar cadastro', () => {
  const payload = validFamily();
  delete payload.moradia;
  assert.ok(validateCreateFamilyDto(payload).includes('moradia e obrigatoria (RN01)'));
});

test('[POST /familias][RF001/RN01] exige endereco para iniciar cadastro', () => {
  const payload = validFamily();
  delete payload.endereco;
  const errors = validateCreateFamilyDto(payload);
  assert.ok(errors.includes('endereco e obrigatorio para iniciar o cadastro (RN01)'));
});

test('[POST /familias][RF001] exige rua numero e bairro do endereco', () => {
  const payload = validFamily({ endereco: { rua: '', numero: '', bairro: '' } });
  const errors = validateCreateFamilyDto(payload);
  assert.ok(errors.includes('endereco.rua e obrigatorio'));
  assert.ok(errors.includes('endereco.numero e obrigatorio'));
  assert.ok(errors.includes('endereco.bairro e obrigatorio'));
});

test('[POST /familias][RN14] exige justificativa quando localizacao manual for usada', () => {
  const payload = validFamily({ endereco: { localizacaoManual: true, justificativaLocalizacaoManual: '' } });
  assert.ok(validateCreateFamilyDto(payload).some((error) => error.includes('RN14')));
});

test('[POST /familias][RF015/RN07] exige construcao', () => {
  const payload = validFamily();
  delete payload.construcao;
  assert.ok(validateCreateFamilyDto(payload).includes('construcao e obrigatoria'));
});

test('[POST /familias][RF015] valida tipo de construcao', () => {
  const errors = validateCreateFamilyDto(validFamily({ construcao: { tipoConstrucao: 'barro' } }));
  assert.ok(errors.includes('construcao.tipoConstrucao invalido'));
});

test('[POST /familias][RF015] valida uso do imovel', () => {
  const errors = validateCreateFamilyDto(validFamily({ construcao: { usoImovel: 'industrial' } }));
  assert.ok(errors.includes('construcao.usoImovel invalido'));
});

test('[POST /familias][RF015] valida condicao de ocupacao', () => {
  const errors = validateCreateFamilyDto(validFamily({ construcao: { condicaoOcupacao: 'financiado' } }));
  assert.ok(errors.includes('construcao.condicaoOcupacao invalida'));
});

test('[POST /familias][RF016/RN07] valida grau de risco R1-R4', () => {
  const errors = validateCreateFamilyDto(validFamily({ construcao: { grauRisco: 'R5' } }));
  assert.ok(errors.some((error) => error.includes('RN07')));
});

test('[POST /familias][RF016/RN07] exige area de risco', () => {
  const payload = validFamily({ avaliacaoRisco: { areaRisco: '' } });
  delete payload.moradia.setorRisco;
  assert.ok(validateCreateFamilyDto(payload).includes('avaliacaoRisco.areaRisco e obrigatorio'));
});

test('[POST /familias][RF014] exige dados basicos do responsavel', () => {
  const payload = validFamily();
  payload.responsavel = {};
  const errors = validateCreateFamilyDto(payload);
  assert.ok(errors.includes('responsavel.nomeCompleto e obrigatorio'));
  assert.ok(errors.includes('responsavel.dataNascimento e obrigatorio'));
  assert.ok(errors.includes('responsavel.sexo deve ser masculino, feminino ou nao_informado'));
});

test('[POST /familias][RN12] exige parentesco dos membros', () => {
  const errors = validateCreateFamilyDto(validFamily({ moradores: [{ nomeCompleto: 'Ana', dataNascimento: '2010-01-01', sexo: 'feminino' }] }));
  assert.ok(errors.includes('membros[0].parentesco e obrigatorio (RN12)'));
});

test('[POST /familias][RN12] valida parentesco dos membros', () => {
  const errors = validateCreateFamilyDto(validFamily({ moradores: [{ nomeCompleto: 'Ana', dataNascimento: '2010-01-01', sexo: 'feminino', parentesco: 'vizinho' }] }));
  assert.ok(errors.includes('membros[0].parentesco invalido'));
});

test('[POST /familias][RF004/RN06] valida tipo de mobilidade nos membros', () => {
  const errors = validateCreateFamilyDto(validFamily({ moradores: [{ nomeCompleto: 'Ana', dataNascimento: '2010-01-01', sexo: 'feminino', parentesco: 'filha', vulnerabilidade: { tipoMobilidade: 'cadeirante' } }] }));
  assert.ok(errors.includes('membros[0].vulnerabilidade.tipoMobilidade invalido'));
});

test('[POST /familias][RF009/RN11] valida periodo gestacional da responsavel', () => {
  const errors = validateCreateFamilyDto(validFamily({ responsavel: { vulnerabilidade: { gestante: true } } }));
  assert.ok(errors.includes('responsavel.vulnerabilidade.periodoGestacional e obrigatorio quando gestante=true (RN11)'));
});

test('[POST /familias][RF009/RN11] valida periodo de amamentacao da responsavel', () => {
  const errors = validateCreateFamilyDto(validFamily({ responsavel: { vulnerabilidade: { lactante: true } } }));
  assert.ok(errors.includes('responsavel.vulnerabilidade.periodoAmamentacao e obrigatorio quando lactante=true (RN11)'));
});

test('[POST /familias][RF013] valida fotos no cadastro completo', () => {
  const errors = validateCreateFamilyDto(validFamily({ fotos: [{ tipo: 'selfie', url: '' }] }));
  assert.ok(errors.includes('fotos[0]: tipo de foto invalido'));
  assert.ok(errors.includes('fotos[0]: url da foto e obrigatoria'));
});

test('[POST /familias][RF013] exige fotos como array', () => {
  const errors = validateCreateFamilyDto(validFamily({ fotos: { tipo: 'fachada', url: 'x' } }));
  assert.ok(errors.includes('fotos deve ser um array'));
});

test('[POST /familias][RF018/RN16] exige especie dos animais no cadastro completo', () => {
  const errors = validateCreateFamilyDto(validFamily({ animais: [{ quantidade: 2 }] }));
  assert.ok(errors.includes('animais[0]: especie e obrigatoria (RN16)'));
});

test('[POST /familias/:id/animais][RF018/RN16] valida especie, porte e quantidade', () => {
  const errors = validateAnimalDto({ especie: 'cavalo', porte: 'gigante', quantidade: 'muitos' });

  assert.ok(errors.includes('especie invalida'));
  assert.ok(errors.includes('porte invalido'));
  assert.ok(errors.includes('quantidade deve ser um numero inteiro positivo'));
});

test('[POST /familias][DTO] normaliza payload camelCase para CreateFamilyDto', () => {
  const dto = toCreateFamilyDto(validFamily({ offlineId: 'offline-1' }));
  assert.equal(dto.idProfissional, 1);
  assert.equal(dto.offlineId, 'offline-1');
  assert.equal(dto.membros[0].parentesco, 'filho');
  assert.equal(dto.responsavel.vulnerabilidade.tipoMobilidade, 'normal');
});

test('[POST /familias][DTO] aceita aliases snake_case no payload', () => {
  const payload = validFamily({
    id_profissional: 2,
    construcao: { numero_pavimentos: '2', tipo_construcao: 'misto', uso_imovel: 'misto', condicao_ocupacao: 'cedido', grau_risco: 'R4' },
    avaliacaoRisco: { area_risco: 'Area 2', historico_ocorrencias: 'Deslizamento' }
  });
  delete payload.idProfissional;
  delete payload.construcao.numeroPavimentos;
  delete payload.construcao.tipoConstrucao;
  delete payload.construcao.usoImovel;
  delete payload.construcao.condicaoOcupacao;
  delete payload.construcao.grauRisco;
  delete payload.avaliacaoRisco.areaRisco;
  const dto = toCreateFamilyDto(payload);
  assert.equal(dto.idProfissional, 2);
  assert.equal(dto.construcao.numeroPavimentos, '2');
  assert.equal(dto.avaliacaoRisco.areaRisco, 'Area 2');
});

test('[POST /familias/sincronizar][RF002/RN03] exige cadastros como array', () => {
  assert.deepEqual(validateSyncFamiliesDto({ cadastros: 'x' }), ['cadastros deve ser um array']);
});

test('[POST /familias/sincronizar][RF002/RN03] exige ao menos um cadastro', () => {
  assert.deepEqual(validateSyncFamiliesDto({ cadastros: [] }), ['cadastros deve conter pelo menos um item']);
});

test('[POST /familias/sincronizar][RF002/RN03] aceita lote de cadastros', () => {
  assert.deepEqual(validateSyncFamiliesDto({ cadastros: [validFamily()] }), []);
});

test('[POST /familias/sincronizar-operacoes][RF002/sincronizacao offline] exige operacoes como array', () => {
  assert.deepEqual(validateSyncOperationsDto({ operacoes: 'x' }), ['operacoes deve ser um array']);
});

test('[POST /familias/sincronizar-operacoes][RF002/sincronizacao offline] exige ao menos uma operacao', () => {
  assert.deepEqual(validateSyncOperationsDto({ operacoes: [] }), ['operacoes deve conter pelo menos um item']);
});

test('[POST /familias/sincronizar-operacoes][RF002/sincronizacao offline] normaliza aliases da fila offline', () => {
  const dto = toSyncOperationsDto({
    operacoes: [{
      client_mutation_id: 'op-001',
      tipo: 'atualizar_residencia',
      id_moradia: 10,
      base_version: '3',
      payload: { endereco: { rua: 'Rua Atualizada' } }
    }]
  });

  assert.equal(dto.operacoes[0].clientMutationId, 'op-001');
  assert.equal(dto.operacoes[0].tipo, 'atualizar_residencia');
  assert.equal(dto.operacoes[0].idMoradia, '10');
  assert.equal(dto.operacoes[0].baseVersion, 3);
  assert.deepEqual(dto.operacoes[0].payload, { endereco: { rua: 'Rua Atualizada' } });
});

test('[POST /familias/prioridade][RF005/RN06] normaliza mobilidade_reduzida para reduzida', () => {
  assert.equal(normalizeMobility('mobilidade_reduzida'), 'reduzida');
});

test('[POST /familias/prioridade][RF005/RN06] mobilidade reduzida gera prioridade maxima', () => {
  assert.equal(calculatePriorityFromInputs([{ tipoMobilidade: 'reduzida' }]), 'maxima');
});

test('[POST /familias/prioridade][RF005/RN06] acamado gera prioridade maxima', () => {
  assert.equal(calculatePriorityFromInputs([{ tipoMobilidade: 'acamado' }]), 'maxima');
});

test('[POST /familias][RF018/RN16] exige animais como array', () => {
  const errors = validateCreateFamilyDto(validFamily({ animais: { especie: 'cao' } }));
  assert.ok(errors.includes('animais deve ser um array'));
});

test('[GET /familias][filtros] valida paginacao, booleanos e enums', () => {
  const errors = validateFamilyFilters({
    pagina: 'abc',
    limite: '0',
    incluir_inativos: 'talvez',
    grau_risco: 'R9',
    tipo_mobilidade: 'cadeirante',
    prioridade: 'urgente',
    gestante: 'sim'
  });

  assert.ok(errors.includes('pagina deve ser um numero inteiro positivo'));
  assert.ok(errors.includes('limite deve ser um numero inteiro positivo'));
  assert.ok(errors.includes('incluir_inativos deve ser true ou false'));
  assert.ok(errors.includes('grau_risco deve ser R1, R2, R3 ou R4'));
  assert.ok(errors.includes('tipo_mobilidade invalido'));
  assert.ok(errors.includes('prioridade deve ser baixa, media, alta ou maxima'));
  assert.ok(errors.includes('gestante deve ser true ou false'));
});

test('[PUT /familias/:id][DTO] valida campos de atualizacao', () => {
  const errors = validateUpdateFamilyDto({
    construcao: { grauRisco: 'R9', tipoConstrucao: 'barro' },
    responsavel: { sexo: 'x', vulnerabilidade: { tipoMobilidade: 'cadeirante' } },
    membros: [{ parentesco: 'vizinho', situacaoOperacional: 'mudou' }]
  });

  assert.ok(errors.includes('construcao.grauRisco deve ser R1, R2, R3 ou R4 (RN07)'));
  assert.ok(errors.includes('construcao.tipoConstrucao invalido'));
  assert.ok(errors.includes('responsavel.sexo deve ser masculino, feminino ou nao_informado'));
  assert.ok(errors.includes('responsavel.vulnerabilidade.tipoMobilidade invalido'));
  assert.ok(errors.includes('membros[0].parentesco invalido'));
  assert.ok(errors.includes('membros[0].situacaoOperacional invalida'));
});

test('[POST /familias/prioridade][RF005] muitas criancas pequenas geram prioridade maxima', () => {
  const childBirthYear = new Date().getFullYear() - 7;
  const crianca = {
    dataNascimento: `${childBirthYear}-01-01`,
    tipoMobilidade: 'normal' as const,
    tipoDeficiencia: 'nenhuma'
  };

  assert.equal(calculatePriorityFromInputs([crianca, crianca, crianca, crianca], 'R1'), 'maxima');
});

test('[POST /familias/prioridade][RF005] idoso com baixa locomocao gera prioridade maxima', () => {
  assert.equal(calculatePriorityFromInputs([{
    dataNascimento: '1940-01-01',
    tipoMobilidade: 'reduzida',
    tipoDeficiencia: 'nenhuma'
  }], 'R1'), 'maxima');
});

test('[POST /familias/prioridade][RF005] doenca que dificulta resgate aumenta pontuacao', () => {
  const semCondicao = calculatePriorityScoreFromInputs([{ tipoMobilidade: 'normal', tipoDeficiencia: 'nenhuma' }], 'R2');
  const comCondicao = calculatePriorityScoreFromInputs([{
    tipoMobilidade: 'normal',
    tipoDeficiencia: 'nenhuma',
    necessitaMedicacao: true,
    observacao: 'Doenca respiratoria dificulta deslocamento em evacuacao'
  }], 'R2');

  assert.ok(comCondicao > semCondicao);
  assert.equal(calculatePriorityFromInputs([{
    tipoMobilidade: 'normal',
    tipoDeficiencia: 'nenhuma',
    necessitaMedicacao: true,
    observacao: 'Doenca respiratoria dificulta deslocamento em evacuacao'
  }], 'R2'), 'media');
});

test('[POST /familias/prioridade][RF005/RN07] R4 sem mobilidade gera alta', () => {
  assert.equal(calculatePriorityFromInputs([{ tipoMobilidade: 'normal' }], 'R4'), 'alta');
});

test('[POST /familias/prioridade][RF005/RN07] R3 sem mobilidade gera media', () => {
  assert.equal(calculatePriorityFromInputs([{ tipoMobilidade: 'normal' }], 'R3'), 'media');
});

test('[POST /familias/prioridade][RF005/RN07] R1/R2 sem mobilidade gera baixa', () => {
  assert.equal(calculatePriorityFromInputs([{ tipoMobilidade: 'normal' }], 'R2'), 'baixa');
});

test('[POST /familias/prioridade][RF005] prioridade por payload considera responsavel', () => {
  const dto = toCreateFamilyDto(validFamily({ responsavel: { vulnerabilidade: { tipoMobilidade: 'reduzida' } } }));
  assert.equal(calculatePriorityFromPayload(dto), 'maxima');
});

test('[POST /familias/prioridade][RF005] prioridade por payload considera membros', () => {
  const dto = toCreateFamilyDto(validFamily({ moradores: [{ nomeCompleto: 'Ana', dataNascimento: '2010-01-01', sexo: 'feminino', parentesco: 'filha', vulnerabilidade: { tipoMobilidade: 'acamado' } }] }));
  assert.equal(calculatePriorityFromPayload(dto), 'maxima');
});

test('[POST /familias/prioridade][RF005] acamado tem pontuacao maior que mobilidade reduzida', () => {
  const acamado = calculatePriorityScoreFromInputs([{ tipoMobilidade: 'acamado' }], 'R1');
  const reduzida = calculatePriorityScoreFromInputs([{ tipoMobilidade: 'reduzida' }], 'R1');
  assert.ok(acamado > reduzida);
});

test('[POST /familias/prioridade][RF005] PCD em R4 fica acima de R4 simples', () => {
  const comDeficiencia = calculatePriorityScoreFromInputs([{ tipoMobilidade: 'normal', tipoDeficiencia: 'motora' }], 'R4');
  const semDeficiencia = calculatePriorityScoreFromInputs([{ tipoMobilidade: 'normal', tipoDeficiencia: 'nenhuma' }], 'R4');
  assert.ok(comDeficiencia > semDeficiencia);
});

test('[POST /familias/prioridade][RF005] pontuacao por payload soma risco e vulnerabilidades', () => {
  const dto = toCreateFamilyDto(validFamily({
    construcao: { grauRisco: 'R4' },
    moradores: [],
    responsavel: { vulnerabilidade: { tipoMobilidade: 'normal', tipoDeficiencia: 'visual', necessitaMedicacao: true } }
  }));
  assert.equal(calculatePriorityScoreFromPayload(dto), 140);
});

test('[POST /familias/prioridade][RF005] vulnerabilidade padrao e normal sem deficiencia', () => {
  assert.deepEqual(normalizeVulnerability(), {
    tipoMobilidade: 'normal',
    tipoDeficiencia: 'nenhuma',
    observacao: null,
    necessitaMedicacao: false,
    medicacao: null,
    gestante: false,
    periodoGestacional: null,
    lactante: false,
    periodoAmamentacao: null
  });
});

test('[POST /familias/:id/saude][RF004/RF009] exige pessoaId ou moradorId', () => {
  assert.ok(validateHealthDto({ tipoMobilidade: 'normal' }).includes('pessoaId e obrigatorio'));
});

test('[POST /familias/:id/saude][RN11] exige periodo gestacional quando gestante', () => {
  assert.ok(validateHealthDto({ pessoaId: '1', gestante: true }).some((error) => error.includes('periodoGestacional')));
});

test('[POST /familias/:id/saude][RN11] exige periodo amamentacao quando lactante', () => {
  assert.ok(validateHealthDto({ pessoaId: '1', lactante: true }).some((error) => error.includes('periodoAmamentacao')));
});

test('[POST /familias/:id/saude][RF004] converte payload snake_case para HealthDto', () => {
  const dto = toHealthDto({ pessoa_id: 7, tipo_mobilidade: 'mobilidade_reduzida', tipo_deficiencia: 'motora', necessita_medicacao: true });
  assert.equal(dto.pessoaId, '7');
  assert.equal(dto.tipoMobilidade, 'reduzida');
  assert.equal(dto.tipoDeficiencia, 'motora');
  assert.equal(dto.necessitaMedicacao, true);
});

test('[POST /familias/:id/fotos][RF013] aceita tipo e url validos', () => {
  assert.deepEqual(validatePhotoDto({ tipo: 'fachada', url: 'https://foto.test/a.jpg' }), []);
});

test('[POST /familias/:id/fotos][RF013] rejeita tipo invalido', () => {
  assert.ok(validatePhotoDto({ tipo: 'panorama', url: 'x' }).includes('tipo de foto invalido'));
});

test('[POST /familias/:id/fotos][RF013] rejeita url vazia', () => {
  assert.ok(validatePhotoDto({ tipo: 'fachada' }).includes('url da foto e obrigatoria'));
});

test('[POST /familias/:id/fotos][RF013] mapeia foto DTO', () => {
  assert.deepEqual(toPhotoDto({ tipo: 'entorno', url: 'https://foto.test/b.jpg' }), { tipo: 'entorno', url: 'https://foto.test/b.jpg' });
});

test('[POST /familias/:id/animais][RF018/RN16] mapeia quantidade padrao', () => {
  assert.deepEqual(toAnimalDto({ especie: 'cao' }), { especie: 'cao', porte: null, quantidade: 1, observacoes: null });
});

test('[POST /familias/:id/animais][RF018/RN16] mapeia campos completos', () => {
  assert.deepEqual(toAnimalDto({ especie: 'gato', porte: 'pequeno', quantidade: 2, observacoes: 'medroso' }), {
    especie: 'gato',
    porte: 'pequeno',
    quantidade: 2,
    observacoes: 'medroso'
  });
});

test('[GET /familias][RF010] normaliza paginacao e incluir inativos', () => {
  const filters = toFamilyFilters({ pagina: '2', limite: '50', incluir_inativos: 'true' });
  assert.equal(filters.pagina, 2);
  assert.equal(filters.limite, 50);
  assert.equal(filters.incluirInativos, true);
});

test('[GET /familias/busca][RF011/RF012] normaliza filtros operacionais', () => {
  const filters = toFamilyFilters({
    nome: 'Maria',
    bairro: 'Centro',
    area_risco: 'Area 1',
    setor_risco: 'Setor 1',
    grau_risco: 'R4',
    tipo_mobilidade: 'acamado',
    tipo_deficiencia: 'visual',
    gestante: 'true',
    lactante: 'false',
    prioridade: 'maxima'
  });
  assert.equal(filters.nome, 'Maria');
  assert.equal(filters.areaRisco, 'Area 1');
  assert.equal(filters.setorRisco, 'Setor 1');
  assert.equal(filters.gestante, true);
  assert.equal(filters.lactante, false);
});

test('[PUT /familias/:id][RF017/RN09] normaliza payload de atualizacao', () => {
  const dto = toUpdateFamilyDto({
    id_profissional: '3',
    motivo_alteracao: 'correcao',
    base_version: '7',
    client_mutation_id: 'mutacao-local-001',
    avaliacao_risco: { areaRisco: 'A2' },
    moradores: [{ id: '10' }]
  });
  assert.equal(dto.idProfissional, 3);
  assert.equal(dto.motivoAlteracao, 'correcao');
  assert.equal(dto.baseVersion, 7);
  assert.equal(dto.clientMutationId, 'mutacao-local-001');
  assert.deepEqual(dto.avaliacaoRisco, { areaRisco: 'A2' });
  assert.deepEqual(dto.membros, [{ id: '10' }]);
});

test('[PUT /familias/:id][offline conflitos] valida baseVersion positivo quando informado', () => {
  const errors = validateUpdateFamilyDto({ baseVersion: 0, clientMutationId: 'mutacao-local-001' });
  assert.ok(errors.includes('baseVersion deve ser um numero inteiro positivo'));
});
