type CabecalhoProps = {
  titulo?: string;
  children?: React.ReactNode;
};

// Cabeçalho genérico para telas que ainda não usam um header específico de agente ou gestor.
export default function Cabecalho({ titulo, children }: CabecalhoProps) {
  return (
    <header>
      {titulo ? <h1>{titulo}</h1> : null}
      {children}
    </header>
  );
}
