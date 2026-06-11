type CabecalhoGestorProps = {
  titulo?: string;
};

export default function CabecalhoGestor({ titulo }: CabecalhoGestorProps) {
  return (
    <header>
      {titulo ? <h1>{titulo}</h1> : null}
    </header>
  );
}
