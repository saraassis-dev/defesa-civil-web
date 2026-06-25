type AcoesInferioresAgenteProps = {
  children: React.ReactNode;
};

// Área reservada para ações de rodapé no fluxo do agente, como voltar, avançar e salvar.
export default function AcoesInferioresAgente({ children }: AcoesInferioresAgenteProps) {
  return <footer>{children}</footer>;
}
