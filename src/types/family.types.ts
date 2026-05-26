export type Priority = 'baixa' | 'media' | 'alta' | 'maxima';
export type FamilyStatus = 'ativo' | 'inativo';
export type RiskLevel = 'R1' | 'R2' | 'R3' | 'R4';
export type MobilityType = 'normal' | 'reduzida' | 'mobilidade_reduzida' | 'acamado';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Responsible {
  nomeCompleto: string;
  nomeSocial?: string;
  cpf?: string;
}

export interface Housing {
  status?: FamilyStatus;
  grauRisco?: RiskLevel;
  setorRisco?: string;
  bairro?: string;
}

export interface Address {
  rua?: string;
  numero?: string;
  bairro?: string;
  coordenadas?: Coordinates;
  [key: string]: unknown;
}

export interface Vulnerability {
  tipoMobilidade: Exclude<MobilityType, 'mobilidade_reduzida'>;
  tipoDeficiencia?: string;
  observacao?: string | null;
  necessitaMedicacao?: boolean;
  medicacao?: string | null;
  gestante?: boolean;
  periodoGestacional?: string | null;
  lactante?: boolean;
  periodoAmamentacao?: string | null;
}

export interface Resident {
  id?: string;
  nomeCompleto: string;
  dataNascimento?: string;
  vulnerabilidade?: Partial<Vulnerability> & {
    tipoMobilidade?: MobilityType;
  };
}

export interface FamilyPayload {
  id?: string;
  offlineId?: string;
  sincronizadoEm?: string | null;
  responsavel?: Responsible;
  moradia?: Housing;
  endereco?: Address;
  moradores?: Resident[];
}

export interface Family {
  id: string;
  offlineId: string | null;
  sincronizadoEm: string | null;
  responsavel: Responsible;
  moradia: Required<Pick<Housing, 'status'>> & Omit<Housing, 'status'>;
  endereco: Address;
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
  id: string;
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
  idProfissional?: string;
  id_profissional?: string;
  motivoAlteracao?: string;
  motivo_alteracao?: string;
}

export interface SyncPayload {
  cadastros?: FamilyPayload[];
}
