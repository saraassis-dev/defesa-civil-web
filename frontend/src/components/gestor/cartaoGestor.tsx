type CartaoGestorProps = {
  children: React.ReactNode;
};

// Container sem regra de negócio para blocos de informação do gestor.
export default function CartaoGestor({ children }: CartaoGestorProps) {
  return <section>{children}</section>;
}
