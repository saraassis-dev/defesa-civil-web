type BotaoProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

// Botão base para telas simples. Componentes mais específicos podem estilizar por classe no ponto de uso.
export default function Botao({ children, onClick, type = "button" }: BotaoProps) {
  return (
    <button type={type} onClick={onClick}>
      {children}
    </button>
  );
}
