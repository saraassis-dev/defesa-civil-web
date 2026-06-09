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

  // ===================== ESTADO ESSENCIAL PARA A PONTE DE GESTOR =====================
  const [usuarioSelecionado, setUsuarioSelecionado] = useState<any>(null);

  const [telaAgente, setTelaAgente] = useState<TelaAgente>(() => {
    const idProfissionalExistente = localStorage.getItem("profissional-id");
    const perfilSalvo = localStorage.getItem("user-profile");

    if (perfilSalvo === "agente_campo") {
      return idProfissionalExistente ? "visaoGeral" : "identificacaoAgente";
    }

    return "login";
  });

  const [codigoAcesso, setCodigoAcesso] = useState("");

  // ===================== ESTADOS DE EDICÃO DO FLUXO DO AGENTE =====================
  const [indiceAnimalEditando, setIndiceAnimalEditando] = useState<number | null>(null);
  const [indiceMembroEditando, setIndiceMembroEditando] = useState<number | null>(null);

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
      // ===================== NOVOS CAMPOS SOCIOECONÔMICOS INTEGRADOS (FIGMA) =====================
      apelido: "",
      profissao: "Estudante",      // Equivalente à Situação Ocupacional do Figma
      statusVida: "ativo",         // Mapeia o Status de Vida ("Vivo", "Falecido")
      email: "",
      telefoneEmergencia: "",
      nomeMae: "",
      nomePai: "",
      corRaca: "",                 // Mapeia o campo Raça ("Preto", "Pardo", etc.)
      nis: "",
      estadoCivil: "solteiro",
      possuiVeiculo: "nao"         // Mapeia o campo "Tem Veículo" do final do formulário
    },

    membros: [] as any[],
    animais: [] as any[],
    fotos: [] as any[],
  });

  // ===================== CORREÇÃO CENTRAL: IMPLEMENTAÇÃO DO GUARD DE ROTAS (TASK 1) =====================
  useEffect(() => {
    const verificarGuardDeRotas = () => {
      const caminhoAtual = window.location.pathname;
      const perfilSalvo = localStorage.getItem("user-profile");

      // Se a URL contiver '/gestor' mas o operador ativo for um Agente de Campo, bloqueia
      if (caminhoAtual.includes("/gestor") && perfilSalvo === "agente_campo") {
        alert("Acesso negado! Seu perfil de Agente de Campo não possui permissões administrativas para acessar o painel do Gestor.");
        
        // Corrige e limpa o histórico forçando o navegador de volta ao escopo do agente
        window.history.pushState({}, "", "/agente");
        setFluxoAtivo("agente");
        setTelaAgente("visaoGeral");
      }
    };

    // Executa na montagem da tela e monitora cliques em botões de avançar/voltar do navegador
    verificarGuardDeRotas();
    window.addEventListener("popstate", verificarGuardDeRotas);

    return () => {
      window.removeEventListener("popstate", verificarGuardDeRotas);
    };
  }, [fluxoAtivo, telaAgente]);

  const lidarComEntrada = () => {
    if (codigoAcesso === "100") {
      localStorage.setItem("user-profile", "agente_campo");
      window.history.pushState({}, "", "/agente");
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
            setIndiceMembroEditando(null);
          }}
          onNovoCadastro={() => {
            setIndiceAnimalEditando(null);
            setIndiceMembroEditando(null);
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
          onAdicionarMembro={() => {
            setIndiceMembroEditando(null);
            setTelaAgente("adicionarMembro");
          }}
          onEditarMembro={(indice?: number) => {
            setIndiceMembroEditando(typeof indice === "number" ? indice : null);
            setTelaAgente("editarMembro");
          }}
          onEditarAnimal={(indice?: number) => {
            setIndiceAnimalEditando(typeof indice === "number" ? indice : null);
            setTelaAgente("editarAnimal");
          }}
        />
      );
    }

    if (telaAgente === "adicionarMembro" || telaAgente === "editarMembro") {
      const membroSelecionado =
        indiceMembroEditando !== null
          ? cadastroDados.membros[indiceMembroEditando]
          : null;

      return (
        <EditarMembro
          modo={telaAgente === "adicionarMembro" ? "adicionar" : "editar"}
          dados={cadastroDados}
          membroEditando={membroSelecionado}
          indiceMembroEditando={indiceMembroEditando}
          onAtualizarDados={(novosDados: any) =>
            setCadastroDados((prev) => ({ ...prev, ...novosDados }))
          }
          onCancelar={() => {
            setIndiceMembroEditando(null);
            setTelaAgente("composicaoFamiliar");
          }}
          onSalvar={() => {
            setIndiceMembroEditando(null);
            setTelaAgente("composicaoFamiliar");
          }}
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
            setIndiceMembroEditando(null);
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
            setIndiceMembroEditando(null);
            setUsuarioSelecionado(null);
          }}
          onSelecionarUsuario={(usuarioCompleto) => {
            setUsuarioSelecionado(usuarioCompleto);
            setTela("detalhes");
          }}
        />
      );
    }

    if (tela === "detalhes") {
      return (
        <DetalhesCadastro
          usuario={usuarioSelecionado}
          onVoltar={() => {
            setUsuarioSelecionado(null);
            setTela("usuarios");
          }}
        />
      );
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