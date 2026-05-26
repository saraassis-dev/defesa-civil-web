type UserProfile = 'agente' | 'analista' | 'gestor';

const permissionsByProfile: Record<UserProfile, string[]> = {
  agente: [
    'familias:criar',
    'familias:sincronizar',
    'familias:registrar-saude',
    'familias:visualizar-mapa'
  ],
  analista: [
    'familias:consultar',
    'familias:buscar',
    'familias:visualizar-mapa',
    'relatorios:exportar'
  ],
  gestor: [
    'familias:criar',
    'familias:sincronizar',
    'familias:registrar-saude',
    'familias:consultar',
    'familias:buscar',
    'familias:visualizar-mapa',
    'familias:editar',
    'familias:inativar',
    'relatorios:exportar',
    'usuarios:permissoes'
  ]
};

export function getPermissions(profile: string = 'agente') {
  const normalizedProfile = normalizeProfile(profile);

  return {
    perfil: normalizedProfile,
    permissoes: permissionsByProfile[normalizedProfile]
  };
}

function normalizeProfile(profile: string): UserProfile {
  if (profile === 'gestor' || profile === 'analista' || profile === 'agente') {
    return profile;
  }

  return 'agente';
}
