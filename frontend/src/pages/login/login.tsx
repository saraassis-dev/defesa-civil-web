type LoginProps = {
  onEntrarGestor?: () => void;
};

export default function Login({ onEntrarGestor }: LoginProps) {
  return (
    <main>
      <button type="button" onClick={onEntrarGestor}>
        Entrar
      </button>
    </main>
  );
}
