import axios, { InternalAxiosRequestConfig } from 'axios';

// Criamos a instância do Axios apontando para a porta padrão do seu backend
const api = axios.create({
  baseURL: 'http://localhost:3000', 
});

// Interceptor que injeta os perfis simulados antes de cada requisição ir para o banco
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Busca os dados da memória local do navegador (ou assume o padrão se estiver vazio)
    const perfilAtual = localStorage.getItem('user-profile') || 'agente_campo';
    const profissionalId = localStorage.getItem('profissional-id');
    const operadorNome = localStorage.getItem('operador-nome');
    const operadorCpf = localStorage.getItem('operador-cpf');

    // Injeta os headers exatamente como o seu backend espera (seção 3.7 do WAD)
    config.headers['x-user-profile'] = perfilAtual;
    if (profissionalId && perfilAtual !== 'agente_campo') {
      config.headers['x-profissional-id'] = profissionalId;
    }
    if (operadorNome !== null) {
      config.headers['x-operador-nome'] = operadorNome;
    }
    if (operadorCpf !== null) {
      config.headers['x-operador-cpf'] = operadorCpf;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
