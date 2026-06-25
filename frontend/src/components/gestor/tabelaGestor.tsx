type TabelaGestorProps = {
  children: React.ReactNode;
};

// Wrapper para listagens do gestor, mantendo a estrutura pronta para estilização.
export default function TabelaGestor({ children }: TabelaGestorProps) {
  return <section>{children}</section>;
}
