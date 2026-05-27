import { getSupabaseClient } from '../config/database';
import { calculateEvacuationPriority, normalizeFamilyPayload, normalizeVulnerability } from '../models/family.model';
import {
  Address,
  Construction,
  Family,
  FamilyFilters,
  FamilyPayload,
  HistoryEntry,
  Resident,
  Responsible,
  RiskAssessment,
  Vulnerability
} from '../types/family.types';

type SupabaseError = {
  code?: string;
  message: string;
  details?: string | null;
  hint?: string | null;
};

type Row = Record<string, any>;

// A API publica usa o termo "familias", mas o modelo fisico do WAD define
// moradia como entidade central. Este repository e o tradutor entre os dois mundos.
const TABLES = {
  moradia: 'moradia',
  endereco: 'endereco',
  construcao: 'informacoes_construcao',
  avaliacaoRisco: 'avaliacao_risco',
  pessoa: 'pessoa',
  chefe: 'chefe_de_familia',
  membro: 'membro',
  vulnerabilidade: 'vulnerabilidade',
  historico: 'historico_alteracao'
};

class FamilyRepository {
  async create(payload: FamilyPayload): Promise<Family> {
    const dto = normalizeFamilyPayload(payload);
    // Supabase e obrigatorio: toda escrita do cadastro familiar passa pelo PostgreSQL.
    const client = getSupabaseClient();

    const idProfissional = parseRequiredId(dto.idProfissional ?? dto.id_profissional, 'idProfissional');

    // O modelo fisico planejado e normalizado. Por isso um POST /familias
    // vira inserts em varias tabelas com moradia.id como identificador central.
    const moradia = await insertSingle(client, TABLES.moradia, {
      id_profissional: idProfissional,
      destino_evacuacao: dto.moradia?.destinoEvacuacao ?? null,
      meio_recebimento_alerta: dto.moradia?.meioRecebimentoAlerta ?? null,
      status: dto.moradia?.status || 'ativo'
    }, 'criar moradia');

    const idMoradia = moradia.id;
    const construcao = dto.construcao!;
    const endereco = dto.endereco!;
    const responsavel = dto.responsavel!;

    try {
      await insertSingle(client, TABLES.endereco, toAddressRow(endereco, idMoradia), 'criar endereco');
      await insertSingle(client, TABLES.construcao, toConstructionRow(construcao, idMoradia), 'criar informacoes de construcao');
      await insertSingle(client, TABLES.avaliacaoRisco, toRiskAssessmentRow(dto, idMoradia), 'criar avaliacao de risco');

      const responsiblePerson = await insertSingle(client, TABLES.pessoa, toPersonRow(responsavel, idMoradia), 'criar pessoa responsavel');
      const chefe = await insertSingle(client, TABLES.chefe, toResponsibleRow(responsavel, idMoradia, responsiblePerson.id), 'criar chefe de familia');
      await upsertVulnerability(client, responsiblePerson.id, responsavel.vulnerabilidade);

      for (const morador of dto.moradores ?? []) {
        const person = await insertSingle(client, TABLES.pessoa, toPersonRow(morador, idMoradia), 'criar morador');
        await upsertVulnerability(client, person.id, morador.vulnerabilidade);
        await insertSingle(client, TABLES.membro, toMemberRow(morador, chefe.id, person.id), 'criar vinculo familiar');
      }
    } catch (error) {
      throw new Error(`Cadastro familiar parcialmente criado na moradia ${idMoradia}. ${getErrorMessage(error)}`);
    }

    const created = await this.findById(String(idMoradia));
    if (!created) throw new Error(`Erro ao carregar cadastro criado na moradia ${idMoradia}`);
    return created;
  }

  async findById(id: string): Promise<Family | null> {
    // Leitura canonicamente feita na moradia e depois hidratada com as tabelas relacionadas.
    const client = getSupabaseClient();

    const { data, error } = await client
      .from(TABLES.moradia)
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (isNoRowsError(error)) return null;
      throw toRepositoryError('buscar moradia por id', error);
    }

    return this.hydrateFamily(data);
  }

  async findAll(filters: FamilyFilters = {}): Promise<Family[]> {
    // Listagem base em moradia + hidratacao em memoria de leitura (sem persistencia local).
    const client = getSupabaseClient();

    const { data, error } = await client
      .from(TABLES.moradia)
      .select('*');

    if (error) throw toRepositoryError('listar moradias', error);

    const families = await Promise.all((data ?? []).map((moradia: Row) => this.hydrateFamily(moradia)));
    return this.applyFilters(families.filter(Boolean) as Family[], filters);
  }

  async update(id: string, updatedFamily: Family): Promise<Family | null> {
    // Atualizacao distribuida nas tabelas normalizadas da migration oficial.
    const client = getSupabaseClient();

    const idMoradia = parseRequiredId(id, 'id');

    await updateRows(client, TABLES.moradia, { id: idMoradia }, {
      status: updatedFamily.moradia.status,
      destino_evacuacao: updatedFamily.moradia.destinoEvacuacao ?? null,
      meio_recebimento_alerta: updatedFamily.moradia.meioRecebimentoAlerta ?? null
    }, 'atualizar moradia');

    await updateRows(client, TABLES.endereco, { id_moradia: idMoradia }, toAddressRow(updatedFamily.endereco, idMoradia), 'atualizar endereco');
    await updateRows(client, TABLES.construcao, { id_moradia: idMoradia }, toConstructionRow(updatedFamily.construcao, idMoradia), 'atualizar construcao');
    await updateRows(client, TABLES.avaliacaoRisco, { id_moradia: idMoradia }, toRiskAssessmentRow(updatedFamily, idMoradia), 'atualizar avaliacao de risco');

    await updatePersonAndVulnerability(client, updatedFamily.responsavel, idMoradia);
    await updateRows(client, TABLES.chefe, { id_moradia: idMoradia }, toResponsibleRow(updatedFamily.responsavel, idMoradia, updatedFamily.responsavel.id), 'atualizar chefe de familia');

    for (const morador of updatedFamily.moradores) {
      await updatePersonAndVulnerability(client, morador, idMoradia);
      if (morador.parentesco) {
        await updateRows(client, TABLES.membro, { id_pessoa: parseRequiredId(morador.id, 'morador.id') }, {
          parentesco: morador.parentesco,
          situacao_operacional: morador.situacaoOperacional || 'presente'
        }, 'atualizar membro');
      }
    }

    return this.findById(id);
  }

  async addHistory(entry: HistoryEntry): Promise<HistoryEntry> {
    // Auditoria persistida em historico_alteracao para rastreabilidade operacional.
    const client = getSupabaseClient();

    const { data, error } = await client
      .from(TABLES.historico)
      .insert(toHistoryRow(entry))
      .select()
      .single();

    if (error) throw toRepositoryError('registrar historico de alteracao', error);
    return normalizeHistoryRow(data);
  }

  async findHistoryByFamilyId(familyId: string): Promise<HistoryEntry[]> {
    // Consulta de trilha de auditoria por moradia.
    const client = getSupabaseClient();

    const { data, error } = await client
      .from(TABLES.historico)
      .select('*')
      .eq('id_moradia', familyId);

    if (error) throw toRepositoryError('buscar historico da moradia', error);
    return (data ?? []).map(normalizeHistoryRow);
  }

  private async hydrateFamily(moradia: Row): Promise<Family> {
    // Monta o agregado de resposta da API a partir do modelo relacional normalizado.
    const client = getSupabaseClient();

    const idMoradia = moradia.id;
    const [
      endereco,
      construcao,
      avaliacaoRisco,
      pessoas,
      chefe
    ] = await Promise.all([
      selectMaybeSingle(client, TABLES.endereco, { id_moradia: idMoradia }, 'buscar endereco'),
      selectMaybeSingle(client, TABLES.construcao, { id_moradia: idMoradia }, 'buscar construcao'),
      selectMaybeSingle(client, TABLES.avaliacaoRisco, { id_moradia: idMoradia }, 'buscar avaliacao de risco'),
      selectMany(client, TABLES.pessoa, { id_moradia: idMoradia }, 'buscar moradores'),
      selectMaybeSingle(client, TABLES.chefe, { id_moradia: idMoradia }, 'buscar chefe de familia')
    ]);

    const personIds = pessoas.map((pessoa) => pessoa.id);
    const vulnerabilidades = personIds.length > 0
      ? await selectIn(client, TABLES.vulnerabilidade, 'id_pessoa', personIds, 'buscar vulnerabilidades')
      : [];
    const membros = chefe?.id
      ? await selectMany(client, TABLES.membro, { id_chefe: chefe.id }, 'buscar membros')
      : [];

    const vulnerabilityByPersonId = new Map(vulnerabilidades.map((item) => [String(item.id_pessoa), normalizeVulnerabilityRow(item)]));
    const memberByPersonId = new Map(membros.map((item) => [String(item.id_pessoa), item]));
    const responsiblePerson = pessoas.find((pessoa) => String(pessoa.id) === String(chefe?.id_pessoa)) || pessoas[0];

    if (!responsiblePerson) {
      throw new Error(`Moradia ${idMoradia} sem pessoa responsavel cadastrada`);
    }

    const allResidents = pessoas.map((pessoa) => mapPersonToResident(
      pessoa,
      vulnerabilityByPersonId.get(String(pessoa.id)),
      memberByPersonId.get(String(pessoa.id))
    ));
    const responsible = mapPersonToResponsible(
      responsiblePerson,
      chefe,
      vulnerabilityByPersonId.get(String(responsiblePerson.id))
    );
    const normalizedConstruction = normalizeConstructionRow(construcao);
    const normalizedRiskAssessment = normalizeRiskAssessmentRow(avaliacaoRisco, normalizedConstruction.grauRisco);

    return {
      id: String(idMoradia),
      idMoradia: String(idMoradia),
      idProfissional: String(moradia.id_profissional),
      responsavel: responsible,
      moradia: {
        status: moradia.status || 'ativo',
        destinoEvacuacao: moradia.destino_evacuacao ?? null,
        meioRecebimentoAlerta: moradia.meio_recebimento_alerta ?? null,
        grauRisco: normalizedConstruction.grauRisco,
        setorRisco: normalizedRiskAssessment.areaRisco,
        bairro: endereco?.bairro
      },
      endereco: normalizeAddressRow(endereco),
      construcao: normalizedConstruction,
      avaliacaoRisco: normalizedRiskAssessment,
      moradores: allResidents,
      prioridadeEvacuacao: calculateEvacuationPriority({
        moradores: allResidents,
        grauRisco: normalizedConstruction.grauRisco
      }),
      criadoEm: moradia.data_criacao || new Date().toISOString()
    };
  }

  private applyFilters(families: Family[], filters: FamilyFilters = {}): Family[] {
    return families.filter((family) => {
      if (!filters.incluirInativos && family.moradia?.status === 'inativo') return false;

      if (filters.nome) {
        const name = filters.nome.toLowerCase();
        const responsibleMatches = family.responsavel?.nomeCompleto?.toLowerCase().includes(name);
        const residentMatches = family.moradores.some((morador) => morador.nomeCompleto?.toLowerCase().includes(name));
        if (!responsibleMatches && !residentMatches) return false;
      }

      if (filters.bairro && family.moradia.bairro !== filters.bairro) return false;
      if (filters.setorRisco && family.moradia.setorRisco !== filters.setorRisco) return false;
      if (filters.prioridade && family.prioridadeEvacuacao !== filters.prioridade) return false;

      const vulnerabilityFilter = filters.perfilVulnerabilidade || filters.vulnerabilidade;
      if (vulnerabilityFilter) {
        return family.moradores.some((morador) => {
          const vulnerability = morador.vulnerabilidade || {};
          return (
            vulnerability.tipoMobilidade === vulnerabilityFilter ||
            vulnerability.tipoDeficiencia === vulnerabilityFilter
          );
        });
      }

      return true;
    });
  }
}

async function insertSingle(client: any, table: string, values: Row, action: string): Promise<Row> {
  const { data, error } = await client
    .from(table)
    .insert(values)
    .select()
    .single();

  if (error) throw toRepositoryError(action, error);
  return data;
}

async function updateRows(client: any, table: string, match: Row, values: Row, action: string): Promise<void> {
  let query = client.from(table).update(values);
  Object.entries(match).forEach(([column, value]) => {
    query = query.eq(column, value);
  });
  const { error } = await query;
  if (error) throw toRepositoryError(action, error);
}

async function selectMaybeSingle(client: any, table: string, match: Row, action: string): Promise<Row | null> {
  let query = client.from(table).select('*');
  Object.entries(match).forEach(([column, value]) => {
    query = query.eq(column, value);
  });
  const { data, error } = await query.maybeSingle();
  if (error) throw toRepositoryError(action, error);
  return data;
}

async function selectMany(client: any, table: string, match: Row, action: string): Promise<Row[]> {
  let query = client.from(table).select('*');
  Object.entries(match).forEach(([column, value]) => {
    query = query.eq(column, value);
  });
  const { data, error } = await query;
  if (error) throw toRepositoryError(action, error);
  return data ?? [];
}

async function selectIn(client: any, table: string, column: string, values: Array<string | number>, action: string): Promise<Row[]> {
  const { data, error } = await client
    .from(table)
    .select('*')
    .in(column, values);

  if (error) throw toRepositoryError(action, error);
  return data ?? [];
}

async function updatePersonAndVulnerability(
  client: any,
  person: (Responsible | Resident) & { id: string; vulnerabilidade: Vulnerability },
  idMoradia: string | number
): Promise<void> {
  await updateRows(client, TABLES.pessoa, { id: parseRequiredId(person.id, 'pessoa.id') }, toPersonRow(person, idMoradia), 'atualizar pessoa');
  await upsertVulnerability(client, person.id, person.vulnerabilidade);
}

async function upsertVulnerability(client: any, idPessoa: string | number, vulnerability?: Partial<Vulnerability>): Promise<void> {
  const { error } = await client
    .from(TABLES.vulnerabilidade)
    .upsert(toVulnerabilityRow(idPessoa, normalizeVulnerability(vulnerability)), { onConflict: 'id_pessoa' });

  if (error) throw toRepositoryError('salvar vulnerabilidade', error);
}

function toAddressRow(address: Address, idMoradia: string | number): Row {
  return {
    id_moradia: idMoradia,
    rua: address.rua,
    numero: address.numero,
    bairro: address.bairro,
    complemento: address.complemento ?? null,
    cidade: address.cidade || 'Santo Andre',
    cep: address.cep ?? null,
    referencia: address.referencia ?? null,
    coordenadas: formatPoint(address.coordenadas),
    estado: address.estado || 'SP'
  };
}

function toConstructionRow(construction: Construction, idMoradia: string | number): Row {
  return {
    id_moradia: idMoradia,
    numero_pavimentos: construction.numeroPavimentos,
    tipo_construcao: construction.tipoConstrucao,
    uso_imovel: construction.usoImovel,
    condicao_ocupacao: construction.condicaoOcupacao,
    tempo_residencia: construction.tempoResidencia ?? null,
    grau_risco: construction.grauRisco
  };
}

function toRiskAssessmentRow(source: FamilyPayload | Family, idMoradia: string | number): Row {
  return {
    id_moradia: idMoradia,
    observacoes: source.avaliacaoRisco?.observacoes ?? null,
    historico_ocorrencias: source.avaliacaoRisco?.historicoOcorrencias ?? null,
    area_risco: source.avaliacaoRisco?.areaRisco || source.moradia?.setorRisco || 'nao_informado'
  };
}

function toPersonRow(person: Responsible | Resident, idMoradia: string | number): Row {
  return {
    id_moradia: idMoradia,
    nome_completo: person.nomeCompleto,
    data_nascimento: person.dataNascimento,
    sexo: person.sexo,
    renda: person.renda ?? null,
    escolaridade: person.escolaridade ?? null,
    status_vida: person.statusVida || 'ativo'
  };
}

function toResponsibleRow(responsible: Responsible, idMoradia: string | number, idPessoa: string | number): Row {
  return {
    id_moradia: idMoradia,
    id_pessoa: idPessoa,
    nome_social: responsible.nomeSocial ?? null,
    cpf: responsible.cpf ?? null,
    rg: responsible.rg ?? null,
    telefone: responsible.telefone ?? null,
    email: responsible.email ?? null,
    nis: responsible.nis ?? null,
    cor_raca: responsible.corRaca ?? null,
    estado_civil: responsible.estadoCivil ?? null,
    nome_pai: responsible.nomePai ?? null,
    nome_mae: responsible.nomeMae ?? null,
    profissao: responsible.profissao ?? null,
    tempo_residencia: responsible.tempoResidencia ?? null,
    telefone_emergencia: responsible.telefoneEmergencia ?? null
  };
}

function toMemberRow(resident: Resident, idChefe: string | number, idPessoa: string | number): Row {
  return {
    id_chefe: idChefe,
    id_pessoa: idPessoa,
    parentesco: resident.parentesco,
    situacao_operacional: resident.situacaoOperacional || 'presente'
  };
}

function toVulnerabilityRow(idPessoa: string | number, vulnerability: Vulnerability): Row {
  return {
    id_pessoa: idPessoa,
    tipo_deficiencia: vulnerability.tipoDeficiencia || 'nenhuma',
    observacao: vulnerability.observacao ?? null,
    tipo_mobilidade: vulnerability.tipoMobilidade,
    necessita_medicacao: Boolean(vulnerability.necessitaMedicacao),
    medicacao: vulnerability.medicacao ?? null,
    gestante: Boolean(vulnerability.gestante),
    periodo_gestacional: vulnerability.periodoGestacional ?? null,
    lactante: Boolean(vulnerability.lactante),
    periodo_amamentacao: vulnerability.periodoAmamentacao ?? null
  };
}

function toHistoryRow(entry: HistoryEntry): Row {
  return {
    id_moradia: parseRequiredId(entry.idFamilia, 'idFamilia'),
    id_profissional: parseRequiredId(entry.idProfissional, 'idProfissional'),
    entidade_alterada: entry.entidadeAlterada,
    campo_alterado: entry.campoAlterado,
    valor_anterior: stringifyHistoryValue(entry.valorAnterior),
    valor_novo: stringifyHistoryValue(entry.valorNovo),
    motivo_alteracao: entry.motivoAlteracao,
    data_alteracao: entry.dataAlteracao
  };
}

function mapPersonToResponsible(person: Row, chefe: Row | null, vulnerability?: Vulnerability): Responsible & { id: string; vulnerabilidade: Vulnerability } {
  return {
    ...mapPersonBase(person),
    nomeSocial: chefe?.nome_social ?? null,
    cpf: chefe?.cpf ?? null,
    rg: chefe?.rg ?? null,
    telefone: chefe?.telefone ?? null,
    email: chefe?.email ?? null,
    nis: chefe?.nis ?? null,
    corRaca: chefe?.cor_raca ?? null,
    estadoCivil: chefe?.estado_civil ?? null,
    nomePai: chefe?.nome_pai ?? null,
    nomeMae: chefe?.nome_mae ?? null,
    profissao: chefe?.profissao ?? null,
    tempoResidencia: chefe?.tempo_residencia ?? null,
    telefoneEmergencia: chefe?.telefone_emergencia ?? null,
    vulnerabilidade: vulnerability || normalizeVulnerability()
  };
}

function mapPersonToResident(person: Row, vulnerability?: Vulnerability, member?: Row): Resident & { id: string; vulnerabilidade: Vulnerability } {
  return {
    ...mapPersonBase(person),
    parentesco: member?.parentesco,
    situacaoOperacional: member?.situacao_operacional || 'presente',
    vulnerabilidade: vulnerability || normalizeVulnerability()
  };
}

function mapPersonBase(person: Row) {
  return {
    id: String(person.id),
    nomeCompleto: person.nome_completo,
    dataNascimento: person.data_nascimento,
    sexo: person.sexo,
    renda: person.renda ?? null,
    escolaridade: person.escolaridade ?? null,
    statusVida: person.status_vida || 'ativo'
  };
}

function normalizeAddressRow(row: Row | null): Address {
  return {
    rua: row?.rua || '',
    numero: row?.numero || '',
    bairro: row?.bairro || '',
    complemento: row?.complemento ?? null,
    cidade: row?.cidade || 'Santo Andre',
    cep: row?.cep ?? null,
    referencia: row?.referencia ?? null,
    estado: row?.estado || 'SP',
    coordenadas: parsePoint(row?.coordenadas)
  };
}

function normalizeConstructionRow(row: Row | null): Construction {
  return {
    numeroPavimentos: row?.numero_pavimentos || '1',
    tipoConstrucao: row?.tipo_construcao || 'alvenaria',
    usoImovel: row?.uso_imovel || 'residencial',
    condicaoOcupacao: row?.condicao_ocupacao || 'proprio',
    tempoResidencia: row?.tempo_residencia ?? null,
    grauRisco: row?.grau_risco || 'R1'
  };
}

function normalizeRiskAssessmentRow(row: Row | null, grauRisco: string): RiskAssessment {
  return {
    areaRisco: row?.area_risco || grauRisco,
    observacoes: row?.observacoes ?? null,
    historicoOcorrencias: row?.historico_ocorrencias ?? null
  };
}

function normalizeVulnerabilityRow(row: Row | null): Vulnerability {
  return {
    tipoMobilidade: row?.tipo_mobilidade || 'normal',
    tipoDeficiencia: row?.tipo_deficiencia || 'nenhuma',
    observacao: row?.observacao ?? null,
    necessitaMedicacao: Boolean(row?.necessita_medicacao),
    medicacao: row?.medicacao ?? null,
    gestante: Boolean(row?.gestante),
    periodoGestacional: row?.periodo_gestacional ?? null,
    lactante: Boolean(row?.lactante),
    periodoAmamentacao: row?.periodo_amamentacao ?? null
  };
}

function normalizeHistoryRow(row: Row): HistoryEntry {
  return {
    id: String(row.id),
    idFamilia: String(row.id_moradia),
    idProfissional: String(row.id_profissional),
    entidadeAlterada: row.entidade_alterada,
    campoAlterado: row.campo_alterado,
    valorAnterior: row.valor_anterior,
    valorNovo: row.valor_novo,
    motivoAlteracao: row.motivo_alteracao,
    dataAlteracao: row.data_alteracao
  };
}

function formatPoint(coordinates?: Address['coordenadas']): string | null {
  if (!coordinates) return null;
  return `(${coordinates.longitude},${coordinates.latitude})`;
}

function parsePoint(value: unknown): Address['coordenadas'] {
  if (!value) return null;
  if (typeof value === 'object' && 'latitude' in value && 'longitude' in value) {
    return value as Address['coordenadas'];
  }
  const match = String(value).match(/\(?\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)?/);
  if (!match) return null;
  return { longitude: Number(match[1]), latitude: Number(match[2]) };
}

function parseRequiredId(value: unknown, field: string): number {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`${field} deve ser um identificador numerico positivo`);
  }
  return parsed;
}

function stringifyHistoryValue(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') return value;
  return JSON.stringify(value);
}

function toRepositoryError(action: string, error: SupabaseError): Error {
  const details = [error.message, error.details, error.hint, error.code]
    .filter(Boolean)
    .join(' | ');

  return new Error(`Erro ao ${action} no Supabase: ${details}`);
}

function isNoRowsError(error: SupabaseError): boolean {
  return error.code === 'PGRST116';
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export default new FamilyRepository();
