type CabecalhoAgenteProps = {
  titulo: string;
};

export default function CabecalhoAgente({ titulo }: CabecalhoAgenteProps) {
  return (
    <header>
      <h1>{titulo}</h1>
    </header>
  );
}
