import { UserProfile } from '../types/dominio.types';
import { createHttpError } from '../utils/http.util';

// Matriz simples de permissoes do prototipo, alinhada aos perfis do Art. 8.
const permissionsByProfile: Record<UserProfile, string[]> = {
  agente_campo: [
    'familias:criar',
    'familias:sincronizar',
    'familias:prioridade',
    'familias:registrar-saude',
    'familias:fotos',
    'familias:animais',
    'familias:consultar',
    'familias:mapa',
    'familias:editar',
    'familias:inativar',
    'familias:historico',
    'familias:transferir',
    'familias:remover-fotos'
  ],
  analista: [
    'familias:consultar',
    'familias:buscar',
    'familias:mapa',
    'territorios:resumo',
    'relatorios:exportar'
  ],
  gestor: [
    'familias:criar',
    'familias:sincronizar',
    'familias:prioridade',
    'familias:registrar-saude',
    'familias:fotos',
    'familias:animais',
    'familias:consultar',
    'familias:buscar',
    'familias:mapa',
    'familias:editar',
    'familias:inativar',
    'familias:historico',
    'familias:transferir',
    'familias:remover-fotos',
    'familias:desatualizadas',
    'territorios:resumo',
    'relatorios:exportar',
    'usuarios:permissoes'
  ]
};

export function getPermissions(profile: string = 'agente_campo') {
  // Perfis desconhecidos caem para agente_campo para manter a API previsivel.
  const normalizedProfile = normalizeProfile(profile);

  return {
    perfil: normalizedProfile,
    permissoes: permissionsByProfile[normalizedProfile]
  };
}

export function assertCanEdit(profile: UserProfile) {
  // Edicao operacional e permitida para gestor e agente de campo.
  if (profile !== 'gestor' && profile !== 'agente_campo') throw createHttpError(403, 'Perfil sem permissao para editar cadastros');
}

export function assertCanExport(profile: UserProfile) {
  // Exportacao fica restrita a perfis que analisam ou gerenciam os dados.
  if (profile !== 'gestor' && profile !== 'analista') throw createHttpError(403, 'Perfil sem permissao para exportar relatorios');
}

export function assertCanInactivate(profile: UserProfile) {
  // Inativacao muda o ciclo de vida do cadastro, entao segue a regra de edicao.
  if (profile !== 'gestor' && profile !== 'agente_campo') throw createHttpError(403, 'Perfil sem permissao para inativar cadastros');
}

function normalizeProfile(profile: string): UserProfile {
  // Aceita o alias curto usado em alguns testes/clientes antigos.
  if (profile === 'agente') return 'agente_campo';
  if (profile === 'gestor' || profile === 'analista' || profile === 'agente_campo') return profile;
  return 'agente_campo';
}
