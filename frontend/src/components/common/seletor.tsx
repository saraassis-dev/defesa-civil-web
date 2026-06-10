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
