import { getSupabaseClient } from '../config/banco.config';
import {
  AddressDto,
  AnimalDto,
  CreateFamilyDto,
  FamilyAggregate,
  FamilyFilters,
  FamilyStatus,
  FamilySyncMetadata,
  HealthDto,
  HistoryEntry,
  MemberDto,
  PhotoDto,
  ResponsibleDto,
  TransferResidentsDto,
  UpdateFamilyDto,
  VulnerabilityDto
} from '../types/dominio.types';
import { calculatePriorityFromInputs, calculatePriorityScoreFromInputs, normalizeVulnerability } from '../utils/prioridade.util';
import { calculateAge } from '../utils/idade.util';

type Row = Record<string, any>;
type SupabaseError = {
  code?: string;
  message: string;
  details?: string | null;
  hint?: string | null;
};

// Nomes reais das tabelas no Supabase. O repository isola esse detalhe do resto da API.
const TABLES = {
  profissional: 'PROFISSIONAL',
  moradia: 'MORADIA',
  endereco: 'ENDERECO',
  construcao: 'INFORMACOES_CONSTRUCAO',
  avaliacaoRisco: 'AVALIACAO_RISCO',
  pessoa: 'PESSOA',
  chefe: 'CHEFE_FAMILIA',
  vulnerabilidade: 'VULNERABILIDADE',
  pessoaDeficiencia: 'PESSOA_DEFICIENCIA',
  animal: 'ANIMAL',
  foto: 'FOTO',
  vinculo: 'VINCULO_MORADIA_PESSOA'
};

const TIPOS_DEFICIENCIA = ['motora', 'visual', 'auditiva', 'intelectual'];

// Persiste o cadastro completo: moradia, endereco, construcao, risco, pessoas, fotos e animais.
export async function createFamilyAggregate(dto: CreateFamilyDto): Promise<FamilyAggregate> {
  const client: any = getSupabaseClient();
  const audit = auditFromDto(dto);

  // A API fala em familia, mas no banco a entidade raiz e MORADIA.
  // Todo o resto pendura nesse id para montar o agregado completo.
  const moradia = await insertMoradiaWithOptionalOfflineId(dto);
  const idMoradia = moradia.id;
  
  const endereco = await insertEnderecoRow(client, toAddressRow(dto.endereco, idMoradia), 'criar endereco');
  await insertSingleWithOptionalColumns(client, TABLES.construcao, toConstructionRow(dto.construcao, idMoradia), 'criar informacoes de construcao', ['tipo_construcao_outro']);
  await insertSingle(client, TABLES.avaliacaoRisco, toRiskAssessmentRow(dto.avaliacaoRisco, idMoradia), 'criar avaliacao de risco');

  
  const responsiblePerson = await insertPersonRow(client, toPersonRow(dto.responsavel, idMoradia), 'criar pessoa responsavel');
  await insertResponsibleRow(client, dto.responsavel, idMoradia, responsiblePerson.id);
  
  await insertPersonLink(idMoradia, responsiblePerson.id, dto.idProfissional, 'Cadastro do chefe de familia', audit);
  await upsertVulnerability(responsiblePerson.id, dto.responsavel.vulnerabilidade);
  
  for (const membro of dto.membros) {
    const person = await insertPersonRow(client, toPersonRow(membro, idMoradia), 'criar membro familiar');
    await insertPersonLink(idMoradia, person.id, dto.idProfissional, 'Cadastro de morador', audit);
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

// Localiza cadastro sincronizado previamente pelo identificador gerado no modo offline.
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

// Carrega uma familia pelo id da moradia e devolve o agregado usado pela API.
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

// Lista familias em formato agregado e aplica filtros operacionais.
export async function findFamilies(filters: FamilyFilters = {}): Promise<FamilyAggregate[]> {
  const client: any = getSupabaseClient();
  const { data, error } = await client
    .from(TABLES.moradia)
    .select('*')
    .order('data_criacao', { ascending: false });

  if (error) throw toRepositoryError('listar moradias', error);

  // A listagem retorna o mesmo formato agregado usado no detalhe.
  // Isso evita respostas diferentes para o mesmo recurso.
  const hydratedResults = await Promise.allSettled((data ?? []).map((moradia: Row) => hydrateFamily(moradia)));
  const hydrated = hydratedResults.flatMap((result, index) => {
    if (result.status === 'fulfilled') return [result.value];
    console.warn(`Moradia ${(data ?? [])[index]?.id ?? 'desconhecida'} ignorada na listagem:`, result.reason);
    return [];
  });

  return applyFamilyFilters(hydrated, filters);
}

// Alias semantico para buscas; hoje reaproveita a mesma leitura da listagem.
export async function searchFamilyAggregates(filters: FamilyFilters = {}): Promise<FamilyAggregate[]> {
  return findFamilies(filters);
}

// Alias semantico para o mapa; retorna familias com dados suficientes para gerar pontos.
export async function findMapPoints(filters: FamilyFilters = {}): Promise<FamilyAggregate[]> {
  return findFamilies(filters);
}

// Confirma se uma pessoa pertence a moradia antes de atualizar dados de saude.
export async function findPersonInFamily(moradiaId: string, pessoaId: string): Promise<Row | null> {
  const client: any = getSupabaseClient();
  return selectMaybeSingle(client, TABLES.pessoa, { id: pessoaId, id_moradia: moradiaId }, 'buscar pessoa na moradia');
}

// RN04: informa se uma pessoa identificada ja possui vinculo residencial ativo.
export async function findActiveFamilyIdByPersonId(pessoaId: string): Promise<string | null> {
  const client: any = getSupabaseClient();
  const link = await selectMaybeSingle(
    client,
    TABLES.vinculo,
    { id_pessoa: pessoaId, status_vinculo: 'ativo' },
    'buscar vinculo residencial ativo da pessoa'
  );

  return link?.id_moradia ? String(link.id_moradia) : null;
}

// Cria ou atualiza a vulnerabilidade de uma pessoa, sempre normalizando valores padrao.
export async function upsertVulnerability(pessoaId: string | number, dto: Partial<HealthDto | VulnerabilityDto>): Promise<VulnerabilityDto> {
  const client: any = getSupabaseClient();
  const normalized = normalizeVulnerability(dto);
  const { data, error } = await client
    .from(TABLES.vulnerabilidade)
    .upsert(toVulnerabilityRow(pessoaId, normalized), { onConflict: 'id_pessoa' })
    .select()

  if (error) throw toRepositoryError('salvar vulnerabilidade', error);
  await replacePessoaDeficiencias(client, pessoaId, normalized.tipoDeficiencia);
  return normalizeVulnerabilityRow({ ...data[0], tipo_deficiencia: normalized.tipoDeficiencia });
}

// Busca o endereco porque fotos sao ligadas a ENDERECO, nao diretamente a MORADIA.
export async function findEnderecoByMoradiaId(moradiaId: string): Promise<Row | null> {
  const client: any = getSupabaseClient();
  return selectMaybeSingle(client, TABLES.endereco, { id_moradia: moradiaId }, 'buscar endereco da moradia');
}

// Insere metadados de foto e retorna o formato exposto pela API.
export async function insertPhoto(idEndereco: string | number, dto: PhotoDto): Promise<PhotoDto & { id: string }> {
  const client: any = getSupabaseClient();
  const row = await insertSingleWithOptionalColumns(client, TABLES.foto, {
    id_endereco: idEndereco,
    tipo: dto.tipo,
    url: dto.url,
    nome_arquivo: dto.nomeArquivo ?? null,
    anexada_em: dto.anexadaEm ?? new Date().toISOString()
  }, 'criar foto', ['nome_arquivo', 'anexada_em']);

  return normalizePhotoRow(row);
}

// Consulta apenas o status para regras rapidas de edicao/inativacao.
export async function findFamilyStatus(moradiaId: string): Promise<FamilyStatus | null> {
  const client: any = getSupabaseClient();
  const row = await selectMaybeSingle(client, TABLES.moradia, { id: moradiaId }, 'buscar status da moradia');
  return row?.status ?? null;
}

export async function findFamilySyncMetadata(moradiaId: string): Promise<FamilySyncMetadata | null> {
  const client: any = getSupabaseClient();
  const { data, error } = await client
    .from(TABLES.moradia)
    .select('id, versao, data_atualizacao, ultima_mutacao_cliente')
    .eq('id', moradiaId)
    .maybeSingle();

  if (error) throw toRepositoryError('buscar metadados de sincronizacao da moradia', error);
  if (!data) return null;

  return {
    idMoradia: String(data.id),
    versao: Number(data.versao ?? 1),
    dataAtualizacao: data.data_atualizacao ?? null,
    ultimaMutacaoCliente: data.ultima_mutacao_cliente ?? null
  };
}

export async function touchMoradiaSyncMetadata(
  moradiaId: string,
  clientMutationId?: string,
  audit: { operadorNome?: string | null; operadorCpf?: string | null } = {}
): Promise<void> {
  const client: any = getSupabaseClient();
  const auditPatch = auditUpdateRow(audit);
  await updateRowsWithOptionalColumns(
    client,
    TABLES.moradia,
    { id: moradiaId },
    cleanRow({
      data_ultima_confirmacao: new Date().toISOString(),
      ultima_mutacao_cliente: clientMutationId,
      ...auditPatch
    }),
    'atualizar metadados de sincronizacao da moradia',
    ['ultima_mutacao_cliente', 'operador_atualizacao_nome', 'operador_atualizacao_cpf']
  );
}

// Retorna o registro de chefe de familia associado a uma moradia.
export async function findChiefByMoradiaId(moradiaId: string): Promise<Row | null> {
  const client: any = getSupabaseClient();
  return selectMaybeSingle(client, TABLES.chefe, { id_moradia: moradiaId }, 'buscar chefe da familia');
}

// Atualiza campos gerais de uma pessoa, incluindo membros e responsavel.
export async function updatePessoa(pessoaId: string, dto: Partial<ResponsibleDto | MemberDto>): Promise<void> {
  const client: any = getSupabaseClient();
  await updateRowsWithOptionalColumns(
    client,
    TABLES.pessoa,
    { id: pessoaId },
    cleanRow({
      nome_completo: dto.nomeCompleto,
      nome_social: emptyToNull(dto.nomeSocial),
      apelido: emptyToNull(dto.apelido),
      cpf: emptyToNull(dto.cpf),
      data_nascimento: dto.dataNascimento,
      sexo: dto.sexo,
      renda: dto.renda,
      escolaridade: dto.escolaridade,
      status_vida: dto.statusVida,
      parentesco: 'parentesco' in dto ? dto.parentesco : undefined,
      parentesco_outro: 'parentescoOutro' in dto ? emptyToNull(dto.parentescoOutro) : undefined,
      situacao_operacional: 'situacaoOperacional' in dto ? dto.situacaoOperacional : undefined
    }),
    'atualizar pessoa',
    ['nome_social', 'apelido', 'cpf', 'parentesco_outro']
  );
}

// Atualiza campos especificos do chefe de familia.
export async function updateChefe(chefeId: string, dto: Partial<ResponsibleDto>): Promise<void> {
  const client: any = getSupabaseClient();
  await updateRowsWithOptionalColumns(
    client,
    TABLES.chefe,
    { id: chefeId },
    cleanRow(toResponsiblePatchRow(dto)),
    'atualizar chefe de familia',
    ['rg']
  );
}

// Atualiza o endereco da moradia, convertendo coordenadas para o formato aceito pelo banco.
export async function updateEndereco(moradiaId: string, dto: Partial<AddressDto>): Promise<void> {
  const client: any = getSupabaseClient();
  await updateRowsWithOptionalColumns(client, TABLES.endereco, { id_moradia: moradiaId }, cleanRow({
    rua: dto.rua,
    numero: dto.numero,
    bairro: dto.bairro,
    complemento: dto.complemento,
    cidade: dto.cidade,
    cep: dto.cep,
    pais: dto.pais,
    referencia: emptyToNull(dto.referencia),
    coordenadas: dto.coordenadas === undefined ? undefined : formatPoint(dto.coordenadas),
    estado: dto.estado,
    localizacao_manual: dto.localizacaoManual,
    justificativa_localizacao_manual: emptyToNull(dto.justificativaLocalizacaoManual),
    gps_accuracy: dto.coordenadas?.accuracy,
    gps_origem: dto.coordenadas?.origem,
    gps_capturado_em: dto.coordenadas?.capturadoEm
  }), 'atualizar endereco', ['pais', 'localizacao_manual', 'justificativa_localizacao_manual', 'gps_accuracy', 'gps_origem', 'gps_capturado_em']);
}

// Atualiza caracteristicas construtivas usadas tambem no calculo de prioridade.
export async function updateConstrucao(moradiaId: string, dto: Partial<CreateFamilyDto['construcao']>): Promise<void> {
  const client: any = getSupabaseClient();
  await updateRowsWithOptionalColumns(client, TABLES.construcao, { id_moradia: moradiaId }, cleanRow({
    numero_pavimentos: dto.numeroPavimentos,
    tipo_construcao: dto.tipoConstrucao,
    tipo_construcao_outro: emptyToNull(dto.tipoConstrucaoOutro),
    uso_imovel: dto.usoImovel,
    condicao_ocupacao: dto.condicaoOcupacao,
    tempo_residencia: dto.tempoResidencia,
    grau_risco: dto.grauRisco
  }), 'atualizar informacoes de construcao', ['tipo_construcao_outro']);
}

// Mantem uma entrada clara para atualizar avaliacao de risco via service.
export async function updateAvaliacaoRisco(moradiaId: string, dto: Partial<CreateFamilyDto['avaliacaoRisco']>): Promise<void> {
  await upsertRiskAssessment(moradiaId, dto);
}

// Cria avaliacao de risco se ela ainda nao existir; caso exista, atualiza os campos enviados.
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

// Atualiza o agregado de familia distribuindo cada bloco para sua tabela correspondente.
export async function updateFamilyAggregate(moradiaId: string, dto: UpdateFamilyDto): Promise<FamilyAggregate> {
  const client: any = getSupabaseClient();
  const auditPatch = auditUpdateRow(dto);

  if (dto.moradia) {
    await updateRowsWithOptionalColumns(client, TABLES.moradia, { id: moradiaId }, cleanRow({
      destino_evacuacao: dto.moradia.destinoEvacuacao,
      meio_recebimento_alerta: dto.moradia.meioRecebimentoAlerta,
      possui_veiculo: dto.moradia.possuiVeiculo,
      ultima_mutacao_cliente: dto.clientMutationId,
      ...auditPatch
    }), 'atualizar moradia', ['possui_veiculo', 'ultima_mutacao_cliente', 'versao', 'operador_atualizacao_nome', 'operador_atualizacao_cpf']);
  } else if (dto.clientMutationId || Object.keys(auditPatch).length) {
    await updateRowsWithOptionalColumns(client, TABLES.moradia, { id: moradiaId }, cleanRow({
      ultima_mutacao_cliente: dto.clientMutationId,
      ...auditPatch
    }), 'atualizar metadados da moradia', ['ultima_mutacao_cliente', 'operador_atualizacao_nome', 'operador_atualizacao_cpf']);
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
    if (membro.id) {
      await updatePessoa(membro.id, membro);
      if (membro.vulnerabilidade) await upsertVulnerability(membro.id, membro.vulnerabilidade);
    } else {
      await insertMemberInFamily(client, moradiaId, membro);
    }
  }

  if (dto.animais) await replaceAnimals(moradiaId, dto.animais);
  if (dto.fotos) await replaceFamilyPhotos(moradiaId, dto.fotos);

  const aggregate = await findFamilyAggregateById(moradiaId);
  if (!aggregate) throw new Error('Familia nao encontrada apos atualizacao');
  return aggregate;
}

async function insertMemberInFamily(client: any, moradiaId: string, membro: Partial<MemberDto & { vulnerabilidade: Partial<VulnerabilityDto> }>): Promise<void> {
  const memberForInsert = {
    nomeCompleto: membro.nomeCompleto,
    dataNascimento: membro.dataNascimento,
    sexo: membro.sexo || 'nao_informado',
    renda: membro.renda ?? null,
    escolaridade: membro.escolaridade ?? null,
    statusVida: membro.statusVida || 'ativo',
    parentesco: membro.parentesco || 'outro_parente',
    parentescoOutro: membro.parentescoOutro ?? null,
    situacaoOperacional: membro.situacaoOperacional || 'presente',
    vulnerabilidade: membro.vulnerabilidade || {}
  } as MemberDto & { vulnerabilidade: Partial<VulnerabilityDto> };

  const person = await insertPersonRow(client, toPersonRow(memberForInsert, moradiaId), 'criar membro familiar');
  await upsertVulnerability(person.id, memberForInsert.vulnerabilidade);
}

async function replaceAnimals(moradiaId: string, animais: AnimalDto[]): Promise<void> {
  const client: any = getSupabaseClient();
  const { error } = await client.from(TABLES.animal).delete().eq('id_moradia', moradiaId);
  if (error) throw toRepositoryError('substituir animais', error);
  if (animais.length) await insertAnimals(moradiaId, animais);
}

async function replaceFamilyPhotos(moradiaId: string, fotos: PhotoDto[]): Promise<void> {
  const client: any = getSupabaseClient();
  const endereco = await findEnderecoByMoradiaId(moradiaId);
  if (!endereco) return;

  const { error } = await client.from(TABLES.foto).delete().eq('id_endereco', endereco.id);
  if (error) throw toRepositoryError('substituir fotos', error);

  for (const foto of fotos) {
    await insertPhoto(endereco.id, foto);
  }
}

// Insere animais vinculados a moradia ja validada pelas camadas superiores.
export async function insertAnimals(moradiaId: string | number, animais: AnimalDto[]): Promise<Array<AnimalDto & { id: string }>> {
  const client: any = getSupabaseClient();
  const rows = animais.map((animal) => ({
    id_moradia: moradiaId,
    especie: animal.especie,
    porte: animal.porte ?? null,
    quantidade: animal.quantidade ?? 1,
    observacoes: animal.observacoes ?? null,
    fotos: animal.fotos ?? []
  }));

  let { data, error } = await client
    .from(TABLES.animal)
    .insert(rows)
    .select();

  if (error && isMissingColumnError(error)) {
    const fallbackRows = rows.map(({ fotos, ...row }) => ({
      ...row,
      observacoes: appendAnimalPhotosToNotes(row.observacoes, fotos)
    }));
    const fallback = await client
      .from(TABLES.animal)
      .insert(fallbackRows)
      .select();

    data = fallback.data;
    error = fallback.error;
  }

  if (error) throw toRepositoryError('criar animais', error);

  return (data ?? []).map((row: Row) => ({
    id: String(row.id),
    especie: row.especie,
    porte: row.porte,
    quantidade: row.quantidade,
    observacoes: stripAnimalPhotosFromNotes(row.observacoes),
    fotos: normalizeAnimalPhotos(row.fotos, row.observacoes)
  }));
}

// Retorna cadastros sem atualizacao recente para apoiar revisao em campo.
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

// Altera apenas o status da moradia, usado no fluxo de inativacao.
export async function updateMoradiaStatus(moradiaId: string, status: FamilyStatus): Promise<void> {
  const client: any = getSupabaseClient();
  await updateRows(client, TABLES.moradia, { id: moradiaId }, { status }, 'atualizar status da moradia');
}

// Grava um item de historico/auditoria no vinculo operacional.
export async function insertHistory(entry: HistoryEntry): Promise<HistoryEntry> {
  const client: any = getSupabaseClient();
  const row = await insertSingleWithOptionalColumns(
    client,
    TABLES.vinculo,
    toHistoryRow(entry),
    'registrar historico',
    ['operador_nome', 'operador_cpf']
  );
  return normalizeHistoryRow(row);
}

// Salva varios historicos em sequencia para preservar erro individual do Supabase.
export async function insertHistoryMany(entries: HistoryEntry[]): Promise<HistoryEntry[]> {
  const saved: HistoryEntry[] = [];
  for (const entry of entries) {
    saved.push(await insertHistory(entry));
  }
  return saved;
}

// Lista historico da familia ordenado do mais recente para o mais antigo.
export async function findHistoryByFamilyId(moradiaId: string): Promise<HistoryEntry[]> {
  const client: any = getSupabaseClient();
  const rows = await selectMany(client, TABLES.vinculo, { id_moradia: moradiaId }, 'buscar historico de vinculos');
  return rows
    .map(normalizeHistoryRow)
    .sort((a, b) => String(b.dataAlteracao).localeCompare(String(a.dataAlteracao)));
}

// Remove foto somente quando ela pertence ao endereco da moradia informada.
export async function deletePhotoByFamilyId(moradiaId: string, fotoId: string): Promise<void> {
  const client: any = getSupabaseClient();
  const endereco = await findEnderecoByMoradiaId(moradiaId);
  if (!endereco) throw new Error('Endereco da familia nao encontrado');

  const foto = await selectMaybeSingle(client, TABLES.foto, { id: fotoId, id_endereco: endereco.id }, 'buscar foto da familia');
  if (!foto) throw new Error('Foto nao encontrada na familia informada');

  const { error } = await client
    .from(TABLES.foto)
    .delete()
    .eq('id', fotoId)
    .eq('id_endereco', endereco.id);

  if (error) throw toRepositoryError('remover foto', error);
}

// Move moradores da origem para outra moradia, mantendo o chefe original na casa de origem.
export async function transferResidentsByChief(moradiaOrigemId: string, dto: TransferResidentsDto): Promise<{ origem: string; destino: string; transferidos: number }> {
  const client: any = getSupabaseClient();
  const moradiaDestinoId = await resolveDestinationHousing(dto);
  if (String(moradiaDestinoId) === String(moradiaOrigemId)) throw new Error('Moradia de destino deve ser diferente da origem');

  const origem = await selectMaybeSingle(client, TABLES.moradia, { id: moradiaOrigemId }, 'buscar moradia origem');
  const destino = await selectMaybeSingle(client, TABLES.moradia, { id: moradiaDestinoId }, 'buscar moradia destino');
  if (!origem) throw new Error('Moradia de origem nao encontrada');
  if (!destino) throw new Error('Moradia de destino nao encontrada');

  const chefeOrigem = await findChiefByMoradiaId(moradiaOrigemId);
  const pessoas = await selectMany(client, TABLES.pessoa, { id_moradia: moradiaOrigemId }, 'buscar moradores da origem');
  const moradores = pessoas.filter((pessoa) => String(pessoa.id) !== String(chefeOrigem?.id_pessoa));

  for (const pessoa of moradores) {
    await updateRows(client, TABLES.pessoa, { id: pessoa.id }, {
      id_moradia: moradiaDestinoId,
      situacao_operacional: 'presente'
    }, 'transferir morador');

    await finishActiveLinks(String(pessoa.id), moradiaOrigemId);
    await insertPersonLink(moradiaDestinoId, pessoa.id, dto.idProfissional, dto.motivoAlteracao || 'Transferencia de moradores', {
      operadorNome: dto.operadorNome,
      operadorCpf: dto.operadorCpf
    });
  }

  return { origem: String(moradiaOrigemId), destino: String(moradiaDestinoId), transferidos: moradores.length };
}

async function insertPersonLink(
  moradiaId: string | number,
  pessoaId: string | number,
  idProfissional?: string | number | null,
  motivoAlteracao = 'Vinculo de pessoa com moradia',
  audit: { operadorNome?: string | null; operadorCpf?: string | null } = {}
): Promise<void> {
  // Registra quando a pessoa passou a pertencer a uma moradia.
  const client: any = getSupabaseClient();
  await insertSingleWithOptionalColumns(client, TABLES.vinculo, {
    id_moradia: moradiaId,
    id_profissional: idProfissional ?? null,
    operador_nome: audit.operadorNome ?? null,
    operador_cpf: audit.operadorCpf ?? null,
    id_pessoa: pessoaId,
    entidade_alterada: 'PESSOA',
    campo_alterado: 'id_moradia',
    valor_anterior: null,
    valor_novo: String(moradiaId),
    motivo_alteracao: motivoAlteracao,
    status_vinculo: 'ativo',
    data_inicio: new Date().toISOString()
  }, 'criar vinculo moradia-pessoa', ['operador_nome', 'operador_cpf']);
}

async function finishActiveLinks(pessoaId: string, moradiaId: string): Promise<void> {
  // Fecha vinculos antigos antes de abrir o novo vinculo na transferencia.
  const client: any = getSupabaseClient();
  const { error } = await client
    .from(TABLES.vinculo)
    .update({
      status_vinculo: 'transferido',
      data_fim: new Date().toISOString()
    })
    .eq('id_pessoa', pessoaId)
    .eq('id_moradia', moradiaId)
    .eq('status_vinculo', 'ativo');

  if (error) throw toRepositoryError('encerrar vinculo antigo', error);
}

async function resolveDestinationHousing(dto: TransferResidentsDto): Promise<string> {
  // A transferencia aceita destino por moradia ou pelo chefe da familia destino.
  if (dto.idMoradiaDestino) return String(dto.idMoradiaDestino);

  if (dto.idChefeDestino) {
    const client: any = getSupabaseClient();
    const chefeDestino = await selectMaybeSingle(client, TABLES.chefe, { id: dto.idChefeDestino }, 'buscar chefe destino');
    if (!chefeDestino) throw new Error('Chefe de familia destino nao encontrado');
    return String(chefeDestino.id_moradia);
  }

  throw new Error('Informe idMoradiaDestino ou idChefeDestino para transferir moradores');
}

async function insertMoradiaWithOptionalOfflineId(dto: CreateFamilyDto): Promise<Row> {
  // Cria a raiz do agregado e tenta guardar metadados de sincronizacao offline.
  const client: any = getSupabaseClient();
  const audit = auditFromDto(dto);
  const base = {
    id_profissional: dto.idProfissional ?? null,
    operador_cadastro_nome: audit.operadorNome ?? null,
    operador_cadastro_cpf: audit.operadorCpf ?? null,
    operador_atualizacao_nome: audit.operadorNome ?? null,
    operador_atualizacao_cpf: audit.operadorCpf ?? null,
    destino_evacuacao: dto.moradia.destinoEvacuacao ?? null,
    meio_recebimento_alerta: dto.moradia.meioRecebimentoAlerta ?? null,
    possui_veiculo: dto.moradia.possuiVeiculo ?? null,
    status: dto.moradia.status || 'ativo'
  };
  
  if (!dto.offlineId) return insertMoradiaRow(client, base, 'criar moradia');
  
  try {
    // offline_id existe na migration atual. O fallback cobre bancos antigos do grupo.
    return await insertMoradiaRow(client, {
      ...base,
      offline_id: dto.offlineId,
      sincronizado_em: new Date().toISOString()
    }, 'criar moradia com offlineId');
  } catch (error) {
    if (!isMissingColumnMessage(error)) throw error;
    return insertSingle(client, TABLES.moradia, base, 'criar moradia');
  }
}

function auditFromDto(dto: Pick<CreateFamilyDto | UpdateFamilyDto | TransferResidentsDto, 'operadorNome' | 'operadorCpf'>) {
  return {
    operadorNome: normalizeAuditValue(dto.operadorNome) ?? null,
    operadorCpf: normalizeAuditValue(dto.operadorCpf) ?? null
  };
}

function auditUpdateRow(audit: { operadorNome?: string | null; operadorCpf?: string | null }): Row {
  return cleanRow({
    operador_atualizacao_nome: normalizeAuditValue(audit.operadorNome),
    operador_atualizacao_cpf: normalizeAuditValue(audit.operadorCpf)
  });
}

function normalizeAuditValue(value?: string | null): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed || undefined;
}

async function hydrateFamily(moradia: Row): Promise<FamilyAggregate> {
  // Reconstrui uma resposta unica a partir das tabelas normalizadas do Supabase.
  const client: any = getSupabaseClient();
  const idMoradia = moradia.id;
  // Leitura em paralelo das tabelas 1:1 e 1:N ligadas a MORADIA.
  const [endereco, construcao, avaliacaoRisco, pessoas, chefe, animais, historico] = await Promise.all([
    selectMaybeSingle(client, TABLES.endereco, { id_moradia: idMoradia }, 'buscar endereco'),
    selectMaybeSingle(client, TABLES.construcao, { id_moradia: idMoradia }, 'buscar construcao'),
    selectMaybeSingle(client, TABLES.avaliacaoRisco, { id_moradia: idMoradia }, 'buscar avaliacao de risco'),
    selectMany(client, TABLES.pessoa, { id_moradia: idMoradia }, 'buscar pessoas'),
    selectMaybeSingle(client, TABLES.chefe, { id_moradia: idMoradia }, 'buscar chefe'),
    selectMany(client, TABLES.animal, { id_moradia: idMoradia }, 'buscar animais'),
    selectMany(client, TABLES.vinculo, { id_moradia: idMoradia }, 'buscar historico')
  ]);

  const fotos = endereco?.id ? await selectMany(client, TABLES.foto, { id_endereco: endereco.id }, 'buscar fotos') : [];
  const personIds = pessoas.map((pessoa) => pessoa.id);
  const vulnerabilidades = personIds.length
    ? await selectIn(client, TABLES.vulnerabilidade, 'id_pessoa', personIds, 'buscar vulnerabilidades')
    : [];
  const deficiencias = personIds.length
    ? await selectOptionalIn(client, TABLES.pessoaDeficiencia, 'id_pessoa', personIds, 'buscar deficiencias')
    : [];

  const disabilityByPersonId = groupDisabilitiesByPerson(deficiencias);
  const vulnerabilityByPersonId = new Map(vulnerabilidades.map((row) => {
    const pessoaId = String(row.id_pessoa);
    return [
      pessoaId,
      normalizeVulnerabilityRow({
        ...row,
        tipo_deficiencia: disabilityByPersonId.get(pessoaId) ?? row.tipo_deficiencia
      })
    ];
  }));
  const responsiblePerson = pessoas.find((pessoa) => String(pessoa.id) === String(chefe?.id_pessoa)) ?? pessoas[0];

  if (!responsiblePerson) throw new Error(`Moradia ${idMoradia} sem pessoa responsavel`);

  const responsavel = mapResponsible(responsiblePerson, chefe, vulnerabilityByPersonId.get(String(responsiblePerson.id)));
  const membros = pessoas
    .filter((pessoa) => String(pessoa.id) !== String(responsiblePerson.id))
    .map((pessoa) => mapMember(pessoa, vulnerabilityByPersonId.get(String(pessoa.id))));
  const moradores = [responsavel, ...membros];
  const normalizedConstruction = normalizeConstructionRow(construcao);
  const normalizedAddress = normalizeAddressRow(endereco);
  const normalizedRisk = normalizeRiskAssessmentRow(avaliacaoRisco);
  const vulnerabilities = [responsavel.vulnerabilidade, ...membros.map((membro) => membro.vulnerabilidade)];
  const prioridadeEvacuacao = calculatePriorityFromInputs(vulnerabilities, normalizedConstruction.grauRisco);
  const pontuacaoPrioridade = calculatePriorityScoreFromInputs(vulnerabilities, normalizedConstruction.grauRisco);

  return {
    id: String(idMoradia),
    idMoradia: String(idMoradia),
    idProfissional: moradia.id_profissional ? String(moradia.id_profissional) : null,
    operadorCadastroNome: moradia.operador_cadastro_nome ?? null,
    operadorCadastroCpf: moradia.operador_cadastro_cpf ?? null,
    operadorAtualizacaoNome: moradia.operador_atualizacao_nome ?? null,
    operadorAtualizacaoCpf: moradia.operador_atualizacao_cpf ?? null,
    offlineId: moradia.offline_id ?? null,
    moradia: {
      status: moradia.status || 'ativo',
      destinoEvacuacao: moradia.destino_evacuacao ?? null,
      meioRecebimentoAlerta: moradia.meio_recebimento_alerta ?? null,
      possuiVeiculo: moradia.possui_veiculo ?? null,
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
    pontuacaoPrioridade,
    totalMoradores: moradores.length,
    criadoEm: moradia.data_criacao,
    sincronizadoEm: moradia.sincronizado_em ?? null,
    versao: moradia.versao ?? undefined,
    dataAtualizacao: moradia.data_atualizacao ?? null,
    ultimaMutacaoCliente: moradia.ultima_mutacao_cliente ?? null
  };
}

function applyFamilyFilters(families: FamilyAggregate[], filters: FamilyFilters): FamilyAggregate[] {
  // Filtros em memoria porque o agregado vem de varias tabelas normalizadas.
  // Para volume alto, isso pode virar view/materialized view no banco.
  return families.filter((family) => {
    if (filters.idMoradia && String(family.idMoradia) !== String(filters.idMoradia) && String(family.id) !== String(filters.idMoradia)) return false;
    if (!filters.incluirInativos && family.moradia.status === 'inativo') return false;
    if (filters.status && family.moradia.status !== filters.status) return false;
    if (filters.idProfissional && Number(family.idProfissional) !== filters.idProfissional) return false;
    if (filters.nome && !family.moradores.some((person) => normalizeSearch(person.nomeCompleto).includes(normalizeSearch(filters.nome)))) return false;
    if (filters.chefeFamilia && !normalizeSearch(family.responsavel.nomeCompleto).includes(normalizeSearch(filters.chefeFamilia))) return false;
    if (filters.bairro && !normalizeSearch(family.endereco.bairro).includes(normalizeSearch(filters.bairro))) return false;
    if (filters.areaRisco && normalizeSearch(family.avaliacaoRisco.areaRisco) !== normalizeSearch(filters.areaRisco)) return false;
    if (filters.setorRisco && normalizeSearch(family.avaliacaoRisco.areaRisco) !== normalizeSearch(filters.setorRisco)) return false;
    if (filters.grauRisco && family.construcao.grauRisco !== filters.grauRisco) return false;
    if (filters.tipoConstrucao && family.construcao.tipoConstrucao !== filters.tipoConstrucao) return false;
    if (filters.prioridade && family.prioridadeEvacuacao !== filters.prioridade) return false;

    const vulnerabilities = family.moradores.map((person) => person.vulnerabilidade);
    if (filters.vulnerabilidade) {
      const needle = normalizeSearch(filters.vulnerabilidade);
      if (needle === 'pcd') {
        if (!vulnerabilities.some((item) => item.tipoDeficiencia && item.tipoDeficiencia !== 'nenhuma')) return false;
      } else {
        const matches = vulnerabilities.some((item) => {
          return normalizeSearch(item.tipoMobilidade).includes(needle) || normalizeSearch(item.tipoDeficiencia).includes(needle);
        });
        if (!matches) return false;
      }
    }
    if (filters.tipoMobilidade && !vulnerabilities.some((item) => item.tipoMobilidade === filters.tipoMobilidade)) return false;
    if (filters.tipoDeficiencia && !vulnerabilities.some((item) => item.tipoDeficiencia === filters.tipoDeficiencia)) return false;
    if (filters.gestante !== undefined && !vulnerabilities.some((item) => Boolean(item.gestante) === filters.gestante)) return false;
    if (filters.lactante !== undefined && !vulnerabilities.some((item) => Boolean(item.lactante) === filters.lactante)) return false;
    if (filters.crianca !== undefined && hasChildUnder12(family) !== filters.crianca) return false;
    if (filters.idoso !== undefined && hasElderOver60(family) !== filters.idoso) return false;
    if (filters.dataAlteracao && !wasChangedOn(family, filters.dataAlteracao)) return false;
    if (filters.dataInicio && wasCreatedBefore(family, filters.dataInicio)) return false;
    if (filters.dataFim && wasCreatedAfter(family, filters.dataFim)) return false;

    return true;
  });
}

function hasChildUnder12(family: FamilyAggregate): boolean {
  // O banco nao guarda faixa etaria; ela e calculada pela data de nascimento.
  return family.moradores.some((person) => calculateAge(person.dataNascimento) < 12);
}

function hasElderOver60(family: FamilyAggregate): boolean {
  // Regra solicitada para relatorios: idoso e quem tem mais de 60 anos.
  return family.moradores.some((person) => calculateAge(person.dataNascimento) > 60);
}

function wasChangedOn(family: FamilyAggregate, date: string): boolean {
  // Cadastro inicial conta como primeira alteracao quando ainda nao existe historico.
  const targetDate = toIsoDate(date);
  const changeDates = family.historicoAlteracao.length
    ? family.historicoAlteracao.map((entry) => entry.dataAlteracao)
    : [family.criadoEm];

  return changeDates.some((changeDate) => changeDate && toIsoDate(changeDate) === targetDate);
}

function wasCreatedBefore(family: FamilyAggregate, date: string): boolean {
  return toIsoDate(family.criadoEm) < toIsoDate(date);
}

function wasCreatedAfter(family: FamilyAggregate, date: string): boolean {
  return toIsoDate(family.criadoEm) > toIsoDate(date);
}

function toIsoDate(value: string): string {
  return new Date(value).toISOString().slice(0, 10);
}

async function insertSingle(client: any, table: string, values: Row, action: string): Promise<Row> {
  // Helper para inserts que precisam devolver a linha criada.
  const { data, error } = await client
    .from(table)
    .insert(values)
    .select()

  if (error) throw toRepositoryError(action, error);
  return data[0];
}

async function insertSingleWithOptionalColumns(client: any, table: string, values: Row, action: string, optionalColumns: string[]): Promise<Row> {
  // Alguns ambientes antigos ainda nao possuem todas as colunas opcionais.
  try {
    return await insertSingle(client, table, values, action);
  } catch (error) {
    if (!isMissingColumnMessage(error)) throw error;
    const fallback = { ...values };
    optionalColumns.forEach((column) => {
      delete fallback[column];
    });
    return insertSingle(client, table, fallback, action);
  }
}

async function updateRows(client: any, table: string, match: Row, values: Row, action: string): Promise<void> {
  // Atualiza apenas campos definidos para evitar sobrescrever dados com undefined.
  const cleaned = cleanRow(values);
  if (Object.keys(cleaned).length === 0) return;

  let query = client.from(table).update(cleaned);
  Object.entries(match).forEach(([column, value]) => {
    query = query.eq(column, value);
  });

  const { error } = await query;
  if (error) throw toRepositoryError(action, error);
}

async function updateRowsWithOptionalColumns(client: any, table: string, match: Row, values: Row, action: string, optionalColumns: string[]): Promise<void> {
  // Ajuste atual: permite editar cadastros mesmo quando o Supabase ainda nao recebeu colunas opcionais novas.
  try {
    await updateRows(client, table, match, values, action);
  } catch (error) {
    if (!isMissingColumnMessage(error)) throw error;
    const fallback = { ...values };
    optionalColumns.forEach((column) => {
      delete fallback[column];
    });
    await updateRows(client, table, match, fallback, action);
  }
}

async function selectMaybeSingle(client: any, table: string, match: Row, action: string): Promise<Row | null> {
  // Busca uma linha opcional; null significa "nao encontrado".
  let query = client.from(table).select('*');
  Object.entries(match).forEach(([column, value]) => {
    query = query.eq(column, value);
  });

  const { data, error } = await query.maybeSingle();
  if (error) throw toRepositoryError(action, error);
  return data;
}

async function selectMany(client: any, table: string, match: Row, action: string): Promise<Row[]> {
  // Busca varias linhas por igualdade simples em uma ou mais colunas.
  let query = client.from(table).select('*');
  Object.entries(match).forEach(([column, value]) => {
    query = query.eq(column, value);
  });

  const { data, error } = await query;
  if (error) throw toRepositoryError(action, error);
  return data ?? [];
}

async function selectIn(client: any, table: string, column: string, values: Array<string | number>, action: string): Promise<Row[]> {
  // Busca linhas cujo campo esteja em uma lista de ids.
  const { data, error } = await client
    .from(table)
    .select('*')
    .in(column, values);

  if (error) throw toRepositoryError(action, error);
  return data ?? [];
}

async function selectOptionalIn(client: any, table: string, column: string, values: Array<string | number>, action: string): Promise<Row[]> {
  try {
    return await selectIn(client, table, column, values, action);
  } catch (error) {
    if (isMissingRelationMessage(error)) return [];
    throw error;
  }
}

function toAddressRow(dto: AddressDto, idMoradia: string | number): Row {
  // Traduz nomes camelCase da API para snake_case do banco.
  return {
    id_moradia: idMoradia,
    rua: dto.rua,
    numero: dto.numero,
    bairro: dto.bairro,
    complemento: dto.complemento ?? null,
    cidade: dto.cidade || 'Santo Andre',
    cep: dto.cep ?? null,
    pais: dto.pais || 'Brasil',
    referencia: emptyToNull(dto.referencia),
    coordenadas: formatPoint(dto.coordenadas),
    estado: dto.estado || 'SP',
    localizacao_manual: Boolean(dto.localizacaoManual),
    justificativa_localizacao_manual: emptyToNull(dto.justificativaLocalizacaoManual),
    gps_accuracy: dto.coordenadas?.accuracy ?? null,
    gps_origem: dto.coordenadas?.origem ?? null,
    gps_capturado_em: dto.coordenadas?.capturadoEm ?? null
  };
}

function toConstructionRow(dto: CreateFamilyDto['construcao'], idMoradia: string | number): Row {
  return {
    id_moradia: idMoradia,
    numero_pavimentos: dto.numeroPavimentos,
    tipo_construcao: dto.tipoConstrucao,
    tipo_construcao_outro: emptyToNull(dto.tipoConstrucaoOutro),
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
    nome_social: emptyToNull(dto.nomeSocial),
    apelido: emptyToNull(dto.apelido),
    cpf: emptyToNull(dto.cpf),
    data_nascimento: dto.dataNascimento,
    sexo: dto.sexo,
    renda: dto.renda ?? null,
    escolaridade: dto.escolaridade ?? null,
    status_vida: dto.statusVida || 'ativo',
    parentesco: 'parentesco' in dto ? dto.parentesco : null,
    parentesco_outro: 'parentescoOutro' in dto ? emptyToNull(dto.parentescoOutro) : null,
    situacao_operacional: 'situacaoOperacional' in dto ? (dto.situacaoOperacional || 'presente') : 'presente'
  };
}

function toResponsibleRow(dto: ResponsibleDto, idMoradia: string | number, idPessoa: string | number): Row {
  return {
    id_moradia: idMoradia,
    id_pessoa: idPessoa,
    ...toResponsiblePatchRow(dto)
  };
}

async function insertResponsibleRow(client: any, dto: ResponsibleDto, idMoradia: string | number, idPessoa: string | number): Promise<Row> {
  const row = toResponsibleRow(dto, idMoradia, idPessoa);
  return insertSingleWithOptionalColumns(client, TABLES.chefe, row, 'criar chefe de familia', ['rg', 'apelido']);
}

function toResponsiblePatchRow(dto: Partial<ResponsibleDto>): Row {
  return {
    rg: emptyToNull(dto.rg),
    telefone: emptyToNull(dto.telefone),
    email: emptyToNull(dto.email),
    nis: emptyToNull(dto.nis),
    cor_raca: emptyToNull(dto.corRaca),
    estado_civil: emptyToNull(dto.estadoCivil),
    nome_pai: emptyToNull(dto.nomePai),
    nome_mae: emptyToNull(dto.nomeMae),
    profissao: emptyToNull(dto.profissao),
    tempo_residencia: emptyToNull(dto.tempoResidencia),
    telefone_emergencia: emptyToNull(dto.telefoneEmergencia)
  };
}

function toVulnerabilityRow(idPessoa: string | number, dto: VulnerabilityDto): Row {
  return {
    id_pessoa: idPessoa,
    tipo_deficiencia: toLegacyDisabilityValue(dto.tipoDeficiencia),
    observacao: dto.observacao ?? null,
    tipo_mobilidade: dto.tipoMobilidade,
    necessita_medicacao: Boolean(dto.necessitaMedicacao),
    medicacao: dto.medicacao ?? null,
    gestante: Boolean(dto.gestante),
    // Ajuste atual: quando gestante/lactante for falso, o banco exige periodo nulo.
    periodo_gestacao: dto.gestante ? emptyToNull(dto.periodoGestacional) : null,
    lactante: Boolean(dto.lactante),
    periodo_amamentacao: dto.lactante ? emptyToNull(dto.periodoAmamentacao) : null
  };
}

function splitDisabilityValues(value?: string | null): string[] {
  const values = String(value ?? '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter((item) => TIPOS_DEFICIENCIA.includes(item));
  return Array.from(new Set(values));
}

function toLegacyDisabilityValue(value?: string | null): string {
  const values = splitDisabilityValues(value);
  if (values.length > 1) return 'multipla';
  if (values.length === 1) return values[0];
  return String(value ?? '').trim().toLowerCase() === 'multipla' ? 'multipla' : 'nenhuma';
}

async function replacePessoaDeficiencias(client: any, pessoaId: string | number, value?: string | null): Promise<void> {
  const values = splitDisabilityValues(value);
  const { error: deleteError } = await client
    .from(TABLES.pessoaDeficiencia)
    .delete()
    .eq('id_pessoa', pessoaId);

  if (deleteError) throw toRepositoryError('substituir deficiencias da pessoa', deleteError);
  if (!values.length) return;

  const rows = values.map((tipoDeficiencia) => ({
    id_pessoa: pessoaId,
    tipo_deficiencia: tipoDeficiencia
  }));
  const { error } = await client.from(TABLES.pessoaDeficiencia).insert(rows);
  if (error) throw toRepositoryError('salvar deficiencias da pessoa', error);
}

function groupDisabilitiesByPerson(rows: Row[]): Map<string, string> {
  const grouped = new Map<string, string[]>();
  for (const row of rows) {
    const pessoaId = String(row.id_pessoa);
    const tipoDeficiencia = String(row.tipo_deficiencia ?? '').trim().toLowerCase();
    if (!TIPOS_DEFICIENCIA.includes(tipoDeficiencia)) continue;
    grouped.set(pessoaId, [...(grouped.get(pessoaId) ?? []), tipoDeficiencia]);
  }

  return new Map(
    Array.from(grouped.entries()).map(([pessoaId, values]) => [
      pessoaId,
      Array.from(new Set(values)).join(',')
    ])
  );
}

async function insertEnderecoRow(client: any, values: Row, action: string): Promise<Row> {
  // Ajuste atual: evita falha em bancos que ainda nao aplicaram colunas opcionais novas.
  return insertSingleWithOptionalColumns(client, TABLES.endereco, values, action, [
    'pais',
    'localizacao_manual',
    'justificativa_localizacao_manual',
    'gps_accuracy',
    'gps_origem',
    'gps_capturado_em'
  ]);
}

async function insertPersonRow(client: any, values: Row, action: string): Promise<Row> {
  return insertSingleWithOptionalColumns(client, TABLES.pessoa, values, action, [
    'nome_social',
    'apelido',
    'cpf',
    'parentesco_outro'
  ]);
}

async function insertMoradiaRow(client: any, values: Row, action: string): Promise<Row> {
  // Ajuste atual: evita falha em bancos que ainda nao aplicaram a coluna possui_veiculo.
  try {
    return await insertSingle(client, TABLES.moradia, values, action);
  } catch (error) {
    if (!isMissingColumnMessage(error)) throw error;
    const fallback = { ...values };
    delete fallback.possui_veiculo;
    delete fallback.offline_id;
    delete fallback.sincronizado_em;
    delete fallback.operador_cadastro_nome;
    delete fallback.operador_cadastro_cpf;
    delete fallback.operador_atualizacao_nome;
    delete fallback.operador_atualizacao_cpf;
    
    return insertSingle(client, TABLES.moradia, fallback, action);
  }
}

function toHistoryRow(entry: HistoryEntry): Row {
  return {
    id_moradia: entry.idMoradia,
    id_profissional: entry.idProfissional ?? null,
    operador_nome: entry.operadorNome ?? null,
    operador_cpf: entry.operadorCpf ?? null,
    id_pessoa: entry.idPessoa ?? null,
    entidade_alterada: entry.entidadeAlterada,
    campo_alterado: entry.campoAlterado,
    valor_anterior: stringifyHistoryValue(entry.valorAnterior),
    valor_novo: stringifyHistoryValue(entry.valorNovo),
    motivo_alteracao: entry.motivoAlteracao,
    data_alteracao: entry.dataAlteracao ?? new Date().toISOString(),
    status_vinculo: entry.statusVinculo ?? 'historico',
    data_inicio: entry.dataInicio ?? null,
    data_fim: entry.dataFim ?? null
  };
}

function mapResponsible(person: Row, chefe: Row | null, vulnerability?: VulnerabilityDto): ResponsibleDto & { id: string; vulnerabilidade: VulnerabilityDto } {
  // Junta dados de PESSOA, CHEFE_FAMILIA e VULNERABILIDADE em um responsavel.
  return {
    ...mapPersonBase(person),
    nomeSocial: person.nome_social ?? chefe?.nome_social ?? null,
    apelido: person.apelido ?? chefe?.apelido ?? null,
    cpf: person.cpf ?? chefe?.cpf ?? null,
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

function mapMember(person: Row, vulnerability?: VulnerabilityDto): MemberDto & { id: string; vulnerabilidade: VulnerabilityDto } {
  // Junta dados de PESSOA e VULNERABILIDADE em um morador comum.
  return {
    ...mapPersonBase(person),
    parentesco: person.parentesco || 'nao_parente',
    parentescoOutro: person.parentesco_outro ?? null,
    situacaoOperacional: person.situacao_operacional || 'presente',
    vulnerabilidade: vulnerability || normalizeVulnerability()
  };
}

function mapPersonBase(person: Row) {
  return {
    id: String(person.id),
    nomeCompleto: person.nome_completo,
    nomeSocial: person.nome_social ?? null,
    apelido: person.apelido ?? null,
    cpf: person.cpf ?? null,
    dataNascimento: person.data_nascimento,
    sexo: person.sexo,
    renda: person.renda ?? null,
    escolaridade: person.escolaridade ?? null,
    statusVida: person.status_vida || 'ativo'
  };
}

function normalizeAddressRow(row: Row | null): AddressDto {
  // Garante resposta completa mesmo quando algum dado antigo ainda estiver ausente.
  return {
    rua: row?.rua || '',
    numero: row?.numero || '',
    bairro: row?.bairro || '',
    complemento: row?.complemento ?? null,
    cidade: row?.cidade || 'Santo Andre',
    cep: row?.cep ?? null,
    pais: row?.pais ?? 'Brasil',
    referencia: row?.referencia ?? null,
    estado: row?.estado || 'SP',
    coordenadas: enrichCoordinates(parsePoint(row?.coordenadas), row),
    localizacaoManual: Boolean(row?.localizacao_manual),
    justificativaLocalizacaoManual: row?.justificativa_localizacao_manual ?? null
  };
}

function normalizeConstructionRow(row: Row | null): CreateFamilyDto['construcao'] {
  return {
    numeroPavimentos: row?.numero_pavimentos || '1',
    tipoConstrucao: row?.tipo_construcao || 'alvenaria',
    tipoConstrucaoOutro: row?.tipo_construcao_outro ?? null,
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
    periodoGestacional: row?.periodo_gestacao ?? row?.periodo_gestacional,
    lactante: row?.lactante,
    periodoAmamentacao: row?.periodo_amamentacao
  });
}

function normalizePhotoRow(row: Row): PhotoDto & { id: string } {
  return {
    id: String(row.id),
    tipo: row.tipo,
    url: row.url,
    nomeArquivo: row.nome_arquivo ?? null,
    anexadaEm: row.anexada_em ?? null
  };
}

function normalizeAnimalRow(row: Row): AnimalDto & { id: string } {
  return {
    id: String(row.id),
    especie: row.especie,
    porte: row.porte,
    quantidade: row.quantidade,
    observacoes: stripAnimalPhotosFromNotes(row.observacoes),
    fotos: normalizeAnimalPhotos(row.fotos, row.observacoes)
  };
}

function normalizeAnimalPhotos(value: unknown, notes?: unknown): AnimalDto['fotos'] {
  if (Array.isArray(value)) return value.filter((foto) => foto?.url);
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed.filter((foto) => foto?.url) : [];
    } catch {
      return extractAnimalPhotosFromNotes(notes);
    }
  }
  return extractAnimalPhotosFromNotes(notes);
}

function normalizeHistoryRow(row: Row): HistoryEntry {
  return {
    id: String(row.id),
    idMoradia: String(row.id_moradia),
    idProfissional: row.id_profissional ? String(row.id_profissional) : null,
    operadorNome: row.operador_nome ?? null,
    operadorCpf: row.operador_cpf ?? null,
    idPessoa: row.id_pessoa ? String(row.id_pessoa) : null,
    entidadeAlterada: row.entidade_alterada || 'vinculo_moradia_pessoa',
    campoAlterado: row.campo_alterado || 'status_vinculo',
    valorAnterior: row.valor_anterior,
    valorNovo: row.valor_novo,
    motivoAlteracao: row.motivo_alteracao || '',
    dataAlteracao: row.data_alteracao,
    statusVinculo: row.status_vinculo,
    dataInicio: row.data_inicio,
    dataFim: row.data_fim
  };
}

function formatPoint(coordinates?: AddressDto['coordenadas']): string | null {
  // Supabase/Postgres recebe ponto como "(longitude,latitude)".
  if (!coordinates) return null;
  return `(${coordinates.longitude},${coordinates.latitude})`;
}

function parsePoint(value: unknown): AddressDto['coordenadas'] {
  // Aceita tanto objeto ja parseado quanto string retornada pelo banco.
  if (!value) return null;
  if (typeof value === 'object' && 'latitude' in value && 'longitude' in value) {
    return value as AddressDto['coordenadas'];
  }

  const match = String(value).match(/\(?\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)?/);
  if (!match) return null;
  return { longitude: Number(match[1]), latitude: Number(match[2]) };
}

function enrichCoordinates(coordinates: AddressDto['coordenadas'], row: Row | null): AddressDto['coordenadas'] {
  if (!coordinates) return null;
  return {
    ...coordinates,
    accuracy: row?.gps_accuracy ?? null,
    origem: row?.gps_origem ?? null,
    capturadoEm: row?.gps_capturado_em ?? null
  };
}

function cleanRow(row: Row): Row {
  // Remove undefined para updates parciais nao apagarem dados sem querer.
  return Object.fromEntries(Object.entries(row).filter(([, value]) => value !== undefined));
}

function withoutColumn(row: Row, column: string): Row {
  const { [column]: _removed, ...rest } = row;
  return rest;
}

function emptyToNull(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  const normalized = String(value).trim();
  return normalized ? normalized : null;
}

const ANIMAL_PHOTOS_MARKER = '\n__animal_fotos__:';

function appendAnimalPhotosToNotes(notes: unknown, photos: AnimalDto['fotos']): string | null {
  const validPhotos = (photos ?? []).filter((foto) => foto?.url);
  const cleanNotes = stripAnimalPhotosFromNotes(notes);
  if (!validPhotos.length) return cleanNotes;
  return `${cleanNotes ?? ''}${ANIMAL_PHOTOS_MARKER}${JSON.stringify(validPhotos)}`;
}

function stripAnimalPhotosFromNotes(notes: unknown): string | null {
  if (notes === null || notes === undefined) return null;
  const text = String(notes);
  const markerIndex = text.indexOf(ANIMAL_PHOTOS_MARKER);
  const clean = markerIndex >= 0 ? text.slice(0, markerIndex).trim() : text.trim();
  return clean || null;
}

function extractAnimalPhotosFromNotes(notes: unknown): AnimalDto['fotos'] {
  if (notes === null || notes === undefined) return [];
  const text = String(notes);
  const markerIndex = text.indexOf(ANIMAL_PHOTOS_MARKER);
  if (markerIndex < 0) return [];

  try {
    const parsed = JSON.parse(text.slice(markerIndex + ANIMAL_PHOTOS_MARKER.length));
    return Array.isArray(parsed) ? parsed.filter((foto) => foto?.url) : [];
  } catch {
    return [];
  }
}

function normalizeSearch(value: unknown): string {
  // Normaliza texto para comparacoes simples sem diferenca de caixa/espacos.
  return String(value ?? '').trim().toLowerCase();
}

function stringifyHistoryValue(value: unknown): string | null {
  // Historico guarda valores como texto para funcionar com campos de formatos diferentes.
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') return value;
  return JSON.stringify(value);
}

function toRepositoryError(action: string, error: SupabaseError): Error {
  // Padroniza mensagens do Supabase com a acao de negocio que estava em andamento.
  const details = [error.message, error.details, error.hint, error.code].filter(Boolean).join(' | ');
  return new Error(`Erro ao ${action} no Supabase: ${details}`);
}

function isMissingColumnError(error: SupabaseError): boolean {
  return error.code === '42703' || error.code === 'PGRST204' || error.message?.includes('offline_id') || error.message?.includes('sincronizado_em') || error.message?.includes('possui_veiculo') || error.message?.includes('ultima_mutacao_cliente') || error.message?.includes('versao') || error.message?.includes('fotos') || error.message?.includes('pais') || error.message?.includes('rg') || error.message?.includes('nome_social') || error.message?.includes('apelido') || error.message?.includes('cpf') || error.message?.includes('parentesco_outro') || error.message?.includes('tipo_construcao_outro') || error.message?.includes('operador_nome') || error.message?.includes('operador_cpf') || error.message?.includes('operador_cadastro_nome') || error.message?.includes('operador_cadastro_cpf') || error.message?.includes('operador_atualizacao_nome') || error.message?.includes('operador_atualizacao_cpf') || error.message?.includes('localizacao_manual') || error.message?.includes('justificativa_localizacao_manual') || error.message?.includes('gps_accuracy') || error.message?.includes('gps_origem') || error.message?.includes('gps_capturado_em');
}

function isMissingColumnMessage(error: unknown): boolean {
  return error instanceof Error && (error.message.includes('PGRST204') || error.message.includes('offline_id') || error.message.includes('sincronizado_em') || error.message.includes('possui_veiculo') || error.message.includes('ultima_mutacao_cliente') || error.message.includes('versao') || error.message.includes('fotos') || error.message.includes('pais') || error.message.includes('rg') || error.message.includes('nome_social') || error.message.includes('apelido') || error.message.includes('cpf') || error.message.includes('parentesco_outro') || error.message.includes('tipo_construcao_outro') || error.message.includes('operador_nome') || error.message.includes('operador_cpf') || error.message.includes('operador_cadastro_nome') || error.message.includes('operador_cadastro_cpf') || error.message.includes('operador_atualizacao_nome') || error.message.includes('operador_atualizacao_cpf') || error.message.includes('localizacao_manual') || error.message.includes('justificativa_localizacao_manual') || error.message.includes('gps_accuracy') || error.message.includes('gps_origem') || error.message.includes('gps_capturado_em'));
}

function isMissingRelationMessage(error: unknown): boolean {
  return error instanceof Error
    && (error.message.includes('PGRST205')
      || error.message.includes('42P01')
      || error.message.includes(TABLES.pessoaDeficiencia)
      || error.message.includes('Could not find the table'));
}
