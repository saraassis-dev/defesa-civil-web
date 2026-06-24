import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./aplicativo";
import "./styles/estilosGlobais.css";
import "./styles/responsividade.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
