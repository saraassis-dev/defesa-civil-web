export type UserProfile = 'agente_campo' | 'analista' | 'gestor';
export type Priority = 'baixa' | 'media' | 'alta' | 'maxima';
export type FamilyStatus = 'ativo' | 'inativo';
export type RiskLevel = 'R1' | 'R3' | 'R4';
export type MobilityType = 'normal' | 'reduzida' | 'mobilidade_reduzida' | 'acamado';
export type NormalizedMobilityType = 'normal' | 'reduzida' | 'acamado';
export type Sex = 'masculino' | 'feminino' | 'nao_informado';
export type ConstructionType = 'alvenaria' | 'madeira' | 'misto' | 'metalica' | 'outro';
export type PropertyUse = 'residencial' | 'comercial' | 'misto' | 'abandonado';
export type OccupancyCondition = 'proprio' | 'alugado' | 'cedido' | 'irregular' | 'invasao';
export type PhotoType = 'fachada' | 'entorno' | 'interior' | 'sinal_risco' | 'outro';
export type AnimalSpecies = 'cao' | 'gato' | 'ave' | 'roedor' | 'reptil' | 'outro';
export type AnimalSize = 'pequeno' | 'medio' | 'grande' | 'nao_aplicavel';

// Contratos de dominio usados entre DTO, service e repository.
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

export type OperationalSituation = 'presente' | 'evacuado' | 'desaparecido' | 'hospitalizado' | 'falecido' | 'transferido';
export type LinkStatus = 'ativo' | 'inativo' | 'transferido' | 'historico';

export interface Actor {
  // Perfil vem do middleware de prototipo e guia as permissoes do service.
  profile: UserProfile;
  idProfissional?: number;
  operadorNome?: string | null;
  operadorCpf?: string | null;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
  accuracy?: number | null;
  origem?: string | null;
  capturadoEm?: string | null;
}

export interface VulnerabilityDto {
  tipoMobilidade: NormalizedMobilityType;
  tipoDeficiencia?: string | null;
  observacao?: string | null;
  necessitaMedicacao?: boolean;
  medicacao?: string | null;
  gestante?: boolean;
  periodoGestacional?: string | null;
  lactante?: boolean;
  periodoAmamentacao?: string | null;
}

export interface PersonDto {
  id?: string;
  nomeCompleto: string;
  nomeSocial?: string | null;
  apelido?: string | null;
  cpf?: string | null;
  dataNascimento: string;
  sexo: Sex;
  renda?: number | null;
  escolaridade?: string | null;
  statusVida?: string;
  vulnerabilidade?: Partial<VulnerabilityDto> & { tipoMobilidade?: MobilityType };
}

export interface ResponsibleDto extends PersonDto {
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

export interface MemberDto extends PersonDto {
  parentesco: Kinship;
  parentescoOutro?: string | null;
  situacaoOperacional?: OperationalSituation;
}

export interface HousingDto {
  status?: FamilyStatus;
  destinoEvacuacao?: string | null;
  meioRecebimentoAlerta?: string | null;
  possuiVeiculo?: boolean | null;
}

export interface AddressDto {
  rua: string;
  numero: string;
  bairro: string;
  complemento?: string | null;
  cidade?: string;
  cep?: string | null;
  pais?: string | null;
  referencia?: string | null;
  estado?: string;
  coordenadas?: Coordinates | null;
  localizacaoManual?: boolean;
  justificativaLocalizacaoManual?: string | null;
}

export interface ConstructionDto {
  numeroPavimentos: string;
  tipoConstrucao: ConstructionType;
  tipoConstrucaoOutro?: string | null;
  usoImovel: PropertyUse;
  condicaoOcupacao: OccupancyCondition;
  tempoResidencia?: string | null;
  grauRisco: RiskLevel;
}

export interface RiskAssessmentDto {
  areaRisco: string;
  observacoes?: string | null;
  historicoOcorrencias?: string | null;
  sinaisRisco?: string | null;
}

export interface PhotoDto {
  tipo: PhotoType;
  url: string;
  nomeArquivo?: string | null;
  anexadaEm?: string | null;
}

export interface AnimalDto {
  especie: AnimalSpecies;
  porte?: AnimalSize | null;
  quantidade?: number;
  observacoes?: string | null;
  fotos?: Array<{ url: string; nomeArquivo?: string; anexadaEm?: string }>;
}

export interface CreateFamilyDto {
  // Agregado completo necessario para iniciar cadastro conforme RN01.
  idProfissional?: number;
  operadorNome?: string | null;
  operadorCpf?: string | null;
  offlineId?: string;
  moradia: HousingDto;
  endereco: AddressDto;
  construcao: ConstructionDto;
  avaliacaoRisco: RiskAssessmentDto;
  responsavel: ResponsibleDto & { vulnerabilidade: VulnerabilityDto };
  membros: Array<MemberDto & { vulnerabilidade: VulnerabilityDto }>;
  fotos?: PhotoDto[];
  animais?: AnimalDto[];
}

export interface FamilyAggregate {
  // Representacao consolidada que a API devolve ao front.
  id: string;
  idMoradia: string;
  idProfissional?: string | null;
  operadorCadastroNome?: string | null;
  operadorCadastroCpf?: string | null;
  operadorAtualizacaoNome?: string | null;
  operadorAtualizacaoCpf?: string | null;
  offlineId?: string | null;
  moradia: Required<Pick<HousingDto, 'status'>> & Omit<HousingDto, 'status'> & {
    grauRisco: RiskLevel;
    areaRisco: string;
    bairro: string;
  };
  endereco: AddressDto;
  construcao: ConstructionDto;
  avaliacaoRisco: RiskAssessmentDto;
  responsavel: ResponsibleDto & { id: string; vulnerabilidade: VulnerabilityDto };
  membros: Array<MemberDto & { id: string; vulnerabilidade: VulnerabilityDto }>;
  moradores: Array<(PersonDto & { id: string; vulnerabilidade: VulnerabilityDto })>;
  fotos: Array<PhotoDto & { id: string }>;
  animais: Array<AnimalDto & { id: string }>;
  historicoAlteracao: HistoryEntry[];
  prioridadeEvacuacao: Priority;
  pontuacaoPrioridade: number;
  totalMoradores: number;
  criadoEm: string;
  sincronizadoEm?: string | null;
  versao?: number;
  dataAtualizacao?: string | null;
  ultimaMutacaoCliente?: string | null;
}

export interface FamilySyncMetadata {
  idMoradia: string;
  versao: number;
  dataAtualizacao: string | null;
  ultimaMutacaoCliente: string | null;
}

export interface HealthDto extends VulnerabilityDto {
  pessoaId: string;
}

export interface HistoryEntry {
  id?: string;
  idMoradia: string;
  idProfissional?: string | null;
  operadorNome?: string | null;
  operadorCpf?: string | null;
  idPessoa?: string | null;
  entidadeAlterada: string;
  campoAlterado: string;
  valorAnterior: unknown;
  valorNovo: unknown;
  motivoAlteracao: string;
  dataAlteracao?: string;
  statusVinculo?: LinkStatus;
  dataInicio?: string | null;
  dataFim?: string | null;
}

export interface TransferResidentsDto {
  idMoradiaDestino?: string;
  idChefeDestino?: string;
  idProfissional?: number;
  operadorNome?: string | null;
  operadorCpf?: string | null;
  motivoAlteracao?: string;
}

export interface FamilyFilters {
  // Filtros compartilhados por listagem, busca, mapa e relatorio.
  pagina?: number;
  limite?: number;
  idMoradia?: string;
  incluirInativos?: boolean;
  nome?: string;
  bairro?: string;
  areaRisco?: string;
  setorRisco?: string;
  grauRisco?: RiskLevel;
  tipoConstrucao?: ConstructionType;
  vulnerabilidade?: string;
  tipoMobilidade?: string;
  tipoDeficiencia?: string;
  gestante?: boolean;
  lactante?: boolean;
  crianca?: boolean;
  idoso?: boolean;
  chefeFamilia?: string;
  dataAlteracao?: string;
  dataInicio?: string;
  dataFim?: string;
  idProfissional?: number;
  status?: FamilyStatus;
  prioridade?: Priority;
}

export interface UpdateFamilyDto {
  idProfissional?: number;
  operadorNome?: string | null;
  operadorCpf?: string | null;
  motivoAlteracao?: string;
  baseVersion?: number;
  clientMutationId?: string;
  moradia?: Partial<HousingDto>;
  endereco?: Partial<AddressDto>;
  construcao?: Partial<ConstructionDto>;
  avaliacaoRisco?: Partial<RiskAssessmentDto>;
  responsavel?: Partial<ResponsibleDto & { vulnerabilidade: Partial<VulnerabilityDto> }>;
  membros?: Array<Partial<MemberDto & { id: string; vulnerabilidade: Partial<VulnerabilityDto> }>>;
  fotos?: PhotoDto[];
  animais?: AnimalDto[];
}

export interface SyncFamiliesDto {
  cadastros: CreateFamilyDto[];
}

export type SyncFamilyStatus = 'sincronizado' | 'reutilizado' | 'erro';

export interface SyncFamilyResult {
  indice: number;
  offlineId?: string;
  sucesso: boolean;
  status: SyncFamilyStatus;
  reutilizado?: boolean;
  idMoradia?: string;
  prioridadeEvacuacao?: Priority;
  erros: string[];
}

export interface SyncFamiliesResult {
  totalRecebidos: number;
  totalSucesso: number;
  totalFalhas: number;
  resultados: SyncFamilyResult[];
}

export type OfflineOperationType =
  | 'atualizar_residencia'
  | 'atualizar_responsavel'
  | 'atualizar_familia'
  | 'registrar_saude'
  | 'adicionar_animais'
  | 'adicionar_foto'
  | 'registrar_sinais_risco'
  | 'transferir_moradores'
  | 'inativar_familia';

export type SyncOperationStatus = 'sincronizado' | 'conflito' | 'erro' | 'revisao_manual' | 'nao_suportado';

export interface OfflineOperationDto {
  clientMutationId?: string;
  tipo?: OfflineOperationType | string;
  idMoradia?: string;
  baseVersion?: number;
  payload: Record<string, any>;
}

export interface SyncOperationsDto {
  operacoes: OfflineOperationDto[];
}

export interface SyncOperationResult {
  indice: number;
  clientMutationId?: string;
  tipo?: string;
  sucesso: boolean;
  status: SyncOperationStatus;
  idMoradia?: string;
  versaoServidor?: number;
  erros: string[];
}

export interface SyncOperationsResult {
  totalRecebidos: number;
  totalSucesso: number;
  totalFalhas: number;
  totalConflitos: number;
  resultados: SyncOperationResult[];
}

export interface ReportRow {
  id: string;
  responsavel: string;
  bairro: string;
  areaRisco: string;
  grauRisco: string;
  prioridade: Priority;
  totalMoradores: number;
  status: FamilyStatus;
}

export interface TerritorySummary {
  territorio: string;
  totalFamilias: number;
  totalPessoas: number;
  prioridade: Record<Priority, number>;
  faixasEtarias: Record<string, number>;
  perfisPrioritarios: {
    mobilidadeReduzida: number;
    acamados: number;
    gestantes: number;
    lactantes: number;
  };
}
