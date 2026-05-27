export type Priority = 'baixa' | 'media' | 'alta' | 'maxima';
export type FamilyStatus = 'ativo' | 'inativo';
export type RiskLevel = 'R1' | 'R2' | 'R3' | 'R4';
export type MobilityType = 'normal' | 'reduzida' | 'mobilidade_reduzida' | 'acamado';
export type NormalizedMobilityType = 'normal' | 'reduzida' | 'acamado';
export type Sex = 'masculino' | 'feminino' | 'nao_informado';
export type ConstructionType = 'alvenaria' | 'madeira' | 'misto' | 'metalica' | 'outro';
export type PropertyUse = 'residencial' | 'comercial' | 'misto' | 'abandonado';
export type OccupancyCondition = 'proprio' | 'alugado' | 'cedido' | 'irregular' | 'invasao';
export type Kinship =
  | 'conjuge'
  | 'filho'
  | 'filha'
  | 'pai'
  | 'mae'
  | 'irmao'
  | 'irma'
  | 'avo'
  | 'avoa'
  | 'neto'
  | 'neta'
  | 'tio'
  | 'tia'
  | 'sobrinho'
  | 'sobrinha'
  | 'outro_parente'
  | 'nao_parente';

export type OperationalSituation = 'presente' | 'evacuado' | 'desaparecido' | 'hospitalizado' | 'falecido';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Vulnerability {
  tipoMobilidade: NormalizedMobilityType;
  tipoDeficiencia?: string;
  observacao?: string | null;
  necessitaMedicacao?: boolean;
  medicacao?: string | null;
  gestante?: boolean;
  periodoGestacional?: string | null;
  lactante?: boolean;
  periodoAmamentacao?: string | null;
}

export interface PersonPayload {
  id?: string;
  nomeCompleto: string;
  dataNascimento: string;
  sexo: Sex;
  renda?: number | null;
  escolaridade?: string | null;
  statusVida?: string;
  vulnerabilidade?: Partial<Vulnerability> & {
    tipoMobilidade?: MobilityType;
  };
}

export interface Responsible extends PersonPayload {
  nomeSocial?: string | null;
  cpf?: string | null;
  rg?: string | null;
  telefone?: string | null;
  email?: string | null;
  nis?: string | null;
  corRaca?: string | null;
  estadoCivil?: string | null;
  nomePai?: string | null;
  nomeMae?: string | null;
  profissao?: string | null;
  tempoResidencia?: string | null;
  telefoneEmergencia?: string | null;
}

export interface Resident extends PersonPayload {
  parentesco?: Kinship;
  situacaoOperacional?: OperationalSituation;
}

export interface Housing {
  status?: FamilyStatus;
  destinoEvacuacao?: string | null;
  meioRecebimentoAlerta?: string | null;
  grauRisco?: RiskLevel;
  setorRisco?: string;
  bairro?: string;
}

export interface Address {
  rua: string;
  numero: string;
  bairro: string;
  complemento?: string | null;
  cidade?: string;
  cep?: string | null;
  referencia?: string | null;
  estado?: string;
  coordenadas?: Coordinates | null;
}

export interface Construction {
  numeroPavimentos: string;
  tipoConstrucao: ConstructionType;
  usoImovel: PropertyUse;
  condicaoOcupacao: OccupancyCondition;
  tempoResidencia?: string | null;
  grauRisco: RiskLevel;
}

export interface RiskAssessment {
  areaRisco: string;
  observacoes?: string | null;
  historicoOcorrencias?: string | null;
}

export interface FamilyPayload {
  id?: string;
  idProfissional?: number | string;
  id_profissional?: number | string;
  responsavel?: Responsible;
  moradia?: Housing;
  endereco?: Address;
  construcao?: Construction;
  avaliacaoRisco?: RiskAssessment;
  moradores?: Resident[];
}

export interface Family {
  id: string;
  idMoradia: string;
  idProfissional: string;
  responsavel: Responsible & { id: string; vulnerabilidade: Vulnerability };
  moradia: Required<Pick<Housing, 'status'>> & Omit<Housing, 'status'>;
  endereco: Address;
  construcao: Construction;
  avaliacaoRisco: RiskAssessment;
  moradores: Array<Resident & { id: string; vulnerabilidade: Vulnerability }>;
  prioridadeEvacuacao: Priority;
  criadoEm: string;
  atualizadoEm?: string;
}

export interface HealthPayload {
  moradorId?: string;
  pessoaId?: string;
  tipoMobilidade?: MobilityType;
  tipo_mobilidade?: MobilityType;
  tipoDeficiencia?: string;
  tipo_deficiencia?: string;
  observacao?: string;
  necessitaMedicacao?: boolean;
  necessita_medicacao?: boolean;
  medicacao?: string;
  gestante?: boolean;
  periodoGestacional?: string;
  periodo_gestacional?: string;
  lactante?: boolean;
  periodoAmamentacao?: string;
  periodo_amamentacao?: string;
}

export interface HealthDto extends Vulnerability {
  moradorId: string;
}

export interface HistoryEntry {
  id?: string;
  idFamilia: string;
  idProfissional: string;
  entidadeAlterada: string;
  campoAlterado: string;
  valorAnterior: unknown;
  valorNovo: unknown;
  motivoAlteracao: string;
  dataAlteracao: string;
}

export interface FamilyFilters {
  incluirInativos?: boolean;
  nome?: string;
  bairro?: string;
  setorRisco?: string;
  perfilVulnerabilidade?: string;
  vulnerabilidade?: string;
  prioridade?: Priority;
}

export interface UpdatePayload extends Partial<FamilyPayload> {
  idProfissional?: number | string;
  id_profissional?: number | string;
  motivoAlteracao?: string;
  motivo_alteracao?: string;
}

export interface SyncPayload {
  cadastros?: FamilyPayload[];
}
