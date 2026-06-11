type BotaoProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

export default function Botao({ children, onClick, type = "button" }: BotaoProps) {
  return (
    <button type={type} onClick={onClick}>
      {children}
    </button>
  );
}
