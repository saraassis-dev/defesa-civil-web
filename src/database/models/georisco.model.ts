export type StatusCadastro = 'ativo' | 'inativo';
export type PerfilProfissional = 'agente_campo' | 'analista' | 'gestor';
export type Sexo = 'masculino' | 'feminino' | 'nao_informado';
export type GrauRisco = 'R1' | 'R2' | 'R3' | 'R4';
export type TipoMobilidade = 'normal' | 'reduzida' | 'acamado';
export type TipoFoto = 'fachada' | 'entorno' | 'interior' | 'sinal_risco' | 'outro';
export type EspecieAnimal = 'cao' | 'gato' | 'ave' | 'roedor' | 'reptil' | 'outro';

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
  meio_recebimento_alerta: string | null;
  status: StatusCadastro;
  offline_id: string | null;
  sincronizado_em: string | null;
  data_ultima_confirmacao: string;
  data_atualizacao: string;
  data_criacao: string;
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
  area_risco: string;
  observacoes: string | null;
  historico_ocorrencias: string | null;
}

export interface PessoaModel {
  id: number;
  id_moradia: number;
  nome_completo: string;
  data_nascimento: string;
  sexo: Sexo;
  renda: number | null;
  escolaridade: string | null;
  status_vida: 'ativo' | 'falecido' | 'evacuado' | 'desaparecido';
  criado_em: string;
}

export interface ChefeDeFamiliaModel {
  id: number;
  id_moradia: number;
  id_pessoa: number;
  nome_social: string | null;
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

export interface MembroModel {
  id: number;
  id_chefe: number;
  id_pessoa: number;
  parentesco: string;
  situacao_operacional: 'presente' | 'evacuado' | 'desaparecido' | 'hospitalizado' | 'falecido';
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
  periodo_gestacional: string | null;
  lactante: boolean;
  periodo_amamentacao: string | null;
}

export interface AnimalModel {
  id: number;
  id_moradia: number;
  especie: EspecieAnimal;
  porte: 'pequeno' | 'medio' | 'grande' | 'nao_aplicavel' | null;
  quantidade: number;
  observacoes: string | null;
}

export interface FotoModel {
  id: number;
  id_endereco: number;
  tipo: TipoFoto;
  url: string;
}

export interface HistoricoAlteracaoModel {
  id: number;
  id_moradia: number;
  id_profissional: number;
  entidade_alterada: string;
  campo_alterado: string;
  valor_anterior: string | null;
  valor_novo: string | null;
  motivo_alteracao: string | null;
  data_alteracao: string;
}

export interface GeoriscoDatabaseModel {
  USUARIOS: UsuarioModel;
  PROFISSIONAL: ProfissionalModel;
  MORADIA: MoradiaModel;
  ENDERECO: EnderecoModel;
  INFORMACOES_CONSTRUCAO: InformacoesConstrucaoModel;
  AVALIACAO_RISCO: AvaliacaoRiscoModel;
  PESSOA: PessoaModel;
  CHEFE_DE_FAMILIA: ChefeDeFamiliaModel;
  MEMBRO: MembroModel;
  VULNERABILIDADE: VulnerabilidadeModel;
  ANIMAL: AnimalModel;
  FOTO: FotoModel;
  HISTORICO_ALTERACAO: HistoricoAlteracaoModel;
}

export const tabelasGeorisco = {
  usuarios: 'USUARIOS',
  profissional: 'PROFISSIONAL',
  moradia: 'MORADIA',
  endereco: 'ENDERECO',
  informacoesConstrucao: 'INFORMACOES_CONSTRUCAO',
  avaliacaoRisco: 'AVALIACAO_RISCO',
  pessoa: 'PESSOA',
  chefeDeFamilia: 'CHEFE_DE_FAMILIA',
  membro: 'MEMBRO',
  vulnerabilidade: 'VULNERABILIDADE',
  animal: 'ANIMAL',
  foto: 'FOTO',
  historicoAlteracao: 'HISTORICO_ALTERACAO'
} as const;
