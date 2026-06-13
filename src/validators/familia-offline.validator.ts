export const TIPOS_CONSTRUCAO_VALIDOS = ['alvenaria', 'madeira', 'misto', 'metalica', 'outro'] as const;
export const USOS_IMOVEL_VALIDOS = ['residencial', 'comercial', 'misto', 'abandonado'] as const;
export const CONDICOES_OCUPACAO_VALIDAS = ['proprio', 'alugado', 'cedido', 'irregular', 'invasao'] as const;
export const GRAUS_RISCO_VALIDOS = ['R1', 'R2', 'R3', 'R4'] as const;
export const SEXOS_VALIDOS = ['masculino', 'feminino', 'nao_informado'] as const;
export const PARENTESCOS_VALIDOS = [
  'conjuge',
  'filho',
  'filha',
  'pai',
  'mae',
  'irmao',
  'irma',
  'avo',
  'avoa',
  'neto',
  'neta',
  'tio',
  'tia',
  'sobrinho',
  'sobrinha',
  'outro_parente',
  'nao_parente'
] as const;

type CadastroOffline = Record<string, any>;

export function validarCadastroParaOffline(familia: any): string[] {
  const erros: string[] = [];

  if (!isObject(familia)) {
    return ['Cadastro deve ser um objeto'];
  }

  validarIdProfissional(familia, erros);
  validarMoradia(familia, erros);
  validarEndereco(familia, erros);
  validarConstrucao(familia, erros);
  validarAvaliacaoRisco(familia, erros);
  validarResponsavel(familia, erros);
  validarMoradores(familia, erros);
  validarArrayOpcional(familia.fotos, 'Fotos', erros);
  validarArrayOpcional(familia.animais, 'Animais', erros);

  return erros;
}

function validarIdProfissional(familia: CadastroOffline, erros: string[]) {
  const idProfissional = familia.idProfissional ?? familia.id_profissional;
  const idNumerico = Number(idProfissional);

  if (!Number.isInteger(idNumerico) || idNumerico <= 0) {
    erros.push('ID do profissional deve ser um número inteiro positivo');
  }
}

function validarMoradia(familia: CadastroOffline, erros: string[]) {
  if (!isObject(familia.moradia)) {
    erros.push('Moradia é obrigatória');
  }
}

function validarEndereco(familia: CadastroOffline, erros: string[]) {
  const endereco = familia.endereco;

  if (!isObject(endereco)) {
    erros.push('Endereço é obrigatório');
    return;
  }

  if (!hasValue(endereco.rua)) erros.push('Rua é obrigatória');
  if (!hasValue(endereco.numero)) erros.push('Número é obrigatório');
  if (!hasValue(endereco.bairro)) erros.push('Bairro é obrigatório');

  const localizacaoManual = endereco.localizacaoManual ?? endereco.localizacao_manual;
  const justificativa = endereco.justificativaLocalizacaoManual ?? endereco.justificativa_localizacao_manual;

  if (localizacaoManual === true && !hasValue(justificativa)) {
    erros.push('Justificativa da localização manual é obrigatória');
  }
}

function validarConstrucao(familia: CadastroOffline, erros: string[]) {
  const construcao = familia.construcao;

  if (!isObject(construcao)) {
    erros.push('Construção é obrigatória');
    return;
  }

  const numeroPavimentos = construcao.numeroPavimentos ?? construcao.numero_pavimentos;
  const tipoConstrucao = construcao.tipoConstrucao ?? construcao.tipo_construcao;
  const usoImovel = construcao.usoImovel ?? construcao.uso_imovel;
  const condicaoOcupacao = construcao.condicaoOcupacao || construcao.condicao_ocupacao || 'proprio';
  const grauRisco = construcao.grauRisco ?? construcao.grau_risco;

  if (!hasValue(numeroPavimentos)) erros.push('Número de pavimentos é obrigatório');

  if (!TIPOS_CONSTRUCAO_VALIDOS.includes(tipoConstrucao)) {
    erros.push('Tipo de construção deve ser alvenaria, madeira, misto, metálica ou outro');
  }

  if (!USOS_IMOVEL_VALIDOS.includes(usoImovel)) {
    erros.push('Uso do imóvel deve ser residencial, comercial, misto ou abandonado');
  }

  if (!CONDICOES_OCUPACAO_VALIDAS.includes(condicaoOcupacao)) {
    erros.push('Condição de ocupação deve ser próprio, alugado, cedido, irregular ou invasão');
  }

  if (!GRAUS_RISCO_VALIDOS.includes(grauRisco)) {
    erros.push('Grau de risco deve ser R1, R2, R3 ou R4');
  }
}

function validarAvaliacaoRisco(familia: CadastroOffline, erros: string[]) {
  const avaliacaoRisco = familia.avaliacaoRisco ?? familia.avaliacao_risco;
  const areaRisco = avaliacaoRisco?.areaRisco ?? avaliacaoRisco?.area_risco ?? familia.moradia?.setorRisco;

  if (!hasValue(areaRisco)) {
    erros.push('Área de risco é obrigatória');
  }
}

function validarResponsavel(familia: CadastroOffline, erros: string[]) {
  const responsavel = familia.responsavel;

  if (!isObject(responsavel)) {
    erros.push('Responsável é obrigatório');
    return;
  }

  validarPessoa(responsavel, 'responsável', erros);
}

function validarMoradores(familia: CadastroOffline, erros: string[]) {
  const moradores = familia.moradores ?? familia.membros ?? [];

  if (!Array.isArray(moradores)) {
    erros.push('Moradores deve ser uma lista');
    return;
  }

  moradores.forEach((morador, index) => {
    if (!isObject(morador)) {
      erros.push(`Morador ${index + 1} deve ser um objeto`);
      return;
    }

    validarPessoa(morador, `morador ${index + 1}`, erros);

    if (!hasValue(morador.parentesco)) {
      erros.push(`Parentesco do morador ${index + 1} é obrigatório`);
      return;
    }

    if (!PARENTESCOS_VALIDOS.includes(morador.parentesco)) {
      erros.push(`Parentesco do morador ${index + 1} é inválido`);
    }
  });
}

function validarPessoa(pessoa: CadastroOffline, rotulo: string, erros: string[]) {
  const nomeCompleto = pessoa.nomeCompleto ?? pessoa.nome_completo;
  const dataNascimento = pessoa.dataNascimento ?? pessoa.data_nascimento;

  if (!hasValue(nomeCompleto)) {
    erros.push(rotulo === 'responsável' ? 'Nome do responsável é obrigatório' : `Nome do ${rotulo} é obrigatório`);
  }

  if (!hasValue(dataNascimento)) {
    erros.push(rotulo === 'responsável' ? 'Data de nascimento do responsável é obrigatória' : `Data de nascimento do ${rotulo} é obrigatória`);
  } else if (!isValidDate(dataNascimento)) {
    erros.push(rotulo === 'responsável' ? 'Data de nascimento do responsável deve ser válida' : `Data de nascimento do ${rotulo} deve ser válida`);
  }

  if (!SEXOS_VALIDOS.includes(pessoa.sexo)) {
    erros.push(rotulo === 'responsável' ? 'Sexo do responsável deve ser masculino, feminino ou não informado' : `Sexo do ${rotulo} deve ser masculino, feminino ou não informado`);
  }
}

function validarArrayOpcional(valor: unknown, rotulo: string, erros: string[]) {
  if (valor !== undefined && !Array.isArray(valor)) {
    erros.push(`${rotulo} deve ser uma lista`);
  }
}

function isObject(value: unknown): value is CadastroOffline {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function hasValue(value: unknown): boolean {
  return value !== undefined && value !== null && String(value).trim() !== '';
}

function isValidDate(value: unknown): boolean {
  if (!hasValue(value)) return false;

  const text = String(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;

  const date = new Date(`${text}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text);
}
