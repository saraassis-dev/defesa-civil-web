type CabecalhoProps = {
  titulo?: string;
  children?: React.ReactNode;
};

export default function Cabecalho({ titulo, children }: CabecalhoProps) {
  return (
    <header>
      {titulo ? <h1>{titulo}</h1> : null}
      {children}
    </header>
  );
}
