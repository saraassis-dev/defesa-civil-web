// Rotas planejadas para quando o fluxo local de aplicativo.tsx for trocado por React Router.
export const rotasAplicacao = {
  login: "/login",
  gestor: "/gestor",
  gestorUsuarios: "/gestor/usuarios",
  gestorCadastro: "/gestor/cadastro/:id",
  agente: "/agente",
  agenteHome: "/agente/home",
  agenteCadastro: "/agente/cadastro",
  agenteComposicaoFamiliar: "/agente/composicao-familiar",
  agenteFotos: "/agente/fotos",
  agenteAdicionarMembro: "/agente/membro/novo",
  agenteEditarMembro: "/agente/editar-membro/:id",
  agenteAdicionarAnimal: "/agente/animal/novo",
  agenteEditarAnimal: "/agente/editar-animal/:id",
} as const;
