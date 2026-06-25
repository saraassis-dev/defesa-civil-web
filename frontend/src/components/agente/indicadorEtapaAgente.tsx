type IndicadorEtapaAgenteProps = {
  etapaAtual: number;
  totalEtapas: number;
};

// Mostra em qual etapa do cadastro o agente está.
export default function IndicadorEtapaAgente({ etapaAtual, totalEtapas }: IndicadorEtapaAgenteProps) {
  return <span>{`Etapa ${etapaAtual} de ${totalEtapas}`}</span>;
}
