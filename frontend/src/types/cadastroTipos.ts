export type PrioridadeCadastro = "alta" | "media" | "baixa";

export type StatusCadastro = "ativo" | "desativado";

export type CadastroResumo = {
  id: string;
  nome: string;
  prioridade: PrioridadeCadastro;
  status: StatusCadastro;
};
