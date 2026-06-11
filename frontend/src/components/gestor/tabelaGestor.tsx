type TabelaGestorProps = {
  children: React.ReactNode;
};

export default function TabelaGestor({ children }: TabelaGestorProps) {
  return <section>{children}</section>;
}
