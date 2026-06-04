type CartaoProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Cartao({ children, className }: CartaoProps) {
  return <section className={className}>{children}</section>;
}
