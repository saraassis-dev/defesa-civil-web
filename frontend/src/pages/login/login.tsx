type LoginProps = {
  onEntrarGestor?: () => void;
};

// Tela de login mínima mantida para compatibilidade com fluxos antigos.
export default function Login({ onEntrarGestor }: LoginProps) {
  return (
    <main>
      <button type="button" onClick={onEntrarGestor}>
        Entrar
      </button>
    </main>
  );
}
