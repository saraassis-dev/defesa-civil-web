import { getSupabaseClient } from '../database/supabase.client';
import {
  AddressDto,
  AnimalDto,
  CreateFamilyDto,
  FamilyAggregate,
  FamilyFilters,
  FamilyStatus,
  HealthDto,
  HistoryEntry,
  MemberDto,
  PhotoDto,
  ResponsibleDto,
  UpdateFamilyDto,
  VulnerabilityDto
} from '../types/domain.types';
import { calculatePriorityFromInputs, normalizeVulnerability } from '../utils/priority.util';

type Row = Record<string, any>;
type SupabaseError = {
  code?: string;
  message: string;
  details?: string | null;
  hint?: string | null;
};

const TABLES = {
  profissional: 'profissional',
  moradia: 'moradia',
  endereco: 'endereco',
  construcao: 'informacoes_construcao',
  avaliacaoRisco: 'avaliacao_risco',
  pessoa: 'pessoa',
  chefe: 'chefe_de_familia',
  membro: 'membro',
  vulnerabilidade: 'vulnerabilidade',
  animal: 'animal',
  foto: 'foto',
  historico: 'historico_alteracao'
};

export async function createFamilyAggregate(dto: CreateFamilyDto): Promise<FamilyAggregate> {
  const client: any = getSupabaseClient();

  await assertProfessionalExists(dto.idProfissional);

  const moradia = await insertMoradiaWithOptionalOfflineId(dto);
  const idMoradia = moradia.id;

  const endereco = await insertSingle(client, TABLES.endereco, toAddressRow(dto.endereco, idMoradia), 'criar endereco');
  await insertSingle(client, TABLES.construcao, toConstructionRow(dto.construcao, idMoradia), 'criar informacoes de construcao');
  await insertSingle(client, TABLES.avaliacaoRisco, toRiskAssessmentRow(dto.avaliacaoRisco, idMoradia), 'criar avaliacao de risco');

  const responsiblePerson = await insertSingle(client, TABLES.pessoa, toPersonRow(dto.responsavel, idMoradia), 'criar pessoa responsavel');
  const chefe = await insertSingle(client, TABLES.chefe, toResponsibleRow(dto.responsavel, idMoradia, responsiblePerson.id), 'criar chefe de familia');
  await upsertVulnerability(responsiblePerson.id, dto.responsavel.vulnerabilidade);

  for (const membro of dto.membros) {
    const person = await insertSingle(client, TABLES.pessoa, toPersonRow(membro, idMoradia), 'criar membro familiar');
    await insertSingle(client, TABLES.membro, toMemberRow(membro, chefe.id, person.id), 'criar vinculo familiar');
    await upsertVulnerability(person.id, membro.vulnerabilidade);
  }

  for (const foto of dto.fotos ?? []) {
    await insertPhoto(endereco.id, foto);
  }

  if (dto.animais?.length) {
    await insertAnimals(idMoradia, dto.animais);
  }

  const created = await findFamilyAggregateById(String(idMoradia));
  if (!created) throw new Error(`Erro ao carregar familia criada na moradia ${idMoradia}`);
  return created;
}

export async function findByOfflineId(offlineId: string): Promise<FamilyAggregate | null> {
  const client: any = getSupabaseClient();
  const { data, error } = await client
    .from(TABLES.moradia)
    .select('*')
    .eq('offline_id', offlineId)
    .maybeSingle();

  if (error) {
    if (isMissingColumnError(error)) return null;
    throw toRepositoryError('buscar moradia por offlineId', error);
  }

  return data ? hydrateFamily(data) : null;
}

export async function findFamilyAggregateById(id: string): Promise<FamilyAggregate | null> {
  const client: any = getSupabaseClient();
  const { data, error } = await client
    .from(TABLES.moradia)
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw toRepositoryError('buscar moradia por id', error);
  return data ? hydrateFamily(data) : null;
}

export async function findFamilies(filters: FamilyFilters = {}): Promise<FamilyAggregate[]> {
  const client: any = getSupabaseClient();
  const { data, error } = await client
    .from(TABLES.moradia)
    .select('*')
    .order('data_criacao', { ascending: false });

  if (error) throw toRepositoryError('listar moradias', error);

  const hydrated = await Promise.all((data ?? []).map((moradia: Row) => hydrateFamily(moradia)));
  return applyFamilyFilters(hydrated, filters);
}

export async function searchFamilyAggregates(filters: FamilyFilters = {}): Promise<FamilyAggregate[]> {
  return findFamilies(filters);
}

export async function findMapPoints(filters: FamilyFilters = {}): Promise<FamilyAggregate[]> {
  return findFamilies(filters);
}

export async function findPersonInFamily(moradiaId: string, pessoaId: string): Promise<Row | null> {
  const client: any = getSupabaseClient();
  return selectMaybeSingle(client, TABLES.pessoa, { id: pessoaId, id_moradia: moradiaId }, 'buscar pessoa na moradia');
}

export async function upsertVulnerability(pessoaId: string | number, dto: Partial<HealthDto | VulnerabilityDto>): Promise<VulnerabilityDto> {
  const client: any = getSupabaseClient();
  const { data, error } = await client
    .from(TABLES.vulnerabilidade)
    .upsert(toVulnerabilityRow(pessoaId, normalizeVulnerability(dto)), { onConflict: 'id_pessoa' })
    .select()
    .single();

  if (error) throw toRepositoryError('salvar vulnerabilidade', error);
  return normalizeVulnerabilityRow(data);
}

export async function findEnderecoByMoradiaId(moradiaId: string): Promise<Row | null> {
  const client: any = getSupabaseClient();
  return selectMaybeSingle(client, TABLES.endereco, { id_moradia: moradiaId }, 'buscar endereco da moradia');
}

export async function insertPhoto(idEndereco: string | number, dto: PhotoDto): Promise<PhotoDto & { id: string }> {
  const client: any = getSupabaseClient();
  const row = await insertSingle(client, TABLES.foto, {
    id_endereco: idEndereco,
    tipo: dto.tipo,
    url: dto.url
  }, 'criar foto');

  return { id: String(row.id), tipo: row.tipo, url: row.url };
}

export async function findFamilyStatus(moradiaId: string): Promise<FamilyStatus | null> {
  const client: any = getSupabaseClient();
  const row = await selectMaybeSingle(client, TABLES.moradia, { id: moradiaId }, 'buscar status da moradia');
  return row?.status ?? null;
}

export async function findChiefByMoradiaId(moradiaId: string): Promise<Row | null> {
  const client: any = getSupabaseClient();
  return selectMaybeSingle(client, TABLES.chefe, { id_moradia: moradiaId }, 'buscar chefe da familia');
}

export async function updatePessoa(pessoaId: string, dto: Partial<ResponsibleDto | MemberDto>): Promise<void> {
  const client: any = getSupabaseClient();
  await updateRows(client, TABLES.pessoa, { id: pessoaId }, cleanRow({
    nome_completo: dto.nomeCompleto,
    data_nascimento: dto.dataNascimento,
    sexo: dto.sexo,
    renda: dto.renda,
    escolaridade: dto.escolaridade,
    status_vida: dto.statusVida
  }), 'atualizar pessoa');
}

export async function updateChefe(chefeId: string, dto: Partial<ResponsibleDto>): Promise<void> {
  const client: any = getSupabaseClient();
  await updateRows(client, TABLES.chefe, { id: chefeId }, cleanRow(toResponsiblePatchRow(dto)), 'atualizar chefe de familia');
}

export async function updateEndereco(moradiaId: string, dto: Partial<AddressDto>): Promise<void> {
  const client: any = getSupabaseClient();
  await updateRows(client, TABLES.endereco, { id_moradia: moradiaId }, cleanRow({
    rua: dto.rua,
    numero: dto.numero,
    bairro: dto.bairro,
    complemento: dto.complemento,
    cidade: dto.cidade,
    cep: dto.cep,
    referencia: dto.referencia,
    coordenadas: dto.coordenadas === undefined ? undefined : formatPoint(dto.coordenadas),
    estado: dto.estado
  }), 'atualizar endereco');
}

export async function updateConstrucao(moradiaId: string, dto: Partial<CreateFamilyDto['construcao']>): Promise<void> {
  const client: any = getSupabaseClient();
  await updateRows(client, TABLES.construcao, { id_moradia: moradiaId }, cleanRow({
    numero_pavimentos: dto.numeroPavimentos,
    tipo_construcao: dto.tipoConstrucao,
    uso_imovel: dto.usoImovel,
    condicao_ocupacao: dto.condicaoOcupacao,
    tempo_residencia: dto.tempoResidencia,
    grau_risco: dto.grauRisco
  }), 'atualizar informacoes de construcao');
}

export async function updateAvaliacaoRisco(moradiaId: string, dto: Partial<CreateFamilyDto['avaliacaoRisco']>): Promise<void> {
  await upsertRiskAssessment(moradiaId, dto);
}

export async function upsertRiskAssessment(moradiaId: string, dto: Partial<CreateFamilyDto['avaliacaoRisco']>): Promise<void> {
  const client: any = getSupabaseClient();
  const existing = await selectMaybeSingle(client, TABLES.avaliacaoRisco, { id_moradia: moradiaId }, 'buscar avaliacao de risco');
  const values = cleanRow({
    id_moradia: moradiaId,
    observacoes: dto.observacoes,
    historico_ocorrencias: dto.historicoOcorrencias,
    area_risco: dto.areaRisco
  });

  if (existing) {
    await updateRows(client, TABLES.avaliacaoRisco, { id_moradia: moradiaId }, values, 'atualizar avaliacao de risco');
    return;
  }

  await insertSingle(client, TABLES.avaliacaoRisco, values, 'criar avaliacao de risco');
}

export async function updateFamilyAggregate(moradiaId: string, dto: UpdateFamilyDto): Promise<FamilyAggregate> {
  const client: any = getSupabaseClient();

  if (dto.moradia) {
    await updateRows(client, TABLES.moradia, { id: moradiaId }, cleanRow({
      destino_evacuacao: dto.moradia.destinoEvacuacao,
      meio_recebimento_alerta: dto.moradia.meioRecebimentoAlerta
    }), 'atualizar moradia');
  }

  if (dto.endereco) await updateEndereco(moradiaId, dto.endereco);
  if (dto.construcao) await updateConstrucao(moradiaId, dto.construcao);
  if (dto.avaliacaoRisco) await updateAvaliacaoRisco(moradiaId, dto.avaliacaoRisco);

  if (dto.responsavel) {
    const chefe = await findChiefByMoradiaId(moradiaId);
    if (chefe?.id_pessoa) await updatePessoa(String(chefe.id_pessoa), dto.responsavel);
    if (chefe?.id) await updateChefe(String(chefe.id), dto.responsavel);
    if (chefe?.id_pessoa && dto.responsavel.vulnerabilidade) {
      await upsertVulnerability(chefe.id_pessoa, dto.responsavel.vulnerabilidade);
    }
  }

  for (const membro of dto.membros ?? []) {
    if (!membro.id) continue;
    await updatePessoa(membro.id, membro);
    if (membro.vulnerabilidade) await upsertVulnerability(membro.id, membro.vulnerabilidade);
    if (membro.parentesco || membro.situacaoOperacional) {
      await updateRows(client, TABLES.membro, { id_pessoa: membro.id }, cleanRow({
        parentesco: membro.parentesco,
        situacao_operacional: membro.situacaoOperacional
      }), 'atualizar membro');
    }
  }

  const aggregate = await findFamilyAggregateById(moradiaId);
  if (!aggregate) throw new Error('Familia nao encontrada apos atualizacao');
  return aggregate;
}

export async function insertAnimals(moradiaId: string | number, animais: AnimalDto[]): Promise<Array<AnimalDto & { id: string }>> {
  const client: any = getSupabaseClient();
  const rows = animais.map((animal) => ({
    id_moradia: moradiaId,
    especie: animal.especie,
    porte: animal.porte ?? null,
    quantidade: animal.quantidade ?? 1,
    observacoes: animal.observacoes ?? null
  }));

  const { data, error } = await client
    .from(TABLES.animal)
    .insert(rows)
    .select();

  if (error) throw toRepositoryError('criar animais', error);

  return (data ?? []).map((row: Row) => ({
    id: String(row.id),
    especie: row.especie,
    porte: row.porte,
    quantidade: row.quantidade,
    observacoes: row.observacoes
  }));
}

export async function findOutdatedFamilies(cutoffDate: Date): Promise<FamilyAggregate[]> {
  const families = await findFamilies({ incluirInativos: true });
  return families.filter((family) => {
    const lastHistory = family.historicoAlteracao
      .map((entry) => entry.dataAlteracao)
      .filter(Boolean)
      .sort()
      .at(-1);
    const lastInteraction = new Date(lastHistory || family.criadoEm);
    return lastInteraction < cutoffDate;
  });
}

export async function updateMoradiaStatus(moradiaId: string, status: FamilyStatus): Promise<void> {
  const client: any = getSupabaseClient();
  await updateRows(client, TABLES.moradia, { id: moradiaId }, { status }, 'atualizar status da moradia');
}

export async function insertHistory(entry: HistoryEntry): Promise<HistoryEntry> {
  const client: any = getSupabaseClient();
  const { data, error } = await client
    .from(TABLES.historico)
    .insert(toHistoryRow(entry))
    .select()
    .single();

  if (error) throw toRepositoryError('registrar historico', error);
  return normalizeHistoryRow(data);
}

export async function insertHistoryMany(entries: HistoryEntry[]): Promise<HistoryEntry[]> {
  const saved: HistoryEntry[] = [];
  for (const entry of entries) {
    saved.push(await insertHistory(entry));
  }
  return saved;
}

async function assertProfessionalExists(idProfissional: number): Promise<void> {
  const client: any = getSupabaseClient();
  const row = await selectMaybeSingle(client, TABLES.profissional, { id: idProfissional }, 'buscar profissional');
  if (!row) throw new Error(`Profissional ${idProfissional} nao encontrado`);
}

async function insertMoradiaWithOptionalOfflineId(dto: CreateFamilyDto): Promise<Row> {
  const client: any = getSupabaseClient();
  const base = {
    id_profissional: dto.idProfissional,
    destino_evacuacao: dto.moradia.destinoEvacuacao ?? null,
    meio_recebimento_alerta: dto.moradia.meioRecebimentoAlerta ?? null,
    status: dto.moradia.status || 'ativo'
  };

  if (!dto.offlineId) return insertSingle(client, TABLES.moradia, base, 'criar moradia');

  try {
    return await insertSingle(client, TABLES.moradia, {
      ...base,
      offline_id: dto.offlineId,
      sincronizado_em: new Date().toISOString()
    }, 'criar moradia com offlineId');
  } catch (error) {
    if (!isMissingColumnMessage(error)) throw error;
    return insertSingle(client, TABLES.moradia, base, 'criar moradia');
  }
}

async function hydrateFamily(moradia: Row): Promise<FamilyAggregate> {
  const client: any = getSupabaseClient();
  const idMoradia = moradia.id;
  const [endereco, construcao, avaliacaoRisco, pessoas, chefe, animais, historico] = await Promise.all([
    selectMaybeSingle(client, TABLES.endereco, { id_moradia: idMoradia }, 'buscar endereco'),
    selectMaybeSingle(client, TABLES.construcao, { id_moradia: idMoradia }, 'buscar construcao'),
    selectMaybeSingle(client, TABLES.avaliacaoRisco, { id_moradia: idMoradia }, 'buscar avaliacao de risco'),
    selectMany(client, TABLES.pessoa, { id_moradia: idMoradia }, 'buscar pessoas'),
    selectMaybeSingle(client, TABLES.chefe, { id_moradia: idMoradia }, 'buscar chefe'),
    selectMany(client, TABLES.animal, { id_moradia: idMoradia }, 'buscar animais'),
    selectMany(client, TABLES.historico, { id_moradia: idMoradia }, 'buscar historico')
  ]);

  const fotos = endereco?.id ? await selectMany(client, TABLES.foto, { id_endereco: endereco.id }, 'buscar fotos') : [];
  const personIds = pessoas.map((pessoa) => pessoa.id);
  const vulnerabilidades = personIds.length
    ? await selectIn(client, TABLES.vulnerabilidade, 'id_pessoa', personIds, 'buscar vulnerabilidades')
    : [];
  const membrosRows = chefe?.id ? await selectMany(client, TABLES.membro, { id_chefe: chefe.id }, 'buscar membros') : [];

  const vulnerabilityByPersonId = new Map(vulnerabilidades.map((row) => [String(row.id_pessoa), normalizeVulnerabilityRow(row)]));
  const memberByPersonId = new Map(membrosRows.map((row) => [String(row.id_pessoa), row]));
  const responsiblePerson = pessoas.find((pessoa) => String(pessoa.id) === String(chefe?.id_pessoa)) ?? pessoas[0];

  if (!responsiblePerson) throw new Error(`Moradia ${idMoradia} sem pessoa responsavel`);

  const responsavel = mapResponsible(responsiblePerson, chefe, vulnerabilityByPersonId.get(String(responsiblePerson.id)));
  const membros = pessoas
    .filter((pessoa) => String(pessoa.id) !== String(responsiblePerson.id))
    .map((pessoa) => mapMember(pessoa, vulnerabilityByPersonId.get(String(pessoa.id)), memberByPersonId.get(String(pessoa.id))));
  const moradores = [responsavel, ...membros];
  const normalizedConstruction = normalizeConstructionRow(construcao);
  const normalizedAddress = normalizeAddressRow(endereco);
  const normalizedRisk = normalizeRiskAssessmentRow(avaliacaoRisco);
  const vulnerabilities = [responsavel.vulnerabilidade, ...membros.map((membro) => membro.vulnerabilidade)];
  const prioridadeEvacuacao = calculatePriorityFromInputs(vulnerabilities, normalizedConstruction.grauRisco);

  return {
    id: String(idMoradia),
    idMoradia: String(idMoradia),
    idProfissional: String(moradia.id_profissional),
    offlineId: moradia.offline_id ?? null,
    moradia: {
      status: moradia.status || 'ativo',
      destinoEvacuacao: moradia.destino_evacuacao ?? null,
      meioRecebimentoAlerta: moradia.meio_recebimento_alerta ?? null,
      grauRisco: normalizedConstruction.grauRisco,
      areaRisco: normalizedRisk.areaRisco,
      bairro: normalizedAddress.bairro
    },
    endereco: normalizedAddress,
    construcao: normalizedConstruction,
    avaliacaoRisco: normalizedRisk,
    responsavel,
    membros,
    moradores,
    fotos: fotos.map(normalizePhotoRow),
    animais: animais.map(normalizeAnimalRow),
    historicoAlteracao: historico.map(normalizeHistoryRow),
    prioridadeEvacuacao,
    totalMoradores: moradores.length,
    criadoEm: moradia.data_criacao,
    sincronizadoEm: moradia.sincronizado_em ?? null
  };
}

function applyFamilyFilters(families: FamilyAggregate[], filters: FamilyFilters): FamilyAggregate[] {
  return families.filter((family) => {
    if (!filters.incluirInativos && family.moradia.status === 'inativo') return false;
    if (filters.nome && !family.moradores.some((person) => normalizeSearch(person.nomeCompleto).includes(normalizeSearch(filters.nome)))) return false;
    if (filters.bairro && normalizeSearch(family.endereco.bairro) !== normalizeSearch(filters.bairro)) return false;
    if (filters.areaRisco && normalizeSearch(family.avaliacaoRisco.areaRisco) !== normalizeSearch(filters.areaRisco)) return false;
    if (filters.setorRisco && normalizeSearch(family.avaliacaoRisco.areaRisco) !== normalizeSearch(filters.setorRisco)) return false;
    if (filters.grauRisco && family.construcao.grauRisco !== filters.grauRisco) return false;
    if (filters.prioridade && family.prioridadeEvacuacao !== filters.prioridade) return false;

    const vulnerabilities = family.moradores.map((person) => person.vulnerabilidade);
    if (filters.vulnerabilidade) {
      const needle = normalizeSearch(filters.vulnerabilidade);
      const matches = vulnerabilities.some((item) => {
        return normalizeSearch(item.tipoMobilidade).includes(needle) || normalizeSearch(item.tipoDeficiencia).includes(needle);
      });
      if (!matches) return false;
    }
    if (filters.tipoMobilidade && !vulnerabilities.some((item) => item.tipoMobilidade === filters.tipoMobilidade)) return false;
    if (filters.tipoDeficiencia && !vulnerabilities.some((item) => item.tipoDeficiencia === filters.tipoDeficiencia)) return false;
    if (filters.gestante !== undefined && !vulnerabilities.some((item) => Boolean(item.gestante) === filters.gestante)) return false;
    if (filters.lactante !== undefined && !vulnerabilities.some((item) => Boolean(item.lactante) === filters.lactante)) return false;

    return true;
  });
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
  const cleaned = cleanRow(values);
  if (Object.keys(cleaned).length === 0) return;

  let query = client.from(table).update(cleaned);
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

function toAddressRow(dto: AddressDto, idMoradia: string | number): Row {
  return {
    id_moradia: idMoradia,
    rua: dto.rua,
    numero: dto.numero,
    bairro: dto.bairro,
    complemento: dto.complemento ?? null,
    cidade: dto.cidade || 'Santo Andre',
    cep: dto.cep ?? null,
    referencia: dto.referencia ?? null,
    coordenadas: formatPoint(dto.coordenadas),
    estado: dto.estado || 'SP'
  };
}

function toConstructionRow(dto: CreateFamilyDto['construcao'], idMoradia: string | number): Row {
  return {
    id_moradia: idMoradia,
    numero_pavimentos: dto.numeroPavimentos,
    tipo_construcao: dto.tipoConstrucao,
    uso_imovel: dto.usoImovel,
    condicao_ocupacao: dto.condicaoOcupacao,
    tempo_residencia: dto.tempoResidencia ?? null,
    grau_risco: dto.grauRisco
  };
}

function toRiskAssessmentRow(dto: CreateFamilyDto['avaliacaoRisco'], idMoradia: string | number): Row {
  return {
    id_moradia: idMoradia,
    observacoes: dto.observacoes ?? null,
    historico_ocorrencias: dto.historicoOcorrencias ?? null,
    area_risco: dto.areaRisco
  };
}

function toPersonRow(dto: ResponsibleDto | MemberDto, idMoradia: string | number): Row {
  return {
    id_moradia: idMoradia,
    nome_completo: dto.nomeCompleto,
    data_nascimento: dto.dataNascimento,
    sexo: dto.sexo,
    renda: dto.renda ?? null,
    escolaridade: dto.escolaridade ?? null,
    status_vida: dto.statusVida || 'ativo'
  };
}

function toResponsibleRow(dto: ResponsibleDto, idMoradia: string | number, idPessoa: string | number): Row {
  return {
    id_moradia: idMoradia,
    id_pessoa: idPessoa,
    ...toResponsiblePatchRow(dto)
  };
}

function toResponsiblePatchRow(dto: Partial<ResponsibleDto>): Row {
  return {
    nome_social: dto.nomeSocial,
    cpf: dto.cpf,
    rg: dto.rg,
    telefone: dto.telefone,
    email: dto.email,
    nis: dto.nis,
    cor_raca: dto.corRaca,
    estado_civil: dto.estadoCivil,
    nome_pai: dto.nomePai,
    nome_mae: dto.nomeMae,
    profissao: dto.profissao,
    tempo_residencia: dto.tempoResidencia,
    telefone_emergencia: dto.telefoneEmergencia
  };
}

function toMemberRow(dto: MemberDto, idChefe: string | number, idPessoa: string | number): Row {
  return {
    id_chefe: idChefe,
    id_pessoa: idPessoa,
    parentesco: dto.parentesco,
    situacao_operacional: dto.situacaoOperacional || 'presente'
  };
}

function toVulnerabilityRow(idPessoa: string | number, dto: VulnerabilityDto): Row {
  return {
    id_pessoa: idPessoa,
    tipo_deficiencia: dto.tipoDeficiencia || 'nenhuma',
    observacao: dto.observacao ?? null,
    tipo_mobilidade: dto.tipoMobilidade,
    necessita_medicacao: Boolean(dto.necessitaMedicacao),
    medicacao: dto.medicacao ?? null,
    gestante: Boolean(dto.gestante),
    periodo_gestacional: dto.periodoGestacional ?? null,
    lactante: Boolean(dto.lactante),
    periodo_amamentacao: dto.periodoAmamentacao ?? null
  };
}

function toHistoryRow(entry: HistoryEntry): Row {
  return {
    id_moradia: entry.idMoradia,
    id_profissional: entry.idProfissional,
    entidade_alterada: entry.entidadeAlterada,
    campo_alterado: entry.campoAlterado,
    valor_anterior: stringifyHistoryValue(entry.valorAnterior),
    valor_novo: stringifyHistoryValue(entry.valorNovo),
    motivo_alteracao: entry.motivoAlteracao,
    data_alteracao: entry.dataAlteracao ?? new Date().toISOString()
  };
}

function mapResponsible(person: Row, chefe: Row | null, vulnerability?: VulnerabilityDto): ResponsibleDto & { id: string; vulnerabilidade: VulnerabilityDto } {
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

function mapMember(person: Row, vulnerability?: VulnerabilityDto, member?: Row): MemberDto & { id: string; vulnerabilidade: VulnerabilityDto } {
  return {
    ...mapPersonBase(person),
    parentesco: member?.parentesco || 'nao_parente',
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

function normalizeAddressRow(row: Row | null): AddressDto {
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

function normalizeConstructionRow(row: Row | null): CreateFamilyDto['construcao'] {
  return {
    numeroPavimentos: row?.numero_pavimentos || '1',
    tipoConstrucao: row?.tipo_construcao || 'alvenaria',
    usoImovel: row?.uso_imovel || 'residencial',
    condicaoOcupacao: row?.condicao_ocupacao || 'proprio',
    tempoResidencia: row?.tempo_residencia ?? null,
    grauRisco: row?.grau_risco || 'R1'
  };
}

function normalizeRiskAssessmentRow(row: Row | null): CreateFamilyDto['avaliacaoRisco'] {
  return {
    areaRisco: row?.area_risco || 'nao_informado',
    observacoes: row?.observacoes ?? null,
    historicoOcorrencias: row?.historico_ocorrencias ?? null
  };
}

function normalizeVulnerabilityRow(row: Row | null): VulnerabilityDto {
  return normalizeVulnerability({
    tipoMobilidade: row?.tipo_mobilidade,
    tipoDeficiencia: row?.tipo_deficiencia,
    observacao: row?.observacao,
    necessitaMedicacao: row?.necessita_medicacao,
    medicacao: row?.medicacao,
    gestante: row?.gestante,
    periodoGestacional: row?.periodo_gestacional,
    lactante: row?.lactante,
    periodoAmamentacao: row?.periodo_amamentacao
  });
}

function normalizePhotoRow(row: Row): PhotoDto & { id: string } {
  return {
    id: String(row.id),
    tipo: row.tipo,
    url: row.url
  };
}

function normalizeAnimalRow(row: Row): AnimalDto & { id: string } {
  return {
    id: String(row.id),
    especie: row.especie,
    porte: row.porte,
    quantidade: row.quantidade,
    observacoes: row.observacoes
  };
}

function normalizeHistoryRow(row: Row): HistoryEntry {
  return {
    id: String(row.id),
    idMoradia: String(row.id_moradia),
    idProfissional: String(row.id_profissional),
    entidadeAlterada: row.entidade_alterada,
    campoAlterado: row.campo_alterado,
    valorAnterior: row.valor_anterior,
    valorNovo: row.valor_novo,
    motivoAlteracao: row.motivo_alteracao,
    dataAlteracao: row.data_alteracao
  };
}

function formatPoint(coordinates?: AddressDto['coordenadas']): string | null {
  if (!coordinates) return null;
  return `(${coordinates.longitude},${coordinates.latitude})`;
}

function parsePoint(value: unknown): AddressDto['coordenadas'] {
  if (!value) return null;
  if (typeof value === 'object' && 'latitude' in value && 'longitude' in value) {
    return value as AddressDto['coordenadas'];
  }

  const match = String(value).match(/\(?\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)?/);
  if (!match) return null;
  return { longitude: Number(match[1]), latitude: Number(match[2]) };
}

function cleanRow(row: Row): Row {
  return Object.fromEntries(Object.entries(row).filter(([, value]) => value !== undefined));
}

function normalizeSearch(value: unknown): string {
  return String(value ?? '').trim().toLowerCase();
}

function stringifyHistoryValue(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') return value;
  return JSON.stringify(value);
}

function toRepositoryError(action: string, error: SupabaseError): Error {
  const details = [error.message, error.details, error.hint, error.code].filter(Boolean).join(' | ');
  return new Error(`Erro ao ${action} no Supabase: ${details}`);
}

function isMissingColumnError(error: SupabaseError): boolean {
  return error.code === '42703' || error.message?.includes('offline_id') || error.message?.includes('sincronizado_em');
}

function isMissingColumnMessage(error: unknown): boolean {
  return error instanceof Error && (error.message.includes('offline_id') || error.message.includes('sincronizado_em'));
}
