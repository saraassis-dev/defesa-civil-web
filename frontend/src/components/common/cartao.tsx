type CartaoProps = {
  children: React.ReactNode;
  className?: string;
};

// Wrapper sem regra de negócio; serve para padronizar blocos quando a tela precisar de um cartão.
export default function Cartao({ children, className }: CartaoProps) {
  return <section className={className}>{children}</section>;
}
