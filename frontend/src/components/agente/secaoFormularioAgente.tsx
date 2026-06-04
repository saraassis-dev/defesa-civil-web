type SecaoFormularioAgenteProps = {
  titulo: string;
  children: React.ReactNode;
};

export default function SecaoFormularioAgente({ titulo, children }: SecaoFormularioAgenteProps) {
  return (
    <section>
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}
