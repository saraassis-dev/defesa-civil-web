// Tipos básicos de usuário usados pelas telas que diferenciam agente e gestor.
export type PerfilUsuario = "gestor" | "agente";

export type Usuario = {
  id: string;
  nome: string;
  perfil: PerfilUsuario;
};
