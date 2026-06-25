type CabecalhoAgenteProps = {
  titulo: string;
};

// Cabeçalho simples do agente para telas que precisam apenas de um título.
export default function CabecalhoAgente({ titulo }: CabecalhoAgenteProps) {
  return (
    <header>
      <h1>{titulo}</h1>
    </header>
  );
}
