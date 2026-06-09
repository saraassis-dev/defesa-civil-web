import { useEffect, useState } from "react";
import CadastroNovo from "./pages/agente/cadastroNovo";
import ComposicaoFamiliar from "./pages/agente/composicaoFamiliar";
import EditarAnimal from "./pages/agente/editarAnimal";
import EditarMembro from "./pages/agente/editarMembro";
import FilaOffline from "./pages/agente/filaOffline";
import Fotos from "./pages/agente/fotos";
import IdentificacaoAgente from "./pages/agente/identificacaoAgente";
import VisaoGeralAgente from "./pages/agente/visaoGeralAgente";
import DetalhesCadastro from "./pages/gestor/detalhesCadastro";
import InformacoesUsuarios from "./pages/gestor/informacoesUsuarios";
import TelaInicial from "./pages/gestor/telaInicial";
import { OfflineService } from "./services/offline.service";

type Tela = "login" | "usuarios" | "detalhes";

type TelaAgente =
  | "login"
  | "identificacaoAgente"
  | "visaoGeral"
  | "cadastroNovo"
  | "composicaoFamiliar"
  | "adicionarMembro"
  | "editarAnimal"
  | "editarMembro"
  | "fotos"
  | "filaOffline";

export default function App() {
  useEffect(() => {
    OfflineService.sincronizarFilaPendente();

    const lidarComRedeAtiva = () => {
      OfflineService.sincronizarFilaPendente();
    };

    window.addEventListener("online", lidarComRedeAtiva);

    return () => {
      window.removeEventListener("online", lidarComRedeAtiva);
    };
  }, []);

  const [fluxoAtivo, setFluxoAtivo] = useState<"login" | "agente" | "gestor">(
    () => {
      const perfilSalvo = localStorage.getItem("user-profile");

      if (perfilSalvo === "agente_campo") {
        return "agente";
      }

      if (perfilSalvo === "gestor") {
        return "gestor";
      }

      return "login";
    }
  );

  const [tela, setTela] = useState<Tela>("login");

  const [telaAgente, setTelaAgente] = useState<TelaAgente>(() => {
    const idProfissionalExistente = localStorage.getItem("profissional-id");
    const perfilSalvo = localStorage.getItem("user-profile");

    if (perfilSalvo === "agente_campo") {
      return idProfissionalExistente ? "visaoGeral" : "identificacaoAgente";
    }

    return "login";
  });

  const [codigoAcesso, setCodigoAcesso] = useState("");

  const [indiceAnimalEditando, setIndiceAnimalEditando] = useState<
    number | null
  >(null);

  const [cadastroDados, setCadastroDados] = useState({
    idProfissional: Number(localStorage.getItem("profissional-id")) || 1,

    moradia: {
      status: "ativo",
      destinoEvacuacao: "",
      meioRecebimentoAlerta: "",
    },

    endereco: {
      rua: "",
      numero: "",
      bairro: "",
      complemento: "",
      cidade: "Santo André",
      cep: "",
      referencia: "",
      coordenadas: null,
    },

    construcao: {
      numeroPavimentos: "1",
      tipoConstrucao: "alvenaria",
      usoImovel: "residencial",
      condicaoOcupacao: "proprio",
      tempoResidencia: "",
      grauRisco: "R1",
    },

    avaliacaoRisco: {
      observacoes: "",
      historicoOcorrencias: "",
      areaRisco: "",
    },

    responsavel: {
      nomeCompleto: "",
      dataNascimento: "",
      sexo: "nao_informado",
      renda: 0,
      escolaridade: "",
      nomeSocial: "",
      cpf: "",
      rg: "",
      telefone: "",
    },

    membros: [] as any[],
    animais: [] as any[],
    fotos: [] as any[],
  });

  const lidarComEntrada = () => {
    if (codigoAcesso === "100") {
      localStorage.setItem("user-profile", "agente_campo");
      setFluxoAtivo("agente");
      setTelaAgente("identificacaoAgente");
      return;
    }

    if (codigoAcesso === "001") {
      localStorage.setItem("user-profile", "gestor");
      localStorage.setItem("profissional-id", "2");
      window.history.pushState({}, "", "/gestor");
      setFluxoAtivo("gestor");
      setTela("usuarios");
      return;
    }

    alert("Código não reconhecido! Use '100' para Agente ou '001' para Gestor.");
  };

  if (fluxoAtivo === "agente") {
    if (telaAgente === "identificacaoAgente") {
      return <IdentificacaoAgente />;
    }

    if (telaAgente === "visaoGeral") {
      return (
        <VisaoGeralAgente
          onVoltar={() => {
            localStorage.removeItem("user-profile");
            localStorage.removeItem("profissional-id");
            localStorage.removeItem("profissional-nome");

            window.history.pushState({}, "", "/");

            setFluxoAtivo("login");
            setTelaAgente("login");
            setCodigoAcesso("");
            setIndiceAnimalEditando(null);
          }}
          onNovoCadastro={() => {
            setIndiceAnimalEditando(null);
            setTelaAgente("cadastroNovo");
          }}
          onFilaOffline={() => setTelaAgente("filaOffline")}
        />
      );
    }

    if (telaAgente === "filaOffline") {
      return <FilaOffline onVoltar={() => setTelaAgente("visaoGeral")} />;
    }

    if (telaAgente === "cadastroNovo") {
      return (
        <CadastroNovo
          dados={cadastroDados}
          onAtualizarDados={(novosDados: any) =>
            setCadastroDados((prev) => ({ ...prev, ...novosDados }))
          }
          onCancelar={() => setTelaAgente("visaoGeral")}
          onProximo={() => setTelaAgente("composicaoFamiliar")}
        />
      );
    }

    if (telaAgente === "composicaoFamiliar") {
      return (
        <ComposicaoFamiliar
          dados={cadastroDados}
          onAtualizarDados={(novosDados: any) =>
            setCadastroDados((prev) => ({ ...prev, ...novosDados }))
          }
          onVoltar={() => setTelaAgente("cadastroNovo")}
          onProximo={() => setTelaAgente("fotos")}
          onAdicionarMembro={() => setTelaAgente("adicionarMembro")}
          onEditarMembro={() => setTelaAgente("editarMembro")}
          onEditarAnimal={(indice?: number) => {
            setIndiceAnimalEditando(
              typeof indice === "number" ? indice : null
            );
            setTelaAgente("editarAnimal");
          }}
        />
      );
    }

    if (telaAgente === "adicionarMembro" || telaAgente === "editarMembro") {
      return (
        <EditarMembro
          modo={telaAgente === "adicionarMembro" ? "adicionar" : "editar"}
          onCancelar={() => setTelaAgente("composicaoFamiliar")}
          onSalvar={() => setTelaAgente("composicaoFamiliar")}
        />
      );
    }

    if (telaAgente === "editarAnimal") {
      const animalSelecionado =
        indiceAnimalEditando !== null
          ? cadastroDados.animais[indiceAnimalEditando]
          : null;

      return (
        <EditarAnimal
          dados={cadastroDados}
          animalEditando={animalSelecionado}
          indiceAnimalEditando={indiceAnimalEditando}
          onAtualizarDados={(novosDados: any) =>
            setCadastroDados((prev) => ({ ...prev, ...novosDados }))
          }
          onCancelar={() => {
            setIndiceAnimalEditando(null);
            setTelaAgente("composicaoFamiliar");
          }}
          onSalvar={() => {
            setIndiceAnimalEditando(null);
            setTelaAgente("composicaoFamiliar");
          }}
        />
      );
    }

    if (telaAgente === "fotos") {
      return (
        <Fotos
          dados={cadastroDados}
          onAtualizarDados={(novosDados: any) =>
            setCadastroDados((prev) => ({ ...prev, ...novosDados }))
          }
          onVoltar={() => setTelaAgente("composicaoFamiliar")}
          onConcluir={() => {
            setIndiceAnimalEditando(null);
            setTelaAgente("visaoGeral");
          }}
        />
      );
    }
  }

  if (fluxoAtivo === "gestor") {
    if (tela === "usuarios") {
      return (
        <InformacoesUsuarios
          onVoltar={() => {
            localStorage.removeItem("user-profile");
            localStorage.removeItem("profissional-id");

            window.history.pushState({}, "", "/");

            setFluxoAtivo("login");
            setTela("login");
            setCodigoAcesso("");
            setIndiceAnimalEditando(null);
          }}
          onSelecionarUsuario={() => setTela("detalhes")}
        />
      );
    }

    if (tela === "detalhes") {
      return <DetalhesCadastro onVoltar={() => setTela("usuarios")} />;
    }
  }

  return (
    <TelaInicial
      value={codigoAcesso}
      onChange={(e: any) => setCodigoAcesso(e.target.value)}
      onEntrar={lidarComEntrada}
    />
  );
}
