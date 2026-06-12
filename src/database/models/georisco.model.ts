export type StatusCadastro = 'ativo' | 'inativo';
export type PerfilProfissional = 'agente_campo' | 'analista' | 'gestor';
export type Sexo = 'masculino' | 'feminino' | 'nao_informado';
export type GrauRisco = 'R1' | 'R2' | 'R3' | 'R4';
export type TipoMobilidade = 'normal' | 'reduzida' | 'acamado';
export type TipoFoto = 'fachada' | 'entorno' | 'interior' | 'sinal_risco' | 'outro';
export type EspecieAnimal = 'cao' | 'gato' | 'ave' | 'roedor' | 'reptil' | 'outro';
export type StatusVida = 'ativo' | 'falecido' | 'evacuado' | 'desaparecido';
export type SituacaoOperacional = 'presente' | 'evacuado' | 'desaparecido' | 'hospitalizado' | 'falecido' | 'transferido';
export type StatusVinculo = 'ativo' | 'inativo' | 'transferido' | 'historico';

export interface UsuarioModel {
  id: number;
  nome: string;
  email: string;
  senha: string;
  data_nascimento: string | null;
  status: StatusCadastro;
  criado_em: string;
}

export interface ProfissionalModel {
  id: number;
  cpf: string;
  nome_completo: string;
  cargo: PerfilProfissional;
  criado_em: string;
}

export interface MoradiaModel {
  id: number;
  id_profissional: number;
  destino_evacuacao: string | null;
  data_criacao: string;
  meio_recebimento_alerta: string | null;
  possui_veiculo: boolean | null;
  status: StatusCadastro;
  offline_id: string | null;
  sincronizado_em: string | null;
  data_ultima_confirmacao: string;
  data_atualizacao: string;
  versao: number;
  ultima_mutacao_cliente: string | null;
}

export interface EnderecoModel {
  id: number;
  id_moradia: number;
  rua: string;
  numero: string;
  bairro: string;
  complemento: string | null;
  cidade: string;
  cep: string | null;
  pais: string;
  referencia: string | null;
  coordenadas: unknown | null;
  estado: string;
}

export interface InformacoesConstrucaoModel {
  id: number;
  id_moradia: number;
  numero_pavimentos: string;
  tipo_construcao: 'alvenaria' | 'madeira' | 'misto' | 'metalica' | 'outro';
  uso_imovel: 'residencial' | 'comercial' | 'misto' | 'abandonado';
  condicao_ocupacao: 'proprio' | 'alugado' | 'cedido' | 'irregular' | 'invasao';
  tempo_residencia: string | null;
  grau_risco: GrauRisco;
}

export interface AvaliacaoRiscoModel {
  id: number;
  id_moradia: number;
  observacoes: string | null;
  historico_ocorrencias: string | null;
  area_risco: string;
}

export interface PessoaModel {
  id: number;
  id_moradia: number;
  nome_completo: string;
  data_nascimento: string;
  sexo: Sexo;
  renda: number | null;
  escolaridade: string | null;
  status_vida: StatusVida;
  parentesco: string | null;
  situacao_operacional: SituacaoOperacional;
  criado_em: string;
}

export interface ChefeFamiliaModel {
  id: number;
  id_moradia: number;
  id_pessoa: number;
  nome_social: string | null;
  apelido: string | null;
  cpf: string | null;
  rg: string | null;
  telefone: string | null;
  email: string | null;
  nis: string | null;
  cor_raca: string | null;
  estado_civil: string | null;
  nome_pai: string | null;
  nome_mae: string | null;
  profissao: string | null;
  tempo_residencia: string | null;
  telefone_emergencia: string | null;
}

export interface VulnerabilidadeModel {
  id: number;
  id_pessoa: number;
  tipo_deficiencia: 'motora' | 'visual' | 'auditiva' | 'intelectual' | 'multipla' | 'nenhuma';
  observacao: string | null;
  tipo_mobilidade: TipoMobilidade;
  necessita_medicacao: boolean;
  medicacao: string | null;
  gestante: boolean;
  lactante: boolean;
  periodo_gestacao: string | null;
  periodo_amamentacao: string | null;
}

export interface AnimalModel {
  id: number;
  id_moradia: number;
  porte: 'pequeno' | 'medio' | 'grande' | 'nao_aplicavel' | null;
  especie: EspecieAnimal;
  quantidade: number;
  observacoes: string | null;
  fotos: Array<{ tipo?: TipoFoto; url: string }> | null;
}

export interface FotoModel {
  id: number;
  id_endereco: number;
  tipo: TipoFoto;
  url: string;
}

export interface VinculoMoradiaPessoaModel {
  id: number;
  id_moradia: number;
  id_profissional: number | null;
  id_pessoa: number | null;
  entidade_alterada: string | null;
  campo_alterado: string | null;
  valor_anterior: string | null;
  valor_novo: string | null;
  motivo_alteracao: string | null;
  data_alteracao: string;
  status_vinculo: StatusVinculo;
  data_fim: string | null;
  data_inicio: string;
}

export interface GeoriscoDatabaseModel {
  USUARIOS: UsuarioModel;
  PROFISSIONAL: ProfissionalModel;
  MORADIA: MoradiaModel;
  ENDERECO: EnderecoModel;
  INFORMACOES_CONSTRUCAO: InformacoesConstrucaoModel;
  AVALIACAO_RISCO: AvaliacaoRiscoModel;
  PESSOA: PessoaModel;
  CHEFE_FAMILIA: ChefeFamiliaModel;
  VULNERABILIDADE: VulnerabilidadeModel;
  ANIMAL: AnimalModel;
  FOTO: FotoModel;
  VINCULO_MORADIA_PESSOA: VinculoMoradiaPessoaModel;
}

export const tabelasGeorisco = {
  usuarios: 'USUARIOS',
  profissional: 'PROFISSIONAL',
  moradia: 'MORADIA',
  endereco: 'ENDERECO',
  informacoesConstrucao: 'INFORMACOES_CONSTRUCAO',
  avaliacaoRisco: 'AVALIACAO_RISCO',
  pessoa: 'PESSOA',
  chefeFamilia: 'CHEFE_FAMILIA',
  vulnerabilidade: 'VULNERABILIDADE',
  animal: 'ANIMAL',
  foto: 'FOTO',
  vinculoMoradiaPessoa: 'VINCULO_MORADIA_PESSOA'
} as const;
