type SecaoFormularioAgenteProps = {
  titulo: string;
  children: React.ReactNode;
};

// Agrupa campos relacionados dentro dos formulários do agente.
export default function SecaoFormularioAgente({ titulo, children }: SecaoFormularioAgenteProps) {
  return (
    <section>
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}
