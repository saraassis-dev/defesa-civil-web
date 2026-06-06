export type GeolocationData = {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  capturadoEm: string;
  origem?: "gps" | "cache";
};

type GetCurrentLocationOptions = {
  allowCachedLocation?: boolean;
};

type WatchLocationOptions = {
  onLocationChange: (location: GeolocationData) => void;
  onError?: (message: string) => void;
  minDistanceMeters?: number;
};

const geolocationOptions: PositionOptions = {
  enableHighAccuracy: true,
  timeout: 60000,
  maximumAge: 300000,
};

const cachedLocationKey = "georisc:last-location";

/**
 * A API Geolocation e um recurso nativo do navegador para solicitar a posicao
 * geografica do dispositivo. Ela funciona melhor em celulares com GPS ativo e
 * nao depende de Google Maps, servicos pagos ou chamadas externas.
 */
function ensureGeolocationAvailable() {
  if (!("geolocation" in navigator)) {
    throw new Error("Geolocalizacao nao suportada por este navegador.");
  }
}

/**
 * Converte o erro tecnico do navegador em uma mensagem padronizada para a UI.
 * Isso deixa todas as telas com o mesmo tratamento para permissao negada,
 * localizacao indisponivel e timeout.
 */
function getGeolocationErrorMessage(error: GeolocationPositionError) {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      return "Permissao de localizacao negada. Autorize o GPS para capturar as coordenadas.";
    case error.POSITION_UNAVAILABLE:
      return "Localizacao indisponivel. Verifique se o GPS do dispositivo esta ativo.";
    case error.TIMEOUT:
      return "Tempo esgotado ao tentar capturar a localizacao. Tente novamente.";
    default:
      return "Nao foi possivel capturar a localizacao.";
  }
}

/**
 * Salva localmente a ultima coordenada capturada com sucesso.
 *
 * Esse cache nao substitui banco de dados nem sincronizacao offline completa.
 * Ele serve apenas como apoio para cenarios sem internet: se o GPS demorar ou
 * o navegador retornar timeout, a tela ainda consegue reaproveitar a ultima
 * posicao conhecida do dispositivo.
 */
function saveCachedLocation(location: GeolocationData) {
  try {
    localStorage.setItem(cachedLocationKey, JSON.stringify(location));
  } catch {
    // Em alguns navegadores o localStorage pode estar bloqueado. Nesse caso,
    // a captura continua funcionando, apenas sem fallback local.
  }
}

/**
 * Recupera a ultima localizacao capturada no proprio navegador.
 *
 * Use esse retorno com cuidado: ele pode estar desatualizado. Para persistir
 * dados oficiais futuramente, a API/backend deve receber tambem capturadoEm.
 */
export function getCachedLocation(): GeolocationData | null {
  try {
    const cachedLocation = localStorage.getItem(cachedLocationKey);

    if (!cachedLocation) {
      return null;
    }

    return {
      ...JSON.parse(cachedLocation),
      origem: "cache",
    } as GeolocationData;
  } catch {
    return null;
  }
}

/**
 * Normaliza o retorno do navegador para um objeto unico do projeto.
 *
 * Latitude e longitude sao as coordenadas principais. Accuracy representa a
 * margem de precisao em metros quando o dispositivo consegue informar esse
 * dado. CapturadoEm prepara o payload para futura persistencia no backend.
 */
function mapPositionToGeolocationData(position: GeolocationPosition): GeolocationData {
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
    accuracy: position.coords.accuracy ?? null,
    capturadoEm: new Date(position.timestamp).toISOString(),
    origem: "gps",
  };
}

/**
 * Calcula a distancia aproximada entre duas coordenadas usando a formula de
 * Haversine. O monitoramento continuo usa essa distancia para disparar uma
 * atualizacao quando houver deslocamento relevante, por padrao a partir de 1m.
 */
function calculateDistanceInMeters(origin: GeolocationData, destination: GeolocationData) {
  const earthRadiusInMeters = 6371000;
  const originLatitude = (origin.latitude * Math.PI) / 180;
  const destinationLatitude = (destination.latitude * Math.PI) / 180;
  const latitudeDelta = ((destination.latitude - origin.latitude) * Math.PI) / 180;
  const longitudeDelta = ((destination.longitude - origin.longitude) * Math.PI) / 180;

  const haversine =
    Math.sin(latitudeDelta / 2) * Math.sin(latitudeDelta / 2) +
    Math.cos(originLatitude) *
    Math.cos(destinationLatitude) *
    Math.sin(longitudeDelta / 2) *
    Math.sin(longitudeDelta / 2);

  return earthRadiusInMeters * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

/**
 * Captura a localizacao atual do dispositivo uma unica vez.
 *
 * Use esta funcao em formularios que precisam registrar onde o cadastro foi
 * preenchido. Exemplo:
 *
 * const location = await getCurrentLocation();
 * console.log(location.latitude, location.longitude);
 */
export function getCurrentLocation({
  allowCachedLocation = true,
}: GetCurrentLocationOptions = {}): Promise<GeolocationData> {
  try {
    ensureGeolocationAvailable();
  } catch (error) {
    const cachedLocation = allowCachedLocation ? getCachedLocation() : null;
    return cachedLocation ? Promise.resolve(cachedLocation) : Promise.reject(error);
  }

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = mapPositionToGeolocationData(position);
        saveCachedLocation(location);
        resolve(location);
      },
      (error) => {
        const cachedLocation = allowCachedLocation ? getCachedLocation() : null;

        if (cachedLocation) {
          resolve(cachedLocation);
          return;
        }

        reject(new Error(getGeolocationErrorMessage(error)));
      },
      geolocationOptions,
    );
  });
}

/**
 * Inicia o monitoramento continuo da localizacao.
 *
 * Diferenca principal:
 * - getCurrentPosition captura um ponto no momento do clique.
 * - watchPosition acompanha a movimentacao do usuario ao longo do tempo.
 *
 * A funcao retorna outra funcao para encerrar o monitoramento. Em telas futuras,
 * chame o retorno dentro do cleanup do useEffect para evitar observadores ativos
 * depois que o usuario sair da tela.
 */
export function watchCurrentLocation({
  onLocationChange,
  onError,
  minDistanceMeters = 1,
}: WatchLocationOptions) {
  ensureGeolocationAvailable();

  let lastLocation: GeolocationData | null = null;

  const watcherId = navigator.geolocation.watchPosition(
    (position) => {
      const nextLocation = mapPositionToGeolocationData(position);
      const movedEnough =
        !lastLocation || calculateDistanceInMeters(lastLocation, nextLocation) >= minDistanceMeters;

      if (movedEnough) {
        lastLocation = nextLocation;
        saveCachedLocation(nextLocation);
        onLocationChange(nextLocation);
      }
    },
    (error) => onError?.(getGeolocationErrorMessage(error)),
    geolocationOptions,
  );

  return () => navigator.geolocation.clearWatch(watcherId);
}
