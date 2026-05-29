type EndpointDoc = {
  id: string;
  titulo: string;
  metodo: string;
  caminho: string;
  rf: string;
  descricao: string;
  headers: string[];
  parametros: string[];
  body: string;
  resposta: string;
  statusCodes: string[];
};

const headersPadrao = [
  'Content-Type: application/json para rotas com body JSON.',
  'x-user-profile: agente_campo | analista | gestor. Quando ausente, a API assume agente_campo.',
  'x-profissional-id: numero do profissional, usado em operacoes com historico/auditoria.'
];

const erroPadrao = `{
  "erro": "Mensagem do erro",
  "detalhes": ["Lista opcional de detalhes de validacao"]
}`;

const cadastroFamilia = `{
  "idProfissional": 1,
  "offlineId": "cadastro-campo-001",
  "moradia": {
    "destinoEvacuacao": "Abrigo Municipal",
    "meioRecebimentoAlerta": "WhatsApp"
  },
  "endereco": {
    "rua": "Rua A",
    "numero": "100",
    "bairro": "Vila Teste",
    "cidade": "Santo Andre",
    "estado": "SP",
    "coordenadas": { "latitude": -23.7, "longitude": -46.5 },
    "localizacaoManual": false
  },
  "construcao": {
    "numeroPavimentos": "1",
    "tipoConstrucao": "alvenaria",
    "usoImovel": "residencial",
    "condicaoOcupacao": "proprio",
    "tempoResidencia": "2 anos",
    "grauRisco": "R4"
  },
  "avaliacaoRisco": {
    "areaRisco": "Setor 1",
    "observacoes": "Talude proximo"
  },
  "responsavel": {
    "nomeCompleto": "Maria Silva",
    "dataNascimento": "1980-05-10",
    "sexo": "feminino",
    "cpf": null,
    "telefone": "11999999999",
    "vulnerabilidade": { "tipoMobilidade": "normal" }
  },
  "membros": [
    {
      "nomeCompleto": "Joao Silva",
      "dataNascimento": "2015-08-20",
      "sexo": "masculino",
      "parentesco": "filho",
      "vulnerabilidade": { "tipoMobilidade": "reduzida" }
    }
  ],
  "fotos": [],
  "animais": []
}`;

const endpoints: EndpointDoc[] = [
  {
    id: 'docs',
    titulo: 'Documentacao navegavel da WebAPI',
    metodo: 'GET',
    caminho: '/docs',
    rf: 'Nao se aplica: endpoint tecnico de documentacao.',
    descricao: 'Entrega esta pagina HTML estatica com todos os endpoints implementados.',
    headers: ['Accept: text/html'],
    parametros: ['Nenhum.'],
    body: 'Nao possui body.',
    resposta: '<!doctype html>...',
    statusCodes: ['200: HTML renderizado.', '404: rota inexistente, se o caminho for digitado incorretamente.']
  },
  {
    id: 'root',
    titulo: 'Tela tecnica de teste Supabase',
    metodo: 'GET',
    caminho: '/',
    rf: 'Nao se aplica diretamente; tela de apoio tecnico ao prototipo.',
    descricao: 'Entrega uma pagina HTML para testar insercao e consulta pelo backend.',
    headers: ['Accept: text/html'],
    parametros: ['Nenhum.'],
    body: 'Nao possui body.',
    resposta: '<!doctype html>...',
    statusCodes: ['200: HTML renderizado.']
  },
  {
    id: 'teste-supabase',
    titulo: 'Tela tecnica de teste Supabase por alias',
    metodo: 'GET',
    caminho: '/teste-supabase',
    rf: 'Nao se aplica diretamente; tela de apoio tecnico ao prototipo.',
    descricao: 'Mesmo conteudo da rota raiz, mantido como caminho explicito para testes.',
    headers: ['Accept: text/html'],
    parametros: ['Nenhum.'],
    body: 'Nao possui body.',
    resposta: '<!doctype html>...',
    statusCodes: ['200: HTML renderizado.']
  },
  {
    id: 'health',
    titulo: 'Verificar saude da API',
    metodo: 'GET',
    caminho: '/health',
    rf: 'Nao se aplica: endpoint de infraestrutura/suportabilidade.',
    descricao: 'Informa se a API esta respondendo e se a configuracao do Supabase foi encontrada.',
    headers: ['Accept: application/json'],
    parametros: ['Nenhum.'],
    body: 'Nao possui body.',
    resposta: `{
  "status": "ok",
  "service": "GeoRisco WebAPI",
  "database": {
    "provider": "supabase",
    "configured": true,
    "poolerConfigured": true,
    "poolerMode": "transaction"
  }
}`,
    statusCodes: ['200: API disponivel.']
  },
  {
    id: 'familias-criar',
    titulo: 'Cadastrar familia em area de risco',
    metodo: 'POST',
    caminho: '/familias',
    rf: 'RF001, RF003, RF004, RF007, RF013, RF018; regras RN01, RN04, RN06, RN07, RN12, RN14, RN16.',
    descricao: 'Cria o agregado de moradia, endereco, construcao, avaliacao de risco, responsavel, membros, fotos e animais.',
    headers: headersPadrao,
    parametros: ['Nenhum parametro de rota ou query.'],
    body: cadastroFamilia,
    resposta: `{
  "mensagem": "Familia cadastrada com sucesso",
  "familia": {
    "idMoradia": "1",
    "responsavel": { "nomeCompleto": "Maria Silva" },
    "endereco": { "bairro": "Vila Teste" },
    "prioridadeEvacuacao": "alta",
    "pontuacaoPrioridade": 80
  }
}`,
    statusCodes: ['201: familia cadastrada.', '400: body invalido ou regra de negocio violada.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-sincronizar',
    titulo: 'Sincronizar cadastros offline',
    metodo: 'POST',
    caminho: '/familias/sincronizar',
    rf: 'RF002; regras RN02 e RN03.',
    descricao: 'Recebe um lote de cadastros coletados offline. Cada item tem resultado proprio, permitindo falha parcial.',
    headers: headersPadrao,
    parametros: ['Nenhum parametro de rota ou query.'],
    body: `{
  "cadastros": [
    ${indent(cadastroFamilia, 4)}
  ]
}`,
    resposta: `{
  "mensagem": "Sincronizacao finalizada",
  "resultado": {
    "totalRecebidos": 1,
    "totalSucesso": 1,
    "totalFalhas": 0,
    "resultados": [
      { "indice": 0, "sucesso": true, "reutilizado": false, "idMoradia": "1" }
    ]
  }
}`,
    statusCodes: ['200: sincronizacao concluida, inclusive com falhas parciais.', '400: cadastros ausente, vazio ou invalido.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-prioridade',
    titulo: 'Calcular prioridade de evacuacao',
    metodo: 'POST',
    caminho: '/familias/prioridade',
    rf: 'RF005; regras RN06 e RN07.',
    descricao: 'Calcula prioridade sem salvar cadastro, usando grau de risco e vulnerabilidades dos moradores.',
    headers: headersPadrao,
    parametros: ['Nenhum parametro de rota ou query.'],
    body: `{
  "grauRisco": "R4",
  "moradores": [
    { "tipoMobilidade": "acamado" }
  ]
}`,
    resposta: `{
  "prioridadeEvacuacao": "maxima",
  "pontuacaoPrioridade": 100
}`,
    statusCodes: ['200: prioridade calculada.', '500: erro interno.']
  },
  {
    id: 'familias-mapa',
    titulo: 'Listar pontos georreferenciados para mapa',
    metodo: 'GET',
    caminho: '/familias/mapa',
    rf: 'RF006; regra RN15.',
    descricao: 'Retorna familias com coordenadas agrupadas por moradia e alerta registros sem GPS.',
    headers: ['Accept: application/json', ...headersPadrao.slice(1)],
    parametros: ['Query opcionais: bairro, area_risco/areaRisco, setor_risco/setorRisco, grau_risco/grauRisco, prioridade, vulnerabilidade, tipo_mobilidade/tipoMobilidade, gestante, lactante, incluir_inativos.'],
    body: 'Nao possui body.',
    resposta: `{
  "totalPontos": 1,
  "pontos": [
    {
      "idMoradia": "1",
      "responsavel": "Maria Silva",
      "coordenadas": { "latitude": -23.7, "longitude": -46.5 },
      "totalMoradores": 2,
      "perfisPrioritarios": []
    }
  ],
  "alertas": { "semCoordenadas": [] }
}`,
    statusCodes: ['200: pontos retornados.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-listar',
    titulo: 'Listar cadastros de familias',
    metodo: 'GET',
    caminho: '/familias',
    rf: 'RF010.',
    descricao: 'Lista familias com paginacao e filtros simples.',
    headers: ['Accept: application/json', ...headersPadrao.slice(1)],
    parametros: ['Query opcionais: pagina, limite, incluir_inativos, nome, bairro, area_risco/areaRisco, setor_risco/setorRisco, grau_risco/grauRisco, vulnerabilidade, tipo_mobilidade/tipoMobilidade, tipo_deficiencia/tipoDeficiencia, gestante, lactante, prioridade.'],
    body: 'Nao possui body.',
    resposta: `{
  "pagina": 1,
  "limite": 20,
  "total": 1,
  "registros": [
    { "idMoradia": "1", "prioridadeEvacuacao": "alta" }
  ]
}`,
    statusCodes: ['200: listagem retornada.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-busca',
    titulo: 'Buscar familias por filtros operacionais',
    metodo: 'GET',
    caminho: '/familias/busca',
    rf: 'RF011; regra RN10.',
    descricao: 'Busca familias e ordena resultados por prioridade para apoiar a operacao.',
    headers: ['Accept: application/json', ...headersPadrao.slice(1)],
    parametros: ['Mesmos filtros de GET /familias.'],
    body: 'Nao possui body.',
    resposta: `{
  "total": 1,
  "registros": [
    { "idMoradia": "1", "prioridadeEvacuacao": "maxima" }
  ]
}`,
    statusCodes: ['200: busca retornada.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-desatualizadas',
    titulo: 'Listar cadastros desatualizados',
    metodo: 'GET',
    caminho: '/familias/desatualizadas',
    rf: 'RF020; regra RN17.',
    descricao: 'Retorna cadastros sem atualizacao/confirmacao ha mais de 12 meses a partir da data de referencia.',
    headers: ['Accept: application/json', ...headersPadrao.slice(1)],
    parametros: ['Query opcional: data_referencia=YYYY-MM-DD. Se ausente, usa a data atual do servidor.'],
    body: 'Nao possui body.',
    resposta: `{
  "total": 1,
  "referencia": "2025-05-29T00:00:00.000Z",
  "registros": []
}`,
    statusCodes: ['200: registros retornados.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-historico',
    titulo: 'Consultar historico de alteracoes',
    metodo: 'GET',
    caminho: '/familias/:id/historico',
    rf: 'RF017; regras RN09 e RN10.',
    descricao: 'Retorna historico de alteracoes do cadastro informado.',
    headers: ['Accept: application/json', ...headersPadrao.slice(1)],
    parametros: ['Path: id = idMoradia.'],
    body: 'Nao possui body.',
    resposta: `{
  "total": 1,
  "historicoAlteracao": [
    { "campoAlterado": "status", "valorAnterior": "ativo", "valorNovo": "inativo" }
  ]
}`,
    statusCodes: ['200: historico retornado.', '403: perfil sem permissao.', '404: familia nao encontrada.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-detalhe',
    titulo: 'Consultar familia por ID',
    metodo: 'GET',
    caminho: '/familias/:id',
    rf: 'RF010.',
    descricao: 'Retorna o agregado completo de uma familia/moradia.',
    headers: ['Accept: application/json', ...headersPadrao.slice(1)],
    parametros: ['Path: id = idMoradia.'],
    body: 'Nao possui body.',
    resposta: `{
  "familia": {
    "idMoradia": "1",
    "responsavel": { "nomeCompleto": "Maria Silva" },
    "endereco": { "bairro": "Vila Teste" },
    "prioridadeEvacuacao": "alta",
    "pontuacaoPrioridade": 80
  }
}`,
    statusCodes: ['200: familia encontrada.', '404: familia nao encontrada.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-saude',
    titulo: 'Registrar saude e vulnerabilidades',
    metodo: 'POST',
    caminho: '/familias/:id/saude',
    rf: 'RF004, RF009; regras RN06 e RN11.',
    descricao: 'Registra vulnerabilidade de um morador e recalcula/retorna dados de prioridade da familia.',
    headers: headersPadrao,
    parametros: ['Path: id = idMoradia.'],
    body: `{
  "pessoaId": "10",
  "tipoMobilidade": "reduzida",
  "tipoDeficiencia": "motora",
  "gestante": false,
  "lactante": false,
  "necessitaMedicacao": true,
  "medicacao": "Uso continuo"
}`,
    resposta: `{
  "mensagem": "Vulnerabilidade registrada com sucesso",
  "vulnerabilidade": {},
  "prioridadeEvacuacao": "maxima",
  "familia": {}
}`,
    statusCodes: ['201: vulnerabilidade registrada.', '400: payload invalido.', '404: pessoa/familia nao encontrada.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-fotos',
    titulo: 'Adicionar foto ao cadastro',
    metodo: 'POST',
    caminho: '/familias/:id/fotos',
    rf: 'RF013.',
    descricao: 'Adiciona foto da fachada, entorno, interior, sinal de risco ou outro tipo permitido.',
    headers: headersPadrao,
    parametros: ['Path: id = idMoradia.'],
    body: `{
  "tipo": "fachada",
  "url": "https://exemplo.local/foto.jpg"
}`,
    resposta: `{
  "mensagem": "Foto cadastrada com sucesso",
  "foto": { "id": "1", "tipo": "fachada", "url": "https://exemplo.local/foto.jpg" }
}`,
    statusCodes: ['201: foto cadastrada.', '400: tipo invalido ou URL ausente.', '404: endereco/familia nao encontrado.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-remover-foto',
    titulo: 'Remover foto do cadastro',
    metodo: 'DELETE',
    caminho: '/familias/:id/fotos/:fotoId',
    rf: 'RF013; regra RN10.',
    descricao: 'Remove uma foto vinculada a familia, respeitando permissao de edicao.',
    headers: ['Accept: application/json', ...headersPadrao.slice(1)],
    parametros: ['Path: id = idMoradia.', 'Path: fotoId = identificador da foto.'],
    body: 'Nao possui body.',
    resposta: `{
  "mensagem": "Foto removida do cadastro",
  "idFoto": "99",
  "removida": true
}`,
    statusCodes: ['200: foto removida.', '403: perfil sem permissao ou cadastro inativo.', '404: familia/foto nao encontrada.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-animais',
    titulo: 'Registrar animais domesticos',
    metodo: 'POST',
    caminho: '/familias/:id/animais',
    rf: 'RF018; regra RN16.',
    descricao: 'Registra animais da familia para planejamento de logistica de resgate.',
    headers: headersPadrao,
    parametros: ['Path: id = idMoradia.'],
    body: `{
  "animais": [
    { "especie": "cao", "porte": "medio", "quantidade": 1, "observacoes": "Calmo" }
  ]
}`,
    resposta: `{
  "mensagem": "Animais cadastrados com sucesso",
  "animais": []
}`,
    statusCodes: ['201: animais cadastrados.', '400: body invalido ou especie ausente.', '403: cadastro inativo.', '404: familia nao encontrada.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-responsavel',
    titulo: 'Atualizar responsavel familiar',
    metodo: 'PUT',
    caminho: '/familias/:id/responsavel',
    rf: 'RF014, RF017; regras RN05 e RN10.',
    descricao: 'Atualiza dados do chefe de familia/responsavel e registra historico da alteracao.',
    headers: headersPadrao,
    parametros: ['Path: id = idMoradia.'],
    body: `{
  "idProfissional": 1,
  "nomeCompleto": "Maria Silva Atualizada",
  "nomeSocial": "Maria",
  "telefone": "11988888888",
  "vulnerabilidade": { "tipoMobilidade": "normal" }
}`,
    resposta: `{
  "mensagem": "Responsavel atualizado com sucesso",
  "familia": {},
  "historicoAlteracao": []
}`,
    statusCodes: ['200: responsavel atualizado.', '400: idProfissional ausente quando historico e gerado.', '403: perfil sem permissao ou cadastro inativo.', '404: familia/responsavel nao encontrado.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-residencia',
    titulo: 'Atualizar residencia',
    metodo: 'PUT',
    caminho: '/familias/:id/residencia',
    rf: 'RF015, RF016, RF017; regra RN10.',
    descricao: 'Atualiza endereco, construcao e avaliacao de risco de uma moradia.',
    headers: headersPadrao,
    parametros: ['Path: id = idMoradia.'],
    body: `{
  "idProfissional": 1,
  "motivoAlteracao": "Atualizacao em campo",
  "endereco": { "bairro": "Novo Bairro" },
  "construcao": { "tempoResidencia": "3 anos" },
  "avaliacaoRisco": { "observacoes": "Nova vistoria" }
}`,
    resposta: `{
  "mensagem": "Residencia atualizada com sucesso",
  "familia": {},
  "historicoAlteracao": []
}`,
    statusCodes: ['200: residencia atualizada.', '400: idProfissional ausente quando historico e gerado.', '403: perfil sem permissao ou cadastro inativo.', '404: familia nao encontrada.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-transferir',
    titulo: 'Transferir moradores',
    metodo: 'POST',
    caminho: '/familias/:id/transferir-moradores',
    rf: 'RF017; regras RN04, RN09 e RN10.',
    descricao: 'Transfere moradores de uma moradia para outra, mantendo historico de alteracao.',
    headers: headersPadrao,
    parametros: ['Path: id = idMoradia de origem.'],
    body: `{
  "idMoradiaDestino": "2",
  "idProfissional": 1,
  "motivoAlteracao": "Mudanca de endereco"
}`,
    resposta: `{
  "mensagem": "Moradores transferidos com sucesso",
  "transferencia": {},
  "historicoAlteracao": []
}`,
    statusCodes: ['200: moradores transferidos.', '400: destino ou idProfissional ausente.', '403: perfil sem permissao ou cadastro inativo.', '404: familia/destino nao encontrado.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-inativar',
    titulo: 'Inativar cadastro',
    metodo: 'PUT',
    caminho: '/familias/:id/inativar',
    rf: 'RF021; regras RN08, RN09 e RN10.',
    descricao: 'Inativa a moradia sem excluir permanentemente os dados.',
    headers: headersPadrao,
    parametros: ['Path: id = idMoradia.'],
    body: `{
  "idProfissional": 1,
  "motivoAlteracao": "Familia removida da area de risco"
}`,
    resposta: `{
  "mensagem": "Cadastro inativado com sucesso",
  "familia": {},
  "historicoAlteracao": []
}`,
    statusCodes: ['200: cadastro inativado.', '400: idProfissional ausente.', '403: perfil sem permissao.', '404: familia nao encontrada.', '409: familia ja esta inativa.', '500: erro interno/persistencia.']
  },
  {
    id: 'familias-atualizar',
    titulo: 'Atualizar cadastro completo',
    metodo: 'PUT',
    caminho: '/familias/:id',
    rf: 'RF017; regras RN09 e RN10.',
    descricao: 'Atualiza partes do agregado de familia e registra historico por diferenca antes/depois.',
    headers: headersPadrao,
    parametros: ['Path: id = idMoradia.'],
    body: `{
  "idProfissional": 1,
  "motivoAlteracao": "Correcao cadastral",
  "responsavel": { "telefone": "11977777777" },
  "membros": [],
  "endereco": { "referencia": "Proximo a escola" }
}`,
    resposta: `{
  "mensagem": "Cadastro atualizado com sucesso",
  "familia": {},
  "historicoAlteracao": []
}`,
    statusCodes: ['200: cadastro atualizado.', '400: idProfissional ausente quando historico e gerado.', '403: perfil sem permissao ou cadastro inativo.', '404: familia nao encontrada.', '500: erro interno/persistencia.']
  },
  {
    id: 'imoveis-sinais-risco',
    titulo: 'Registrar sinais de risco do imovel',
    metodo: 'POST',
    caminho: '/imoveis/:id/sinais-risco',
    rf: 'RF016.',
    descricao: 'Registra sinais observados no local e, opcionalmente, uma foto do tipo sinal_risco.',
    headers: headersPadrao,
    parametros: ['Path: id = idMoradia/imovel.'],
    body: `{
  "avaliacaoRisco": {
    "observacoes": "Trincas novas e inclinacao de muro",
    "historicoOcorrencias": "Deslizamento anterior"
  },
  "foto": {
    "tipo": "sinal_risco",
    "url": "https://exemplo.local/risco.jpg"
  }
}`,
    resposta: `{
  "mensagem": "Sinais de risco registrados com sucesso",
  "familia": {}
}`,
    statusCodes: ['201: sinais registrados.', '404: familia/endereco nao encontrado.', '500: erro interno/persistencia.']
  },
  {
    id: 'relatorios-exportar',
    titulo: 'Exportar relatorio CSV',
    metodo: 'GET',
    caminho: '/relatorios/exportar',
    rf: 'RF019; regra RN10.',
    descricao: 'Gera arquivo CSV com familias filtradas. Disponivel para analista e gestor.',
    headers: ['Accept: text/csv', 'x-user-profile: analista | gestor', 'x-profissional-id: opcional.'],
    parametros: ['Query opcionais de filtro: bairro, area_risco/areaRisco, grau_risco/grauRisco, prioridade, vulnerabilidade, gestante, lactante, incluir_inativos.'],
    body: 'Nao possui body.',
    resposta: 'Arquivo text/csv; charset=utf-8 com Content-Disposition: attachment; filename="familias.csv".',
    statusCodes: ['200: CSV gerado.', '403: perfil sem permissao para exportar.', '500: erro interno/persistencia.']
  },
  {
    id: 'territorios-resumo',
    titulo: 'Resumo de territorio monitorado',
    metodo: 'GET',
    caminho: '/territorios/:id/resumo',
    rf: 'RF012; regra RN13.',
    descricao: 'Retorna quantidade de pessoas, familias e perfis prioritarios de um territorio/setor.',
    headers: ['Accept: application/json', ...headersPadrao.slice(1)],
    parametros: ['Path: id = identificador/nome do territorio ou setor consultado.'],
    body: 'Nao possui body.',
    resposta: `{
  "resumo": {
    "territorio": "Setor 1",
    "totalFamilias": 10,
    "totalMoradores": 35,
    "perfisPrioritarios": {}
  }
}`,
    statusCodes: ['200: resumo retornado.', '500: erro interno/persistencia.']
  },
  {
    id: 'usuarios-permissoes',
    titulo: 'Consultar permissoes do perfil',
    metodo: 'GET',
    caminho: '/usuarios/permissoes',
    rf: 'RF008; regra RN10.',
    descricao: 'Retorna o perfil reconhecido pela API e sua lista de permissoes no prototipo.',
    headers: ['Accept: application/json', 'x-user-profile: agente_campo | analista | gestor. Opcional.'],
    parametros: ['Query opcional: perfil=agente_campo|analista|gestor. Header tem precedencia.'],
    body: 'Nao possui body.',
    resposta: `{
  "perfil": "analista",
  "permissoes": ["familias:consultar", "relatorios:exportar"]
}`,
    statusCodes: ['200: permissoes retornadas.']
  },
  {
    id: 'erro-404',
    titulo: 'Rota inexistente',
    metodo: 'ANY',
    caminho: '/*',
    rf: 'Nao se aplica: tratamento padrao de erro.',
    descricao: 'Qualquer rota nao cadastrada retorna erro estruturado.',
    headers: ['Accept: application/json'],
    parametros: ['Depende do caminho inexistente chamado.'],
    body: 'Opcional; ignorado pelo handler de 404.',
    resposta: `{
  "erro": "Rota nao encontrada",
  "metodo": "GET",
  "rota": "/nao-existe"
}`,
    statusCodes: ['404: rota nao encontrada.']
  }
];

export function renderApiDocs(): string {
  const menu = endpoints.map((endpoint) => `
        <a href="#${endpoint.id}">
          <span class="method ${endpoint.metodo.toLowerCase()}">${endpoint.metodo}</span>
          <span>${escapeHtml(endpoint.caminho)}</span>
        </a>`).join('');

  const sections = endpoints.map(renderEndpoint).join('');

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GeoRisco - Documentacao da WebAPI</title>
  <style>
    :root {
      color-scheme: light;
      --bg: #f5f7fa;
      --panel: #ffffff;
      --text: #182230;
      --muted: #667085;
      --border: #d0d7e2;
      --accent: #166b61;
      --accent-2: #194185;
      --warn: #9a3412;
      --danger: #b42318;
      --code: #111827;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Arial, Helvetica, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }
    header {
      background: var(--panel);
      border-bottom: 1px solid var(--border);
      padding: 22px 28px;
    }
    h1 { margin: 0 0 6px; font-size: 26px; line-height: 1.2; }
    header p { margin: 0; max-width: 980px; color: var(--muted); }
    .layout {
      display: grid;
      grid-template-columns: 290px minmax(0, 1fr);
      gap: 20px;
      width: min(1380px, calc(100% - 32px));
      margin: 20px auto 40px;
    }
    nav {
      position: sticky;
      top: 16px;
      align-self: start;
      max-height: calc(100vh - 32px);
      overflow: auto;
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 12px;
    }
    nav h2 {
      margin: 4px 6px 10px;
      font-size: 14px;
      color: var(--muted);
      text-transform: uppercase;
    }
    nav a {
      display: grid;
      grid-template-columns: 58px 1fr;
      gap: 8px;
      align-items: center;
      padding: 8px 6px;
      border-radius: 6px;
      color: var(--text);
      text-decoration: none;
      font-size: 13px;
      word-break: break-word;
    }
    nav a:hover { background: #edf2f7; }
    main { display: grid; gap: 14px; min-width: 0; }
    section {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 18px;
      scroll-margin-top: 18px;
    }
    .endpoint-head {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      margin-bottom: 8px;
    }
    h2 { margin: 0; font-size: 20px; line-height: 1.25; }
    .path {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: Consolas, Monaco, monospace;
      font-size: 14px;
      background: #eef4ff;
      color: var(--accent-2);
      padding: 6px 8px;
      border-radius: 6px;
      overflow-wrap: anywhere;
    }
    .method {
      display: inline-flex;
      justify-content: center;
      min-width: 48px;
      padding: 3px 6px;
      border-radius: 5px;
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0;
      text-transform: uppercase;
    }
    .get { background: var(--accent-2); }
    .post { background: var(--accent); }
    .put { background: var(--warn); }
    .delete { background: var(--danger); }
    .any { background: #475467; }
    .rf { margin: 8px 0 12px; color: var(--accent); font-weight: 700; }
    .details {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      margin-top: 12px;
    }
    .box {
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 12px;
      min-width: 0;
    }
    .box h3 {
      margin: 0 0 8px;
      font-size: 14px;
      color: var(--muted);
      text-transform: uppercase;
    }
    ul { margin: 0; padding-left: 18px; }
    li { margin: 4px 0; }
    pre {
      margin: 0;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      background: var(--code);
      color: #f9fafb;
      border-radius: 8px;
      padding: 12px;
      font-size: 12px;
      line-height: 1.45;
      overflow: auto;
    }
    .full { grid-column: 1 / -1; }
    footer {
      width: min(1380px, calc(100% - 32px));
      margin: 0 auto 32px;
      color: var(--muted);
      font-size: 13px;
    }
    @media (max-width: 940px) {
      .layout { grid-template-columns: 1fr; }
      nav { position: static; max-height: none; }
      .details { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <header>
    <h1>GeoRisco - Documentacao da WebAPI</h1>
    <p>Pagina estatica servida pelo backend. Ela documenta endereco, metodo HTTP, headers relevantes, parametros, body, formato de resposta, status codes e o requisito funcional associado a cada endpoint implementado.</p>
  </header>
  <div class="layout">
    <nav aria-label="Endpoints">
      <h2>Endpoints</h2>
${menu}
    </nav>
    <main>
${sections}
    </main>
  </div>
  <footer>
    Formato padrao de erro JSON para validacoes e falhas controladas:
    <pre>${escapeHtml(erroPadrao)}</pre>
  </footer>
</body>
</html>`;
}

function renderEndpoint(endpoint: EndpointDoc): string {
  return `      <section id="${endpoint.id}">
        <div class="endpoint-head">
          <span class="method ${endpoint.metodo.toLowerCase()}">${endpoint.metodo}</span>
          <h2>${escapeHtml(endpoint.titulo)}</h2>
        </div>
        <div class="path">${escapeHtml(endpoint.metodo)} ${escapeHtml(endpoint.caminho)}</div>
        <p>${escapeHtml(endpoint.descricao)}</p>
        <div class="rf">Vinculo RF: ${escapeHtml(endpoint.rf)}</div>
        <div class="details">
          ${renderListBox('Headers relevantes', endpoint.headers)}
          ${renderListBox('Parametros de entrada', endpoint.parametros)}
          <div class="box full">
            <h3>Body</h3>
            <pre>${escapeHtml(endpoint.body)}</pre>
          </div>
          <div class="box full">
            <h3>Formato de resposta</h3>
            <pre>${escapeHtml(endpoint.resposta)}</pre>
          </div>
          ${renderListBox('Status codes possiveis', endpoint.statusCodes, 'full')}
        </div>
      </section>`;
}

function renderListBox(title: string, items: string[], extraClass = ''): string {
  return `<div class="box ${extraClass}">
            <h3>${escapeHtml(title)}</h3>
            <ul>
              ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function indent(value: string, spaces: number): string {
  const padding = ' '.repeat(spaces);
  return value.split('\n').map((line) => padding + line).join('\n');
}
