import React from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedProfile: 'gestor' | 'analista' | 'agente_campo';
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedProfile }) => {
  // Pega o perfil atual salvo no navegador (o mesmo que a API usa)
  const perfilAtual = localStorage.getItem('user-profile') || 'agente_campo';

  // Se o perfil do usuário não for o permitido para essa tela, redireciona ele
  if (perfilAtual !== allowedProfile) {
    // Se ele tentar ir pro gestor mas for agente, manda pra rota do agente
    return <Navigate to={perfilAtual === 'agente_campo' ? '/agente' : '/gestor'} replace />;
  }

  // Se estiver tudo certo, deixa o usuário ver a tela de boa
  return <>{children}</>;
};