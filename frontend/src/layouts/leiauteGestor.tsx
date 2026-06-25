type LeiauteGestorProps = {
  children: React.ReactNode;
};

// Layout raiz para telas administrativas do gestor.
export default function LeiauteGestor({ children }: LeiauteGestorProps) {
  return <div>{children}</div>;
}
