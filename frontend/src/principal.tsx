import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./aplicativo";
import "./styles/estilosGlobais.css";
import "./styles/responsividade.css";

// Ponto de entrada do React: monta a aplicação dentro da div #root do index.html.
createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
