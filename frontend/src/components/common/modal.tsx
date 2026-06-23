type ModalProps = {
  aberto: boolean;
  children: React.ReactNode;
};

// Modal mínimo para conteúdo condicional. Quando fechado, não deixa marcação invisível na tela.
export default function Modal({ aberto, children }: ModalProps) {
  if (!aberto) {
    return null;
  }

  return <div role="dialog">{children}</div>;
}
