// Tela manual para validar captura de coordenadas no navegador, sem integrar com backend.
export function renderGeolocationTest(): string {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GeoRisco - Teste de Geolocalizacao</title>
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
      --info: #344054;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      min-height: 100vh;
      font-family: Arial, Helvetica, sans-serif;
      background: var(--bg);
      color: var(--text);
    }

    header {
      padding: 18px 24px;
      border-bottom: 1px solid var(--border);
      background: var(--panel);
    }

    h1 {
      margin: 0;
      font-size: 22px;
      line-height: 1.2;
    }

    header p {
      margin: 6px 0 0;
      color: var(--muted);
      font-size: 14px;
    }

    main {
      width: min(760px, calc(100% - 32px));
      margin: 24px auto;
    }

    section {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 18px;
    }

    button {
      border: 0;
      border-radius: 6px;
      padding: 12px 14px;
      background: var(--primary);
      color: #fff;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
    }

    button:hover {
      background: var(--primary-dark);
    }

    button:disabled {
      cursor: wait;
      opacity: 0.72;
    }

    .status {
      min-height: 40px;
      margin-top: 16px;
      padding: 11px 12px;
      border-radius: 6px;
      background: #eef4ff;
      color: var(--info);
      font-size: 14px;
      line-height: 1.35;
    }

    .status.ok { background: #ecfdf3; color: var(--ok); }
    .status.erro { background: #fef3f2; color: var(--danger); }

    .coordinates {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      margin-top: 16px;
    }

    .coordinate {
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 14px;
      background: #fcfcfd;
      min-height: 88px;
    }

    .label {
      display: block;
      margin-bottom: 8px;
      color: var(--muted);
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
    }

    .value {
      display: block;
      color: var(--text);
      font-size: 20px;
      font-weight: 700;
      line-height: 1.25;
      overflow-wrap: anywhere;
    }

    .plane-wrap {
      margin-top: 18px;
    }

    .plane {
      position: relative;
      width: 100%;
      aspect-ratio: 1.6 / 1;
      min-height: 260px;
      overflow: hidden;
      border: 1px solid var(--border);
      border-radius: 8px;
      background:
        linear-gradient(to right, transparent calc(50% - 1px), #98a2b3 50%, transparent calc(50% + 1px)),
        linear-gradient(to bottom, transparent calc(50% - 1px), #98a2b3 50%, transparent calc(50% + 1px)),
        linear-gradient(to right, #eef2f6 1px, transparent 1px),
        linear-gradient(to bottom, #eef2f6 1px, transparent 1px),
        #fcfcfd;
      background-size: 100% 100%, 100% 100%, 40px 40px, 40px 40px;
    }

    .marker {
      position: absolute;
      width: 24px;
      height: 24px;
      border: 3px solid #ffffff;
      border-radius: 50%;
      background: var(--primary);
      box-shadow: 0 4px 12px rgba(16, 24, 40, 0.24);
      color: #ffffff;
      display: grid;
      place-items: center;
      font-size: 12px;
      font-weight: 700;
      transform: translate(-50%, -50%);
    }

    .marker.latest {
      background: #b42318;
    }

    .mark-list {
      display: grid;
      gap: 10px;
      margin-top: 14px;
    }

    .mark-item {
      display: grid;
      grid-template-columns: 32px 1fr;
      gap: 10px;
      align-items: start;
      padding: 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: #fcfcfd;
      font-size: 14px;
    }

    .mark-index {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: var(--primary);
      color: #fff;
      display: grid;
      place-items: center;
      font-weight: 700;
    }

    .mark-item.latest .mark-index {
      background: #b42318;
    }

    .mark-title {
      margin: 0 0 4px;
      font-weight: 700;
    }

    .mark-meta {
      margin: 0;
      color: var(--muted);
      line-height: 1.45;
    }

    @media (max-width: 680px) {
      .coordinates { grid-template-columns: 1fr; }
      .value { font-size: 18px; }
    }
  </style>
</head>
<body>
  <header>
    <h1>Teste de geolocalizacao</h1>
    <p>Validacao visual da captura de coordenadas pelo navegador.</p>
  </header>

  <main>
    <section aria-labelledby="titulo-geolocalizacao">
      <h2 id="titulo-geolocalizacao">Coordenadas capturadas</h2>
      <button id="captureButton" type="button">Capturar Localiza&ccedil;&atilde;o</button>

      <div id="status" class="status">Clique no botao para registrar uma marcacao. Apenas as 3 mais recentes aparecem no plano.</div>

      <div class="coordinates" aria-live="polite">
        <div class="coordinate">
          <span class="label">Latitude</span>
          <span id="latitude" class="value">--</span>
        </div>
        <div class="coordinate">
          <span class="label">Longitude</span>
          <span id="longitude" class="value">--</span>
        </div>
        <div class="coordinate">
          <span class="label">Precisao</span>
          <span id="accuracy" class="value">--</span>
        </div>
        <div class="coordinate">
          <span class="label">Distancia anterior</span>
          <span id="distance" class="value">--</span>
        </div>
        <div class="coordinate">
          <span class="label">Atualizado em</span>
          <span id="updatedAt" class="value">--</span>
        </div>
      </div>

      <div class="plane-wrap">
        <h2>Plano cartesiano das marcacoes</h2>
        <div id="plane" class="plane" aria-label="Plano cartesiano com as ultimas marcacoes"></div>
        <div id="markList" class="mark-list" aria-live="polite"></div>
      </div>
    </section>
  </main>

  <script>
    const MAX_MARKS = 3;
    const EARTH_RADIUS_METERS = 6371000;

    const captureButton = document.getElementById('captureButton');
    const statusEl = document.getElementById('status');
    const latitudeEl = document.getElementById('latitude');
    const longitudeEl = document.getElementById('longitude');
    const accuracyEl = document.getElementById('accuracy');
    const distanceEl = document.getElementById('distance');
    const updatedAtEl = document.getElementById('updatedAt');
    const planeEl = document.getElementById('plane');
    const markListEl = document.getElementById('markList');
    let marks = [];

    function setStatus(text, type) {
      statusEl.textContent = text;
      statusEl.className = 'status ' + (type || '');
    }

    function formatCoordinate(value) {
      return Number(value).toFixed(5);
    }

    function formatAccuracy(value) {
      if (typeof value !== 'number' || Number.isNaN(value)) {
        return 'Nao informada';
      }

      return Math.round(value) + ' metros';
    }

    function formatDistance(value) {
      if (typeof value !== 'number' || Number.isNaN(value)) {
        return '--';
      }

      return value.toFixed(1) + ' metros';
    }

    function clearCoordinates() {
      latitudeEl.textContent = '--';
      longitudeEl.textContent = '--';
      accuracyEl.textContent = '--';
      distanceEl.textContent = '--';
      updatedAtEl.textContent = '--';
    }

    function toRadians(value) {
      return value * Math.PI / 180;
    }

    function distanceInMeters(from, to) {
      const deltaLatitude = toRadians(to.latitude - from.latitude);
      const deltaLongitude = toRadians(to.longitude - from.longitude);
      const fromLatitude = toRadians(from.latitude);
      const toLatitude = toRadians(to.latitude);
      const a = Math.sin(deltaLatitude / 2) ** 2
        + Math.cos(fromLatitude) * Math.cos(toLatitude) * Math.sin(deltaLongitude / 2) ** 2;
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

      return EARTH_RADIUS_METERS * c;
    }

    function toCartesianMeters(origin, mark) {
      const latitudeMeters = (mark.latitude - origin.latitude) * 111320;
      const longitudeMeters = (mark.longitude - origin.longitude) * 111320 * Math.cos(toRadians(origin.latitude));

      return {
        x: longitudeMeters,
        y: latitudeMeters
      };
    }

    function renderCurrentMark(mark) {
      latitudeEl.textContent = formatCoordinate(mark.latitude);
      longitudeEl.textContent = formatCoordinate(mark.longitude);
      accuracyEl.textContent = formatAccuracy(mark.accuracy);
      distanceEl.textContent = mark.distanceFromPrevious === null ? 'Primeira marcacao' : formatDistance(mark.distanceFromPrevious);
      updatedAtEl.textContent = mark.time;
    }

    function renderPlane() {
      planeEl.innerHTML = '';
      markListEl.innerHTML = '';

      if (!marks.length) {
        markListEl.innerHTML = '<div class="mark-item"><div class="mark-index">0</div><div><p class="mark-title">Nenhuma marcacao registrada</p><p class="mark-meta">Clique no botao para adicionar a primeira coordenada.</p></div></div>';
        return;
      }

      const origin = marks[0];
      const points = marks.map((mark) => ({ mark, point: toCartesianMeters(origin, mark) }));
      const maxDistance = Math.max(1, ...points.flatMap(({ point }) => [Math.abs(point.x), Math.abs(point.y)]));
      const scale = 42 / maxDistance;

      points.forEach(({ mark, point }, index) => {
        const marker = document.createElement('div');
        const left = 50 + point.x * scale;
        const top = 50 - point.y * scale;
        marker.className = 'marker ' + (index === points.length - 1 ? 'latest' : '');
        marker.style.left = left + '%';
        marker.style.top = top + '%';
        marker.textContent = String(index + 1);
        marker.title = 'Marcacao ' + (index + 1) + ': X ' + formatDistance(point.x) + ', Y ' + formatDistance(point.y);
        planeEl.appendChild(marker);
      });

      points.forEach(({ mark, point }, index) => {
        const item = document.createElement('div');
        item.className = 'mark-item ' + (index === points.length - 1 ? 'latest' : '');
        item.innerHTML =
          '<div class="mark-index">' + (index + 1) + '</div>' +
          '<div>' +
          '<p class="mark-title">Marcacao ' + (index + 1) + (index === points.length - 1 ? ' - mais recente' : '') + '</p>' +
          '<p class="mark-meta">' +
          'Lat: ' + formatCoordinate(mark.latitude) + ' | Long: ' + formatCoordinate(mark.longitude) + '<br>' +
          'X: ' + formatDistance(point.x) + ' | Y: ' + formatDistance(point.y) + '<br>' +
          'Distancia da marcacao anterior: ' + (mark.distanceFromPrevious === null ? 'Primeira marcacao' : formatDistance(mark.distanceFromPrevious)) + '<br>' +
          'Distancia da origem do plano: ' + formatDistance(distanceInMeters(origin, mark)) + ' | Precisao: ' + formatAccuracy(mark.accuracy) + ' | Hora: ' + mark.time +
          '</p>' +
          '</div>';
        markListEl.appendChild(item);
      });
    }

    function addMark(position) {
      const coords = position.coords;
      const previous = marks.at(-1);
      const mark = {
        latitude: coords.latitude,
        longitude: coords.longitude,
        accuracy: coords.accuracy,
        time: new Date().toLocaleTimeString('pt-BR'),
        distanceFromPrevious: previous ? distanceInMeters(previous, coords) : null
      };

      marks = [...marks, mark].slice(-MAX_MARKS);
      renderCurrentMark(mark);
      renderPlane();

      if (mark.distanceFromPrevious === null) {
        setStatus('Primeira marcacao registrada no plano.', 'ok');
      } else {
        setStatus('Marcacao registrada. Distancia desde a anterior: ' + formatDistance(mark.distanceFromPrevious) + '.', 'ok');
      }
    }

    function explainGeolocationError(error) {
      if (error.code === error.PERMISSION_DENIED) {
        return 'Permissao negada. Autorize o acesso a localizacao no navegador e tente novamente.';
      }

      if (error.code === error.POSITION_UNAVAILABLE) {
        return 'Localizacao indisponivel. Verifique se o GPS ou servico de localizacao esta ativo.';
      }

      if (error.code === error.TIMEOUT) {
        return 'Tempo esgotado ao tentar capturar a localizacao. Tente novamente em alguns instantes.';
      }

      return 'Nao foi possivel capturar a localizacao neste dispositivo.';
    }

    function captureLocation() {
      if (!navigator.geolocation) {
        clearCoordinates();
        setStatus('Este navegador nao oferece suporte a geolocalizacao.', 'erro');
        return;
      }

      captureButton.disabled = true;
      setStatus('Solicitando localizacao atual para criar uma marcacao...', '');

      navigator.geolocation.getCurrentPosition(
        (position) => {
          addMark(position);
          captureButton.disabled = false;
        },
        (error) => {
          setStatus(explainGeolocationError(error), 'erro');
          captureButton.disabled = false;
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0
        }
      );
    }

    captureButton.addEventListener('click', captureLocation);
    renderPlane();
  </script>
</body>
</html>`;
}
