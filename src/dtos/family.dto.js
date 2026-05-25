const { normalizeMobility } = require('../models/family.model');

const VALID_RISK_LEVELS = ['R1', 'R2', 'R3', 'R4'];
const VALID_MOBILITY_TYPES = ['normal', 'reduzida', 'mobilidade_reduzida', 'acamado'];

function validateCreateFamilyDto(payload) {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Body deve ser um objeto JSON'];
  }

  if (!payload.responsavel?.nomeCompleto) {
    errors.push('responsavel.nomeCompleto e obrigatorio');
  }

  if (!payload.moradia || typeof payload.moradia !== 'object') {
    errors.push('moradia e obrigatoria (RN01)');
  }

  if (!payload.endereco || typeof payload.endereco !== 'object') {
    errors.push('endereco e obrigatorio para cadastro georreferenciado');
  }

  if (payload.moradia?.grauRisco && !VALID_RISK_LEVELS.includes(payload.moradia.grauRisco)) {
    errors.push('moradia.grauRisco deve ser R1, R2, R3 ou R4');
  }

  if (!Array.isArray(payload.moradores) || payload.moradores.length === 0) {
    errors.push('moradores deve conter pelo menos um morador');
  } else {
    payload.moradores.forEach((morador, index) => {
      if (!morador.nomeCompleto) {
        errors.push(`moradores[${index}].nomeCompleto e obrigatorio`);
      }

      const mobility = morador.vulnerabilidade?.tipoMobilidade;
      if (mobility && !VALID_MOBILITY_TYPES.includes(mobility)) {
        errors.push(`moradores[${index}].vulnerabilidade.tipoMobilidade invalido`);
      }
    });
  }

  return errors;
}

function validateSyncFamiliesDto(payload) {
  if (!payload || !Array.isArray(payload.cadastros)) {
    return ['cadastros deve ser um array'];
  }

  if (payload.cadastros.length === 0) {
    return ['cadastros deve conter pelo menos um item'];
  }

  return payload.cadastros.flatMap((cadastro, index) => {
    return validateCreateFamilyDto(cadastro).map((error) => `cadastros[${index}]: ${error}`);
  });
}

function validateHealthDto(payload) {
  const errors = [];

  if (!payload || typeof payload !== 'object') {
    return ['Body deve ser um objeto JSON'];
  }

  if (!payload.moradorId && !payload.pessoaId) {
    errors.push('moradorId ou pessoaId e obrigatorio');
  }

  const mobility = payload.tipoMobilidade || payload.tipo_mobilidade;
  if (mobility && !VALID_MOBILITY_TYPES.includes(mobility)) {
    errors.push('tipoMobilidade invalido');
  }

  const periodoGestacional = payload.periodoGestacional || payload.periodo_gestacional;
  if (payload.gestante === true && !periodoGestacional) {
    errors.push('periodoGestacional e obrigatorio quando gestante=true (RN11)');
  }

  const periodoAmamentacao = payload.periodoAmamentacao || payload.periodo_amamentacao;
  if (payload.lactante === true && !periodoAmamentacao) {
    errors.push('periodoAmamentacao e obrigatorio quando lactante=true (RN11)');
  }

  return errors;
}

function toHealthDto(payload) {
  return {
    moradorId: payload.moradorId || payload.pessoaId,
    tipoMobilidade: normalizeMobility(payload.tipoMobilidade || payload.tipo_mobilidade),
    tipoDeficiencia: payload.tipoDeficiencia || payload.tipo_deficiencia || 'nenhuma',
    observacao: payload.observacao || null,
    necessitaMedicacao: Boolean(payload.necessitaMedicacao || payload.necessita_medicacao),
    medicacao: payload.medicacao || null,
    gestante: Boolean(payload.gestante),
    periodoGestacional: payload.periodoGestacional || payload.periodo_gestacional || null,
    lactante: Boolean(payload.lactante),
    periodoAmamentacao: payload.periodoAmamentacao || payload.periodo_amamentacao || null
  };
}

function toCreateFamilyDto(payload) {
  return {
    ...payload,
    moradores: payload.moradores.map((morador) => ({
      ...morador,
      vulnerabilidade: {
        ...morador.vulnerabilidade,
        tipoMobilidade: normalizeMobility(morador.vulnerabilidade?.tipoMobilidade)
      }
    }))
  };
}

module.exports = {
  toCreateFamilyDto,
  toHealthDto,
  validateCreateFamilyDto,
  validateHealthDto,
  validateSyncFamiliesDto
};
