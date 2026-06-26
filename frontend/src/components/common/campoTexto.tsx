type CampoTextoProps = {
  id: string;
  label: string;
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
};

// Campo de texto controlado: recebe o valor de fora e devolve apenas a string digitada.
export default function CampoTexto({ id, label, value, placeholder, onChange }: CampoTextoProps) {
  return (
    <label htmlFor={id}>
      {label}
      <input id={id} value={value} placeholder={placeholder} onChange={(event) => onChange?.(event.target.value)} />
    </label>
  );
}
