import { useState } from "react";
import DetalhesCadastro from "./pages/gestor/detalhesCadastro";
import InformacoesUsuarios from "./pages/gestor/informacoesUsuarios";
import TelaInicial from "./pages/gestor/telaInicial";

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
