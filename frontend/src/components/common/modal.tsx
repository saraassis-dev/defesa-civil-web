type ModalProps = {
  aberto: boolean;
  children: React.ReactNode;
};

export default function Modal({ aberto, children }: ModalProps) {
  if (!aberto) {
    return null;
  }

  return <div role="dialog">{children}</div>;
}
