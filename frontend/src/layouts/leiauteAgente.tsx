type LeiauteAgenteProps = {
  children: React.ReactNode;
};

export default function LeiauteAgente({ children }: LeiauteAgenteProps) {
  return <div className="agente-page">{children}</div>;
}
