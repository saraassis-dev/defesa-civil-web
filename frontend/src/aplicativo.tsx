import { useState } from "react";
import CadastroNovo from "./pages/agente/cadastroNovo";
import ComposicaoFamiliar from "./pages/agente/composicaoFamiliar";
import EditarAnimal from "./pages/agente/editarAnimal";
import EditarMembro from "./pages/agente/editarMembro";
import Fotos from "./pages/agente/fotos";
import IdentificacaoAgente from "./pages/agente/identificacaoAgente";
import TelaInicialAgente from "./pages/agente/telaInicialAgente";
import VisaoGeralAgente from "./pages/agente/visaoGeralAgente";
import DetalhesCadastro from "./pages/gestor/detalhesCadastro";
import InformacoesUsuarios from "./pages/gestor/informacoesUsuarios";
import TelaInicial from "./pages/gestor/telaInicial";

type Tela = "inicial" | "usuarios" | "detalhes";
type TelaAgente =
  | "inicial"
  | "identificacao"
  | "visaoGeral"
  | "cadastroNovo"
  | "composicaoFamiliar"
  | "adicionarMembro"
  | "editarAnimal"
  | "editarMembro"
  | "fotos";

export default function App() {
  // Fluxo provisorio do prototipo: troque este estado local por rotas reais e chamadas de API.
  const [tela, setTela] = useState<Tela>("inicial");
  const [telaAgente, setTelaAgente] = useState<TelaAgente>("inicial");

  if (window.location.pathname.startsWith("/agente")) {
    if (telaAgente === "identificacao") {
      return <IdentificacaoAgente onEntrar={() => setTelaAgente("visaoGeral")} />;
    }

    if (telaAgente === "visaoGeral") {
      return (
        <VisaoGeralAgente
          onVoltar={() => setTelaAgente("identificacao")}
          onNovoCadastro={() => setTelaAgente("cadastroNovo")}
        />
      );
    }

    if (telaAgente === "cadastroNovo") {
      return (
        <CadastroNovo
          onCancelar={() => setTelaAgente("visaoGeral")}
          onProximo={() => setTelaAgente("composicaoFamiliar")}
        />
      );
    }

    if (telaAgente === "composicaoFamiliar") {
      return (
        <ComposicaoFamiliar
          onVoltar={() => setTelaAgente("cadastroNovo")}
          onProximo={() => setTelaAgente("fotos")}
          onAdicionarMembro={() => setTelaAgente("adicionarMembro")}
          onEditarMembro={() => setTelaAgente("editarMembro")}
          onEditarAnimal={() => setTelaAgente("editarAnimal")}
        />
      );
    }

    if (telaAgente === "adicionarMembro") {
      return (
        <EditarMembro
          modo="adicionar"
          onCancelar={() => setTelaAgente("composicaoFamiliar")}
          onSalvar={() => setTelaAgente("composicaoFamiliar")}
        />
      );
    }

    if (telaAgente === "editarAnimal") {
      return (
        <EditarAnimal
          onCancelar={() => setTelaAgente("composicaoFamiliar")}
          onSalvar={() => setTelaAgente("composicaoFamiliar")}
        />
      );
    }

    if (telaAgente === "editarMembro") {
      return (
        <EditarMembro
          modo="editar"
          onCancelar={() => setTelaAgente("composicaoFamiliar")}
          onSalvar={() => setTelaAgente("composicaoFamiliar")}
        />
      );
    }

    if (telaAgente === "fotos") {
      return <Fotos onVoltar={() => setTelaAgente("composicaoFamiliar")} onConcluir={() => setTelaAgente("visaoGeral")} />;
    }

    return <TelaInicialAgente onEntrar={() => setTelaAgente("identificacao")} />;
  }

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
