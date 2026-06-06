import { useState } from "react";
import DetalhesCadastro from "./pages/DetalhesCadastro";
import InformacoesUsuarios from "./pages/InformacoesUsuarios";
import TelaInicial from "./pages/TelaInicial";

type Tela = "inicial" | "usuarios" | "detalhes";

export default function App() {
  // Fluxo provisório sem roteador: ao conectar o backend, o ideal é trocar isso por rotas reais.
  const [tela, setTela] = useState<Tela>("inicial");

  if (tela === "usuarios") {
    return (
      <InformacoesUsuarios
        onVoltar={() => setTela("inicial")}
        onSelecionarUsuario={() => setTela("detalhes")}
      />
    );
  }

  if (tela === "detalhes") {
    return <DetalhesCadastro onVoltar={() => setTela("usuarios")} />;
  }

  return <TelaInicial onEntrar={() => setTela("usuarios")} />;
}
