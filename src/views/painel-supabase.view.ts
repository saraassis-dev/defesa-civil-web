// Tela manual de teste mantida no codigo, mas sem rota ativa por decisao do projeto.
export function renderPainelSupabase(): string {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GeoRisco - Teste Supabase</title>
  <style>
    :root {
      color-scheme: light;
      --bg: #f6f7f9;
      --panel: #ffffff;
      --text: #1f2933;
      --muted: #667085;
      --border: #d8dee7;
      --primary: #146c5f;
      --primary-dark: #0f5047;
      --danger: #b42318;
      --ok: #087443;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      font-family: Arial, Helvetica, sans-serif;
      background: var(--bg);
      color: var(--text);
    }

    header {
      padding: 18px 24px;
      border-bottom: 1px solid var(--border);
      background: var(--panel);
      display: flex;
      justify-content: space-between;
      gap: 16px;
      align-items: center;
      flex-wrap: wrap;
    }

    h1 {
      margin: 0;
      font-size: 22px;
      line-height: 1.2;
    }

    main {
      width: min(1180px, calc(100% - 32px));
      margin: 24px auto;
      display: grid;
      grid-template-columns: 360px 1fr;
      gap: 16px;
    }

    section {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 16px;
    }

    h2 {
      margin: 0 0 14px;
      font-size: 16px;
    }

    label {
      display: block;
      font-size: 13px;
      font-weight: 700;
      margin: 12px 0 6px;
    }

    input, select, textarea {
      width: 100%;
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 10px;
      font-size: 14px;
      background: #fff;
    }

    textarea {
      min-height: 180px;
      resize: vertical;
      font-family: Consolas, Monaco, monospace;
      font-size: 12px;
    }

    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 14px;
    }

    button {
      border: 0;
      border-radius: 6px;
      padding: 10px 12px;
      background: var(--primary);
      color: #fff;
      font-weight: 700;
      cursor: pointer;
    }

    button.secondary {
      background: #344054;
    }

    button.danger {
      background: var(--danger);
    }

    button.danger:hover {
      background: #7a271a;
    }

    button:hover {
      background: var(--primary-dark);
    }

    button.secondary:hover {
      background: #182230;
    }

    .status {
      min-height: 38px;
      padding: 10px;
      border-radius: 6px;
      background: #eef4ff;
      color: #344054;
      font-size: 13px;
      margin-bottom: 14px;
    }

    .status.ok { background: #ecfdf3; color: var(--ok); }
    .status.erro { background: #fef3f2; color: var(--danger); }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }

    th, td {
      border-bottom: 1px solid var(--border);
      padding: 10px 8px;
      text-align: left;
      vertical-align: top;
    }

    th {
      color: var(--muted);
      font-size: 12px;
      text-transform: uppercase;
    }

    pre {
      white-space: pre-wrap;
      word-break: break-word;
      background: #101828;
      color: #f2f4f7;
      border-radius: 8px;
      padding: 12px;
      min-height: 180px;
      max-height: 420px;
      overflow: auto;
      font-size: 12px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    @media (max-width: 860px) {
      main { grid-template-columns: 1fr; }
      .grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>GeoRisco - teste de insercao no Supabase</h1>
      <div>Abra pelo backend rodando, em /teste-supabase. Se o banco ainda estiver com tabelas minusculas, a API vai mostrar o erro do Supabase.</div>
    </div>
    <button class="secondary" id="healthButton" type="button">Verificar API</button>
  </header>

  <main>
    <section>
      <h2>Novo cadastro</h2>
      <div class="grid">
        <div>
          <label for="idProfissional">ID profissional</label>
          <input id="idProfissional" type="number" min="1" value="1">
        </div>
        <div>
          <label for="perfil">Perfil</label>
          <select id="perfil">
            <option value="agente_campo">agente_campo</option>
            <option value="gestor">gestor</option>
            <option value="analista">analista</option>
          </select>
        </div>
      </div>

      <label for="responsavel">Responsavel</label>
      <input id="responsavel" value="Teste Supabase GeoRisco">

      <div class="grid">
        <div>
          <label for="bairro">Bairro</label>
          <input id="bairro" value="Vila Teste">
        </div>
        <div>
          <label for="grauRisco">Grau de risco</label>
          <select id="grauRisco">
            <option value="R4">R4</option>
            <option value="R3">R3</option>
            <option value="R2">R2</option>
            <option value="R1">R1</option>
          </select>
        </div>
      </div>

      <label for="payload">Payload enviado</label>
      <textarea id="payload"></textarea>

      <div class="buttons">
        <button id="montarButton" type="button">Montar payload</button>
        <button id="criarButton" type="button">Inserir no Supabase</button>
        <button class="secondary" id="listarButton" type="button">Listar ultimos</button>
      </div>

      <h2 style="margin-top: 22px;">Editar cadastro</h2>
      <div class="grid">
        <div>
          <label for="editIdMoradia">ID familia</label>
          <input id="editIdMoradia" readonly>
        </div>
        <div>
          <label for="editGrauRisco">Grau de risco</label>
          <select id="editGrauRisco">
            <option value="R4">R4</option>
            <option value="R3">R3</option>
            <option value="R2">R2</option>
            <option value="R1">R1</option>
          </select>
        </div>
      </div>

      <label for="editResponsavel">Responsavel</label>
      <input id="editResponsavel">

      <div class="grid">
        <div>
          <label for="editTelefone">Telefone</label>
          <input id="editTelefone">
        </div>
        <div>
          <label for="editBairro">Bairro</label>
          <input id="editBairro">
        </div>
      </div>

      <label for="editDestinoEvacuacao">Destino de evacuacao</label>
      <input id="editDestinoEvacuacao">

      <label for="editObservacoes">Observacoes de risco</label>
      <input id="editObservacoes">

      <label for="editMotivo">Motivo da alteracao</label>
      <input id="editMotivo" placeholder="Ex.: Correcao de dados apos vistoria">

      <div class="buttons">
        <button id="salvarEdicaoButton" type="button">Salvar edicao</button>
        <button class="secondary" id="historicoButton" type="button">Ver historico</button>
        <button class="danger" id="cancelarEdicaoButton" type="button">Cancelar</button>
      </div>
    </section>

    <section>
      <h2>Resultado</h2>
      <div id="status" class="status">Pronto para testar.</div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Responsavel</th>
            <th>Bairro</th>
            <th>Prioridade</th>
            <th>Status</th>
            <th>Acoes</th>
          </tr>
        </thead>
        <tbody id="familias"></tbody>
      </table>

      <h2 style="margin-top: 18px;">Resposta da API</h2>
      <pre id="saida">{}</pre>
    </section>
  </main>

  <script>
    const statusEl = document.getElementById('status');
    const saidaEl = document.getElementById('saida');
    const familiasEl = document.getElementById('familias');
    const payloadEl = document.getElementById('payload');
    let familiaEmEdicao = null;

    function setStatus(texto, tipo) {
      statusEl.textContent = texto;
      statusEl.className = 'status ' + (tipo || '');
    }

    function explainError(error) {
      const body = error.body || {};
      const message = body.erro || error.message || 'Erro desconhecido';

      if (message.includes('public.PROFISSIONAL') || message.includes('schema cache')) {
        return {
          erro: message,
          dica: 'O backend esta procurando as tabelas do DER novo em caixa alta. Aplique src/database/migration/migracao.sql no Supabase antes de inserir.'
        };
      }

      if (message.includes('Profissional') && message.includes('nao encontrado')) {
        return {
          erro: message,
          dica: 'Insira um registro em "PROFISSIONAL" e use o ID retornado no campo ID profissional.'
        };
      }

      return body.erro ? body : { erro: message, status: error.status };
    }

    function showJson(value) {
      saidaEl.textContent = JSON.stringify(value, null, 2);
    }

    function getProfessionalId() {
      const idProfissional = Number(document.getElementById('idProfissional').value);
      if (!Number.isInteger(idProfissional) || idProfissional <= 0) {
        throw new Error('Informe um ID profissional valido antes de salvar a edicao.');
      }
      return idProfissional;
    }

    function payloadBase() {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      return {
        idProfissional: Number(document.getElementById('idProfissional').value || 1),
        offlineId: 'view-teste-' + timestamp,
        responsavel: {
          nomeCompleto: document.getElementById('responsavel').value,
          dataNascimento: '1980-05-10',
          sexo: 'feminino',
          cpf: null,
          telefone: '11999999999',
          vulnerabilidade: { tipoMobilidade: 'normal', tipoDeficiencia: 'nenhuma' }
        },
        moradia: {
          destinoEvacuacao: 'Abrigo Municipal',
          meioRecebimentoAlerta: 'WhatsApp'
        },
        endereco: {
          rua: 'Rua de Teste',
          numero: '100',
          bairro: document.getElementById('bairro').value,
          cidade: 'Santo Andre',
          estado: 'SP',
          coordenadas: { latitude: -23.7, longitude: -46.5 }
        },
        construcao: {
          numeroPavimentos: '1',
          tipoConstrucao: 'alvenaria',
          usoImovel: 'residencial',
          condicaoOcupacao: 'proprio',
          tempoResidencia: '1 ano',
          grauRisco: document.getElementById('grauRisco').value
        },
        avaliacaoRisco: {
          areaRisco: 'Setor Teste',
          observacoes: 'Cadastro criado pela tela de teste do backend'
        },
        moradores: [
          {
            nomeCompleto: 'Morador Teste',
            dataNascimento: '2015-08-20',
            sexo: 'masculino',
            parentesco: 'filho',
            vulnerabilidade: { tipoMobilidade: 'reduzida', tipoDeficiencia: 'motora' }
          }
        ],
        fotos: [],
        animais: []
      };
    }

    async function request(path, options) {
      const response = await fetch(path, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'x-user-profile': document.getElementById('perfil').value,
          'x-profissional-id': String(getProfessionalId()),
          ...(options && options.headers ? options.headers : {})
        }
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        const error = new Error((body && body.erro) || 'Erro na requisicao');
        error.body = body;
        error.status = response.status;
        throw error;
      }
      return body;
    }

    function preencherFormularioEdicao(familia) {
      familiaEmEdicao = familia;
      document.getElementById('editIdMoradia').value = familia.idMoradia || '';
      document.getElementById('editResponsavel').value = familia.responsavel?.nomeCompleto || '';
      document.getElementById('editTelefone').value = familia.responsavel?.telefone || '';
      document.getElementById('editBairro').value = familia.endereco?.bairro || '';
      document.getElementById('editGrauRisco').value = familia.construcao?.grauRisco || 'R4';
      document.getElementById('editDestinoEvacuacao').value = familia.moradia?.destinoEvacuacao || '';
      document.getElementById('editObservacoes').value = familia.avaliacaoRisco?.observacoes || '';
      document.getElementById('editMotivo').value = '';
      setStatus('Cadastro carregado para edicao. Altere os campos necessarios.', '');
    }

    function changedText(currentValue, nextValue) {
      const current = currentValue == null ? '' : String(currentValue);
      return current === nextValue ? undefined : nextValue;
    }

    function addChangedField(payload, group, field, currentValue, nextValue) {
      const changed = changedText(currentValue, nextValue);
      if (changed === undefined) return;
      payload[group] = payload[group] || {};
      payload[group][field] = changed;
    }

    function buildUpdatePayload() {
      if (!familiaEmEdicao) throw new Error('Selecione uma familia para editar.');

      const motivoAlteracao = document.getElementById('editMotivo').value.trim();
      if (!motivoAlteracao) throw new Error('Informe o motivo da alteracao para registrar a auditoria.');

      const payload = {
        // O backend usa idProfissional para vincular cada diferenca salva em VINCULO_MORADIA_PESSOA ao responsavel pela edicao.
        idProfissional: getProfessionalId(),
        // O motivo e enviado junto do PUT porque o service grava esse texto em cada item do historico de alteracoes.
        motivoAlteracao
      };

      addChangedField(payload, 'responsavel', 'nomeCompleto', familiaEmEdicao.responsavel?.nomeCompleto, document.getElementById('editResponsavel').value.trim());
      addChangedField(payload, 'responsavel', 'telefone', familiaEmEdicao.responsavel?.telefone, document.getElementById('editTelefone').value.trim());
      addChangedField(payload, 'endereco', 'bairro', familiaEmEdicao.endereco?.bairro, document.getElementById('editBairro').value.trim());
      addChangedField(payload, 'construcao', 'grauRisco', familiaEmEdicao.construcao?.grauRisco, document.getElementById('editGrauRisco').value);
      addChangedField(payload, 'moradia', 'destinoEvacuacao', familiaEmEdicao.moradia?.destinoEvacuacao, document.getElementById('editDestinoEvacuacao').value.trim());
      addChangedField(payload, 'avaliacaoRisco', 'observacoes', familiaEmEdicao.avaliacaoRisco?.observacoes, document.getElementById('editObservacoes').value.trim());

      const hasEditedData = ['responsavel', 'endereco', 'construcao', 'moradia', 'avaliacaoRisco'].some((group) => payload[group]);
      if (!hasEditedData) throw new Error('Nenhum dado foi alterado.');

      return payload;
    }

    function renderFamilies(registros) {
      familiasEl.innerHTML = '';
      registros.forEach((familia) => {
        const row = document.createElement('tr');
        row.innerHTML =
          '<td>' + familia.idMoradia + '</td>' +
          '<td>' + familia.responsavel.nomeCompleto + '</td>' +
          '<td>' + familia.endereco.bairro + '</td>' +
          '<td>' + familia.prioridadeEvacuacao + ' (' + familia.pontuacaoPrioridade + ')</td>' +
          '<td>' + familia.moradia.status + '</td>' +
          '<td><button type="button" data-edit-id="' + familia.idMoradia + '">Editar</button></td>';
        familiasEl.appendChild(row);
      });
    }

    async function listar() {
      setStatus('Buscando cadastros...', '');
      const body = await request('/familias?limite=10&incluir_inativos=true');
      renderFamilies(body.registros || []);
      showJson(body);
      setStatus('Listagem carregada.', 'ok');
    }

    document.getElementById('montarButton').addEventListener('click', () => {
      payloadEl.value = JSON.stringify(payloadBase(), null, 2);
      setStatus('Payload montado. Revise antes de inserir.', '');
    });

    document.getElementById('criarButton').addEventListener('click', async () => {
      try {
        setStatus('Inserindo cadastro no Supabase...', '');
        const payload = JSON.parse(payloadEl.value || '{}');
        const body = await request('/familias', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        showJson(body);
        renderFamilies([body.familia]);
        setStatus('Cadastro salvo e retornado pela API.', 'ok');
      } catch (error) {
        showJson(explainError(error));
        setStatus('Falha ao inserir. Veja a resposta da API.', 'erro');
      }
    });

    document.getElementById('listarButton').addEventListener('click', async () => {
      try {
        await listar();
      } catch (error) {
        showJson(explainError(error));
        setStatus('Falha ao listar cadastros.', 'erro');
      }
    });

    familiasEl.addEventListener('click', async (event) => {
      const button = event.target.closest('[data-edit-id]');
      if (!button) return;

      try {
        const id = button.getAttribute('data-edit-id');
        setStatus('Carregando dados atuais da familia...', '');
        const body = await request('/familias/' + encodeURIComponent(id));
        preencherFormularioEdicao(body.familia);
        showJson(body);
      } catch (error) {
        showJson(explainError(error));
        setStatus('Falha ao carregar dados para edicao.', 'erro');
      }
    });

    document.getElementById('salvarEdicaoButton').addEventListener('click', async () => {
      try {
        const payload = buildUpdatePayload();
        setStatus('Salvando edicao e registrando historico...', '');
        const body = await request('/familias/' + encodeURIComponent(familiaEmEdicao.idMoradia), {
          method: 'PUT',
          body: JSON.stringify(payload)
        });
        preencherFormularioEdicao(body.familia);
        renderFamilies([body.familia]);
        showJson({ payloadEnviado: payload, resposta: body });
        setStatus('Cadastro atualizado. Historico gerado pelo fluxo existente da API.', 'ok');
      } catch (error) {
        showJson(explainError(error));
        setStatus('Falha ao salvar edicao.', 'erro');
      }
    });

    document.getElementById('historicoButton').addEventListener('click', async () => {
      try {
        if (!familiaEmEdicao) throw new Error('Selecione uma familia para consultar o historico.');
        setStatus('Consultando historico da familia...', '');
        const body = await request('/familias/' + encodeURIComponent(familiaEmEdicao.idMoradia) + '/historico');
        showJson(body);
        setStatus('Historico carregado pela rota existente.', 'ok');
      } catch (error) {
        showJson(explainError(error));
        setStatus('Falha ao consultar historico.', 'erro');
      }
    });

    document.getElementById('cancelarEdicaoButton').addEventListener('click', () => {
      familiaEmEdicao = null;
      ['editIdMoradia', 'editResponsavel', 'editTelefone', 'editBairro', 'editDestinoEvacuacao', 'editObservacoes', 'editMotivo'].forEach((id) => {
        document.getElementById(id).value = '';
      });
      document.getElementById('editGrauRisco').value = 'R4';
      setStatus('Edicao cancelada.', '');
    });

    document.getElementById('healthButton').addEventListener('click', async () => {
      try {
        const body = await request('/health');
        showJson(body);
        setStatus('API respondendo em /health.', 'ok');
      } catch (error) {
        showJson(explainError(error));
        setStatus('API nao respondeu corretamente.', 'erro');
      }
    });

    payloadEl.value = JSON.stringify(payloadBase(), null, 2);
  </script>
</body>
</html>`;
}
