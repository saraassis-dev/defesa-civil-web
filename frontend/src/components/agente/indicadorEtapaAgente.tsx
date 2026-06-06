type IndicadorEtapaAgenteProps = {
  etapaAtual: number;
  totalEtapas: number;
};

export default function IndicadorEtapaAgente({ etapaAtual, totalEtapas }: IndicadorEtapaAgenteProps) {
  return <span>{`Etapa ${etapaAtual} de ${totalEtapas}`}</span>;
}
