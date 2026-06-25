type LeiauteAgenteProps = {
  children: React.ReactNode;
};

// Layout raiz para telas do agente. Hoje é simples, mas centraliza a classe base do fluxo.
export default function LeiauteAgente({ children }: LeiauteAgenteProps) {
  return <div className="agente-page">{children}</div>;
}
