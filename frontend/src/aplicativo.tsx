import { useState, useEffect } from "react";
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
import api from "./services/api"; // Importação do Axios para comunicar com o backend
import { OfflineService } from "./services/offline.service"; // Serviço offline importado do frontend

type Tela = "login" | "usuarios" | "detalhes";
type TelaAgente =
  | "login"
  | "identificacaoAgente" // Nova tela adicionada para seguir o fluxo do Figma
  | "visaoGeral"
  | "cadastroNovo"
  | "composicaoFamiliar"
  | "adicionarMembro"
  | "editarAnimal"
  | "editarMembro"
  | "fotos";

export default function App() {
  // ===================== MONITOR DE REDE (FILA OFFLINE AUTOMÁTICA) =====================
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
  // =====================================================================================

  // Estado inteligente: detecta o fluxo se o usuário já estiver logado
  const [fluxoAtivo, setFluxoAtivo] = useState<"login" | "agente" | "gestor">(() => {
    const perfilSalvo = localStorage.getItem('user-profile');
    if (perfilSalvo === 'agente_campo') return 'agente';
    if (perfilSalvo === 'gestor') return 'gestor';
    return 'login';
  });

  const [tela, setTela] = useState<Tela>("login");

  // Estado inteligente: se o id do profissional já existe no LocalStorage, abre direto a visão geral
  const [telaAgente, setTelaAgente] = useState<TelaAgente>(() => {
    const idProfissionalExistente = localStorage.getItem('profissional-id');
    const perfilSalvo = localStorage.getItem('user-profile');

    if (perfilSalvo === 'agente_campo') {
      return idProfissionalExistente ? "visaoGeral" : "identificacaoAgente";
    }
    return "login";
  });

  const [codigoAcesso, setCodigoAcesso] = useState("");

  // ===================== SUPER ESTADO DO CADASTRO (PRANCHETA) =====================
  const [cadastroDados, setCadastroDados] = useState({
    idProfissional: Number(localStorage.getItem('profissional-id')) || 1,
    moradia: { status: "ativo", destinoEvacuacao: "", meioRecebimentoAlerta: "" },
    endereco: { rua: '', numero: '', bairro: '', complemento: '', cidade: 'Santo André', cep: '', referencia: '', coordenadas: null },
    construcao: { numeroPavimentos: "1", tipoConstrucao: "alvenaria", usoImovel: "residencial", condicaoOcupacao: "proprio", tempoResidencia: "", grauRisco: "R1" },
    avaliacaoRisco: { observacoes: "", historicoOcorrencias: "", areaRisco: "" },
    responsavel: { nomeCompleto: "", dataNascimento: "", sexo: "nao_informado", renda: 0, escolaridade: "", nomeSocial: "", cpf: "", rg: "", telefone: "" },
    membros: [] as any[],
    animais: [] as any[],
    fotos: [] as any[]
  });
  // ===============================================================================

  const lidarComEntrada = () => {
    if (codigoAcesso === "100") {
      localStorage.setItem('user-profile', 'agente_campo');
      setFluxoAtivo("agente");
      setTelaAgente("identificacaoAgente");
    } else if (codigoAcesso === "001") {
      localStorage.setItem('user-profile', 'gestor');
      localStorage.setItem('profissional-id', '2');
      window.history.pushState({}, "", "/gestor");
      setFluxoAtivo("gestor");
      setTela("usuarios");
    } else {
      alert("Código não reconhecido! Use '100' para Agente ou '001' para Gestor.");
    }
  };

  // --- FLUXO DO AGENTE (TABLET) ---
  if (fluxoAtivo === "agente") {

    if (telaAgente === "identificacaoAgente") {
      return (
        <IdentificacaoAgente />
      );
    }

    if (telaAgente === "visaoGeral") {
      return (
        <VisaoGeralAgente
          onVoltar={() => {
            // Limpa as credenciais locais para permitir novos testes do início
            localStorage.removeItem('user-profile');
            localStorage.removeItem('profissional-id');
            localStorage.removeItem('profissional-nome');

            window.history.pushState({}, "", "/");
            setFluxoAtivo("login");
            setTelaAgente("login");
            setCodigoAcesso("");
          }}
          onNovoCadastro={() => setTelaAgente("cadastroNovo")}
        />
      );
    }

    if (telaAgente === "cadastroNovo") {
      return (
        <CadastroNovo
          dados={cadastroDados}
          onAtualizarDados={(novosDados: any) => setCadastroDados((prev) => ({ ...prev, ...novosDados }))}
          onCancelar={() => setTelaAgente("visaoGeral")}
          onProximo={() => setTelaAgente("composicaoFamiliar")}
        />
      );
    }

    if (telaAgente === "composicaoFamiliar") {
      return (
        <ComposicaoFamiliar
          dados={cadastroDados}
          onAtualizarDados={(novosDados: any) => setCadastroDados((prev) => ({ ...prev, ...novosDados }))}
          onVoltar={() => setTelaAgente("cadastroNovo")}
          onProximo={() => setTelaAgente("fotos")}
          onAdicionarMembro={() => setTelaAgente("adicionarMembro")}
          onEditarMembro={() => setTelaAgente("editarMembro")}
          onEditarAnimal={() => setTelaAgente("editarAnimal")}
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
      return (
        <EditarAnimal
          onCancelar={() => setTelaAgente("composicaoFamiliar")}
          onSalvar={() => setTelaAgente("composicaoFamiliar")}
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
      onConcluir={() => setTelaAgente("visaoGeral")}
    />
  );
} }

  // FLUXO DO GESTOR (DESKTOP)
  if (fluxoAtivo === "gestor") {
    if (tela === "usuarios") {
      return (
        <InformacoesUsuarios
          onVoltar={() => {
            localStorage.removeItem('user-profile');
            localStorage.removeItem('profissional-id');
            window.history.pushState({}, "", "/");
            setFluxoAtivo("login");
            setTela("login");
            setCodigoAcesso("");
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