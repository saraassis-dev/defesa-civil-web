import axios, { InternalAxiosRequestConfig } from 'axios';

// Instância central de HTTP usada por todas as telas do frontend.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // O backend usa estes headers para simular perfil e registrar auditoria do operador.
    const perfilAtual = localStorage.getItem('user-profile') || 'agente_campo';
    const profissionalId = localStorage.getItem('profissional-id');
    const operadorNome = localStorage.getItem('operador-nome');
    const operadorCpf = localStorage.getItem('operador-cpf');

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
  (error) => Promise.reject(error)
);

export default api;
