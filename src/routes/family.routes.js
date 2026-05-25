const routes = [
  { method: 'POST', path: '/familias', rf: ['RF004'], description: 'Cadastro familiar com classificacao de mobilidade' },
  { method: 'POST', path: '/familias/sincronizar', rf: ['RF002'], description: 'Sincronizacao de cadastros offline' },
  { method: 'GET', path: '/familias/mapa', rf: ['RF006'], description: 'Pontos georreferenciados para visualizacao em mapa' }
];

module.exports = routes;
