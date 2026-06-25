const CAMPOS_DE_FORMULARIO =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="file"]), select, textarea';

// Define se o campo deve aparecer como preenchido ou vazio na identidade visual do formulário.
function campoEstaPreenchido(campo: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
  const valor = campo.value.trim();

  if (campo instanceof HTMLSelectElement) {
    return valor !== "" && valor !== "nao_informado" && valor !== "padrao";
  }

  return valor !== "";
}

export function aplicarEstadoVisualCampos(rootSelector: string) {
  // Aplica classes visuais nos campos de uma tela e devolve o cleanup para o useEffect.
  const root = document.querySelector(rootSelector);

  if (!root) {
    return () => undefined;
  }

  const campos = Array.from(
    root.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(CAMPOS_DE_FORMULARIO)
  );

  const atualizarCampo = (campo: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const preenchido = campoEstaPreenchido(campo);
    campo.classList.toggle("campo-preenchido", preenchido);
    campo.classList.toggle("campo-vazio", !preenchido);
  };

  const listeners = campos.map((campo) => {
    const listener = () => atualizarCampo(campo);
    atualizarCampo(campo);
    campo.addEventListener("input", listener);
    campo.addEventListener("change", listener);
    return { campo, listener };
  });

  return () => {
    listeners.forEach(({ campo, listener }) => {
      campo.removeEventListener("input", listener);
      campo.removeEventListener("change", listener);
      campo.classList.remove("campo-preenchido", "campo-vazio");
    });
  };
}
