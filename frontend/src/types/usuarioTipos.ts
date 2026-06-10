export type PerfilUsuario = "gestor" | "agente";

export type Usuario = {
  id: string;
  nome: string;
  perfil: PerfilUsuario;
};
