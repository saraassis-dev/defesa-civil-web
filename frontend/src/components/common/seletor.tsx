type OpcaoSeletor = {
  label: string;
  value: string;
};

type SeletorProps = {
  id: string;
  label: string;
  value?: string;
  opcoes: OpcaoSeletor[];
  onChange?: (value: string) => void;
};

// Select controlado usado quando a tela precisa trabalhar só com o value da opção escolhida.
export default function Seletor({ id, label, value, opcoes, onChange }: SeletorProps) {
  return (
    <label htmlFor={id}>
      {label}
      <select id={id} value={value} onChange={(event) => onChange?.(event.target.value)}>
        {opcoes.map((opcao) => (
          <option key={opcao.value} value={opcao.value}>
            {opcao.label}
          </option>
        ))}
      </select>
    </label>
  );
}
