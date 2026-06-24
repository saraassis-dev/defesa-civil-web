type CabecalhoGestorProps = {
  titulo?: string;
};

// Cabeçalho básico para telas administrativas do gestor.
export default function CabecalhoGestor({ titulo }: CabecalhoGestorProps) {
  return (
    <header>
      {titulo ? <h1>{titulo}</h1> : null}
    </header>
  );
}
