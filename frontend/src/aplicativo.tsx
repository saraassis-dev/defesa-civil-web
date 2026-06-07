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

type Tela = "login" | "usuarios" | "detalhes";
type TelaAgente =
  | "login"
  | "visaoGeral"
  | "cadastroNovo"
  | "composicaoFamiliar"
  | "adicionarMembro"
  | "editarAnimal"
  | "editarMembro"
  | "fotos";

export default function App() {
  // Controle do fluxo principal por código digitado
  const [fluxoAtivo, setFluxoAtivo] = useState<"login" | "agente" | "gestor">("login");
  
  // Estados internos das sub-telas de cada fluxo
  const [tela, setTela] = useState<Tela>("login");
  const [telaAgente, setTelaAgente] = useState<TelaAgente>("login");
  
  // Estado que captura o código digitado na caixa de texto real (xxxxxxxxx)
  const [codigoAcesso, setCodigoAcesso] = useState("");

  // ===================== SUPER ESTADO DO CADASTRO (PRANCHETA) =====================
  const [cadastroDados, setCadastroDados] = useState({
    idProfessional: 1, 
    moradia: { status: "ativo", destinoEvacuacao: "", meioRecebimentoAlerta: "" },
    endereco: { rua: '', numero: '', bairro: '', complemento: '', cidade: 'Santo André', cep: '', referencia: '', coordenadas: null },
    construcao: { numeroPavimentos: "1", tipoConstrucao: "alvenaria", usoImovel: "residential", condicaoOcupacao: "proprio", tempoResidencia: "", grauRisco: "R1" },
    avaliacaoRisco: { observacoes: "", historicoOcorrencias: "", areaRisco: "" },
    responsavel: { nomeCompleto: "", dataNascimento: "", sexo: "nao_informado", renda: 0, escolaridade: "", nomeSocial: "", cpf: "", rg: "", telefone: "" },
    membros: [] as any[], 
    animais: [] as any[], 
    fotos: [] as any[]    
  });
  // ===============================================================================

  // AÇÃO DO BOTÃO ENTRAR: Atualiza dados de auditoria e muda a URL na barra de endereços
  const lidarComEntrada = () => {
    if (codigoAcesso === "100") {
      localStorage.setItem('user-profile', 'agente_campo');
      localStorage.setItem('profissional-id', '1'); // Agente Jorge
      
      // Muda a URL para /agente de forma limpa
      window.history.pushState({}, "", "/agente");
      
      setFluxoAtivo("agente");
      setTelaAgente("visaoGeral"); 
    } else if (codigoAcesso === "001") {
      localStorage.setItem('user-profile', 'gestor');
      localStorage.setItem('profissional-id', '2'); // Gestora Nayara
      
      // Muda a URL para /gestor de forma limpa
      window.history.pushState({}, "", "/gestor");
      
      setFluxoAtivo("gestor");
      setTela("usuarios"); 
    } else {
      alert("Código não reconhecido! Use '100' para Agente ou '001' para Gestor.");
    }
  };

  // ===================== RENDERIZAÇÃO CONDICIONAL DOS FLUXOS =====================

 // --- FLUXO DO AGENTE (TABLET) ---
  if (fluxoAtivo === "agente") {
    if (telaAgente === "visaoGeral") {
      return (
        <VisaoGeralAgente 
          onVoltar={() => { 
            window.history.pushState({}, "", "/"); 
            setFluxoAtivo("login"); 
            setTelaAgente("login"); 
            setCodigoAcesso(""); 
          }} 
          onNovoCadastro={() => setTelaAgente("cadastroNovo")} 
        />
      );
    }
    
    // ETAPA 1: Dados do Responsável e Endereço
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
    
    // ETAPA 2: Composição Familiar (Membros e Animais)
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
    
    // Sub-telas de Adicionar/Editar Moradores e Pets
    if (telaAgente === "adicionarMembro" || telaAgente === "editarMembro") {
      return (
        <EditarMembro 
          modo={telaAgente === "adicionar" ? "adicionar" : "editar"} 
          dados={cadastroDados}
          onAtualizarDados={(novosDados: any) => setCadastroDados((prev) => ({ ...prev, ...novosDados }))}
          onCancelar={() => setTelaAgente("composicaoFamiliar")} 
          onSalvar={() => setTelaAgente("composicaoFamiliar")} 
        />
      );
    }
    if (telaAgente === "editarAnimal") {
      return (
        <EditarAnimal 
          dados={cadastroDados}
          onAtualizarDados={(novosDados: any) => setCadastroDados((prev) => ({ ...prev, ...novosDados }))}
          onCancelar={() => setTelaAgente("composicaoFamiliar")} 
          onSalvar={() => setTelaAgente("composicaoFamiliar")} 
        />
      );
    }
    
    // ETAPA 3: Finalização com Fotos e envio para a API (POST)
    if (telaAgente === "fotos") {
      return (
        <Fotos 
          dados={cadastroDados}
          onVoltar={() => setTelaAgente("composicaoFamiliar")} 
          onConcluir={() => setTelaAgente("visaoGeral")} 
        />
      );
    }
  }

  // FLUXO DO GESTOR (DESKTOP)
  if (fluxoAtivo === "gestor") {
    if (tela === "usuarios") {
      return (
        <InformacoesUsuarios 
          onVoltar={() => { 
            window.history.pushState({}, "", "/"); // Limpa a URL ao sair
            setFluxoAtivo("login"); 
            setTela("login"); 
            setCodigoAcesso(""); // Limpa o campo de texto
          }} 
          onSelecionarUsuario={() => setTela("detalhes")} 
        />
      );
    }
    if (tela === "detalhes") {
      return <DetalhesCadastro onVoltar={() => setTela("usuarios")} />;
    }
  }

  // TELA DE ENTRADA UNIFICADA: Usa o componente do design real de vocês
  return (
    <TelaInicial 
      value={codigoAcesso}
      onChange={(e: any) => setCodigoAcesso(e.target.value)}
      onEntrar={lidarComEntrada} 
    />
  );
}