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
import HistoricoAlteracoes from "./pages/gestor/historicoAlteracoes";
import IdentificacaoGestor from "./pages/gestor/identificacaoGestor";
import InformacoesUsuarios from "./pages/gestor/informacoesUsuarios";
import TelaInicial from "./pages/gestor/telaInicial";
import api from "./services/api";
import { OfflineService } from "./services/offline.service";

type Tela = "login" | "identificacaoGestor" | "usuarios" | "arquivados" | "detalhes" | "historico" | "editarCadastro" | "editarFamilia" | "editarMembro" | "editarAnimal" | "editarFotos";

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

// O cadastro percorre várias telas e cada etapa atualiza apenas uma parte do objeto.
// Este merge preserva os blocos já preenchidos para evitar perda de dados entre etapas.
function mesclarCadastroDados(base: any, novosDados: any = {}) {
  return {
    ...base,
    ...novosDados,
    operador: {
      ...(base.operador ?? {}),
      ...(novosDados.operador ?? {}),
    },
    moradia: {
      ...(base.moradia ?? {}),
      ...(novosDados.moradia ?? {}),
    },
    endereco: {
      ...(base.endereco ?? {}),
      ...(novosDados.endereco ?? {}),
    },
    construcao: {
      ...(base.construcao ?? {}),
      ...(novosDados.construcao ?? {}),
    },
    avaliacaoRisco: {
      ...(base.avaliacaoRisco ?? {}),
      ...(novosDados.avaliacaoRisco ?? {}),
    },
    responsavel: {
      ...(base.responsavel ?? {}),
      ...(novosDados.responsavel ?? {}),
      vulnerabilidade: {
        ...(base.responsavel?.vulnerabilidade ?? {}),
        ...(novosDados.responsavel?.vulnerabilidade ?? {}),
      },
    },
    membros: Array.isArray(novosDados.membros) ? novosDados.membros : (base.membros ?? []),
    animais: Array.isArray(novosDados.animais) ? novosDados.animais : (base.animais ?? []),
    fotos: Array.isArray(novosDados.fotos) ? novosDados.fotos : (base.fotos ?? []),
  };
}

// Converte o agregado vindo da API para o mesmo formato usado pelo formulário.
// A base completa protege a edição contra campos nulos ou ausentes no banco.
function mapearFamiliaParaFormulario(familia: any, base: any) {
  const baseSegura = mesclarCadastroDados(criarCadastroVazio(), base);
  const familiaSegura = familia ?? {};
  const responsavel = familiaSegura.responsavel ?? {};
  const vulnerabilidade = responsavel.vulnerabilidade ?? {};
  const membros = Array.isArray(familiaSegura.membros) ? familiaSegura.membros : [];
  const animais = Array.isArray(familiaSegura.animais) ? familiaSegura.animais : [];
  const fotos = Array.isArray(familiaSegura.fotos) ? familiaSegura.fotos : [];

  return {
    ...baseSegura,
    idProfissional: familiaSegura.idProfissional ? Number(familiaSegura.idProfissional) : baseSegura.idProfissional,
    ...obterOperadorAuditoria(),
    operador: {
      nome: localStorage.getItem("operador-nome") ?? familiaSegura.operadorAtualizacaoNome ?? familiaSegura.operadorCadastroNome ?? "",
      cpf: localStorage.getItem("operador-cpf") ?? familiaSegura.operadorAtualizacaoCpf ?? familiaSegura.operadorCadastroCpf ?? "",
    },
    moradia: {
      ...baseSegura.moradia,
      ...(familiaSegura.moradia ?? {}),
    },
    endereco: {
      ...baseSegura.endereco,
      ...(familiaSegura.endereco ?? {}),
    },
    construcao: {
      ...baseSegura.construcao,
      ...(familiaSegura.construcao ?? {}),
    },
    avaliacaoRisco: {
      ...baseSegura.avaliacaoRisco,
      ...(familiaSegura.avaliacaoRisco ?? familiaSegura.avaliacao_risco ?? {}),
    },
    responsavel: {
      ...baseSegura.responsavel,
      ...responsavel,
      vulnerabilidade: {
        ...baseSegura.responsavel.vulnerabilidade,
        ...vulnerabilidade,
      },
    },
    membros: membros.map((membro: any) => ({
      ...membro,
      vulnerabilidade: {
        tipoMobilidade: "normal",
        tipoDeficiencia: "nenhuma",
        observacao: "",
        ...(membro.vulnerabilidade ?? {}),
      },
    })),
    animais: animais.map((animal: any) => ({
      ...animal,
      tipo: animal.tipo ?? animal.especie ?? "",
      fotos: Array.isArray(animal.fotos) ? animal.fotos : [],
    })),
    fotos: fotos.map((foto: any) => ({
      id: foto.id ?? `${Date.now()}-${Math.random()}`,
      tipo: foto.tipo ?? "outro",
      nomeArquivo: foto.nomeArquivo ?? "foto-anexada.png",
      url: foto.url,
      anexadaEm: foto.anexadaEm ?? new Date().toISOString(),
    })).filter((foto: any) => Boolean(foto.url)),
  };
}

// O operador identificado no login simples acompanha criação e alteração de cadastros.
function obterOperadorAuditoria() {
  return {
    operadorNome: localStorage.getItem("operador-nome") ?? "",
    operadorCpf: localStorage.getItem("operador-cpf") ?? "",
  };
}

// Estrutura inicial compartilhada por criação e edição de cadastro.
// Manter todos os blocos aqui evita telas em branco por acesso a campos indefinidos.
function criarCadastroVazio() {
  const operador = obterOperadorAuditoria();
  return {
    idProfissional: undefined,
    ...operador,
    operador: {
      nome: operador.operadorNome,
      cpf: operador.operadorCpf,
    },
    moradia: {
      status: "ativo",
      destinoEvacuacao: "",
      meioRecebimentoAlerta: "",
      possuiVeiculo: null as boolean | null,
    },
    endereco: {
      rua: "",
      numero: "",
      bairro: "",
      complemento: "",
      cidade: "",
      cep: "",
      estado: "",
      pais: "",
      referencia: "",
      coordenadas: null,
    },
    construcao: {
      numeroPavimentos: "1",
      tipoConstrucao: "",
      tipoConstrucaoOutro: "",
      usoImovel: "residencial",
      condicaoOcupacao: "",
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
      renda: "",
      escolaridade: "",
      statusVida: "ativo",
      nomeSocial: "",
      apelido: "",
      cpf: "",
      telefone: "",
      telefoneEmergencia: "",
      email: "",
      nis: "",
      corRaca: "nao_informado",
      estadoCivil: "outro",
      nomePai: "",
      nomeMae: "",
      vulnerabilidade: {
        tipoMobilidade: "normal",
        tipoDeficiencia: "nenhuma",
        observacao: "",
        gestante: false,
        periodoGestacional: "",
        lactante: false,
        periodoAmamentacao: "",
      },
    },
    membros: [] as any[],
    animais: [] as any[],
    fotos: [] as any[],
  };
}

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

  const [telaAgente, setTelaAgente] = useState<TelaAgente>(() => {
    const operadorIdentificado = localStorage.getItem("operador-nome") !== null || localStorage.getItem("operador-cpf") !== null;
    const perfilSalvo = localStorage.getItem("user-profile");

    if (perfilSalvo === "agente_campo") {
      return operadorIdentificado ? "visaoGeral" : "identificacaoAgente";
    }

    return "login";
  });

  const [tela, setTela] = useState<Tela>(() => {
    const operadorIdentificado = localStorage.getItem("operador-nome") !== null || localStorage.getItem("operador-cpf") !== null;
    const perfilSalvo = localStorage.getItem("user-profile");

    if (perfilSalvo === "gestor") {
      return operadorIdentificado ? "usuarios" : "identificacaoGestor";
    }

    return "login";
  });

  const [codigoAcesso, setCodigoAcesso] = useState("");
  const [cadastroGestorSelecionadoId, setCadastroGestorSelecionadoId] = useState<string | null>(null);
  const [origemDetalhesGestor, setOrigemDetalhesGestor] = useState<"usuarios" | "arquivados">("usuarios");

  const [indiceAnimalEditando, setIndiceAnimalEditando] = useState<number | null>(null);
  const [indiceMembroEditando, setIndiceMembroEditando] = useState<number | null>(null);
  const [salvarCadastroSolicitado, setSalvarCadastroSolicitado] = useState(0);

  const [cadastroDados, setCadastroDados] = useState({
    idProfissional: undefined as number | undefined,
    ...obterOperadorAuditoria(),

    moradia: {
      status: "ativo",
      destinoEvacuacao: "",
      meioRecebimentoAlerta: "",
      possuiVeiculo: null as boolean | null,
    },

    endereco: {
      rua: "",
      numero: "",
      bairro: "",
      complemento: "",
      cidade: "",
      cep: "",
      estado: "",
      pais: "",
      referencia: "",
      coordenadas: null,
    },

    construcao: {
      numeroPavimentos: "1",
      tipoConstrucao: "",
      tipoConstrucaoOutro: "",
      usoImovel: "residencial",
      condicaoOcupacao: "",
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
      renda: "",
      escolaridade: "",
      statusVida: "ativo",
      nomeSocial: "",
      apelido: "",
      cpf: "",
      telefone: "",
      telefoneEmergencia: "",
      email: "",
      nis: "",
      corRaca: "nao_informado",
      estadoCivil: "outro",
      nomePai: "",
      nomeMae: "",
      vulnerabilidade: {
        tipoMobilidade: "normal",
        tipoDeficiencia: "nenhuma",
        observacao: "",
        gestante: false,
        periodoGestacional: "",
        lactante: false,
        periodoAmamentacao: "",
      },
    },

    membros: [] as any[],
    animais: [] as any[],
    fotos: [] as any[],
  });

  useEffect(() => {
    const verificarGuardDeRotas = () => {
      const caminhoAtual = window.location.pathname;
      const perfilSalvo = localStorage.getItem("user-profile");

      if (caminhoAtual.includes("/gestor") && perfilSalvo === "agente_campo") {
        alert("Acesso negado! Seu perfil de Agente de Campo não possui permissões administrativas para acessar o painel do Gestor.");
        
        window.history.pushState({}, "", "/agente");
        setFluxoAtivo("agente");
        setTelaAgente("visaoGeral");
      }
    };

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
      setTela("identificacaoGestor");
      return;
    }

    alert("Código não reconhecido! Use '100' para Agente ou '001' para Gestor.");
  };

  const voltarParaCodigoAgente = () => {
    localStorage.removeItem("user-profile");
    window.history.pushState({}, "", "/");
    setFluxoAtivo("login");
    setTelaAgente("login");
    setCodigoAcesso("");
  };

  async function iniciarEdicaoGestor(id: string) {
    try {
      // A edição sempre começa buscando a versão mais recente do cadastro no backend.
      const resposta = await api.get(`/familias/${id}`);
      const familia = resposta.data?.familia ?? resposta.data?.data ?? resposta.data;
      if (!familia) throw new Error("Resposta sem dados da família.");
      setCadastroDados(mapearFamiliaParaFormulario(familia, criarCadastroVazio()));
      setCadastroGestorSelecionadoId(id);
      setIndiceAnimalEditando(null);
      setIndiceMembroEditando(null);
      setTela("editarCadastro");
    } catch (error) {
      console.error("Erro ao carregar cadastro para edição:", error);
      alert("Não foi possível carregar o cadastro para edição.");
    }
  }

  function solicitarSalvarCadastroAgente() {
    setSalvarCadastroSolicitado((valor) => valor + 1);
    setTelaAgente("fotos");
  }

  function solicitarSalvarCadastroGestor() {
    setSalvarCadastroSolicitado((valor) => valor + 1);
    setTela("editarFotos");
  }

  if (fluxoAtivo === "agente") {
    if (telaAgente === "identificacaoAgente") {
      return <IdentificacaoAgente onVoltar={voltarParaCodigoAgente} />;
    }

    if (telaAgente === "visaoGeral") {
      return (
        <VisaoGeralAgente
          onVoltar={() => {
            localStorage.removeItem("user-profile");
            localStorage.removeItem("profissional-id");
            localStorage.removeItem("profissional-nome");
            localStorage.removeItem("operador-nome");
            localStorage.removeItem("operador-cpf");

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
            
            setCadastroDados(criarCadastroVazio());

            setTelaAgente("cadastroNovo");
          }}
          onFilaOffline={() => setTelaAgente("filaOffline")}
        />
      );
    }

    if (telaAgente === "filaOffline") {
      return (
        <FilaOffline
          onVoltar={() => setTelaAgente("visaoGeral")}
          onNovoCadastro={() => {
            setIndiceAnimalEditando(null);
            setIndiceMembroEditando(null);
            setCadastroDados(criarCadastroVazio());
            setTelaAgente("cadastroNovo");
          }}
        />
      );
    }

    if (telaAgente === "cadastroNovo") {
      return (
        <CadastroNovo
          dados={cadastroDados}
          onAtualizarDados={(novosDados: any) =>
            setCadastroDados((prev) => mesclarCadastroDados(prev, novosDados))
          }
          onCancelar={() => setTelaAgente("visaoGeral")}
          onProximo={() => setTelaAgente("composicaoFamiliar")}
          onIrFotos={() => setTelaAgente("fotos")}
          onSalvarCadastro={solicitarSalvarCadastroAgente}
        />
      );
    }

    if (telaAgente === "composicaoFamiliar") {
      return (
        <ComposicaoFamiliar
          dados={cadastroDados}
          onAtualizarDados={(novosDados: any) =>
            setCadastroDados((prev) => mesclarCadastroDados(prev, novosDados))
          }
          onVoltar={() => setTelaAgente("cadastroNovo")}
          onCancelar={() => setTelaAgente("visaoGeral")}
          onProximo={() => setTelaAgente("fotos")}
          onSalvarCadastro={solicitarSalvarCadastroAgente}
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
            setCadastroDados((prev) => mesclarCadastroDados(prev, novosDados))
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
            setCadastroDados((prev) => mesclarCadastroDados(prev, novosDados))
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
            setCadastroDados((prev) => mesclarCadastroDados(prev, novosDados))
          }
          onVoltar={() => setTelaAgente("composicaoFamiliar")}
          onCancelar={() => setTelaAgente("visaoGeral")}
          onIrResidencia={() => setTelaAgente("cadastroNovo")}
          salvarSolicitado={salvarCadastroSolicitado}
          onSalvarSolicitadoProcessado={() => setSalvarCadastroSolicitado(0)}
          onConcluir={() => {
            setIndiceAnimalEditando(null);
            setIndiceMembroEditando(null);
            
            setCadastroDados(criarCadastroVazio());

            setTelaAgente("visaoGeral");
          }}
        />
      );
    }
  }

  if (fluxoAtivo === "gestor") {
    if (tela === "identificacaoGestor") {
      return (
        <IdentificacaoGestor
          onVoltar={() => {
            localStorage.removeItem("user-profile");
            localStorage.removeItem("profissional-id");
            localStorage.removeItem("profissional-nome");
            localStorage.removeItem("operador-nome");
            localStorage.removeItem("operador-cpf");
            window.history.pushState({}, "", "/");
            setFluxoAtivo("login");
            setTela("login");
            setCodigoAcesso("");
          }}
          onIdentificado={() => setTela("usuarios")}
        />
      );
    }

    if (tela === "usuarios") {
      return (
        <InformacoesUsuarios
          onVoltar={() => {
            localStorage.removeItem("user-profile");
            localStorage.removeItem("profissional-id");
            localStorage.removeItem("operador-nome");
            localStorage.removeItem("operador-cpf");

            window.history.pushState({}, "", "/");

            setFluxoAtivo("login");
            setTela("login");
            setCodigoAcesso("");
            setIndiceAnimalEditando(null);
            setIndiceMembroEditando(null);
          }}
          onSelecionarUsuario={(id) => {
            // Guarda o id real da família para carregar os detalhes pelo endpoint de consulta.
            setCadastroGestorSelecionadoId(id);
            setOrigemDetalhesGestor("usuarios");
            setTela("detalhes");
          }}
          onArquivados={() => setTela("arquivados")}
        />
      );
    }

    if (tela === "arquivados") {
      return (
        <InformacoesUsuarios
          apenasArquivados
          onVoltar={() => setTela("usuarios")}
          onArquivados={() => setTela("usuarios")}
          onSelecionarUsuario={(id) => {
            setCadastroGestorSelecionadoId(id);
            setOrigemDetalhesGestor("arquivados");
            setTela("detalhes");
          }}
        />
      );
    }

    if (tela === "detalhes") {
      return (
        <DetalhesCadastro
          cadastroId={cadastroGestorSelecionadoId}
          onVoltar={() => setTela(origemDetalhesGestor)}
          onEditar={(id) => iniciarEdicaoGestor(id)}
          onHistorico={() => setTela("historico")}
          onArquivado={() => setTela("usuarios")}
          onDesarquivado={() => setTela("usuarios")}
        />
      );
    }

    if (tela === "historico") {
      return (
        <HistoricoAlteracoes
          cadastroId={cadastroGestorSelecionadoId}
          onVoltar={() => setTela("detalhes")}
        />
      );
    }

    if (tela === "editarCadastro") {
      return (
        <CadastroNovo
          dados={cadastroDados}
          onAtualizarDados={(novosDados: any) =>
            setCadastroDados((prev) => mesclarCadastroDados(prev, novosDados))
          }
          onCancelar={() => setTela("detalhes")}
          onProximo={() => setTela("editarFamilia")}
          onIrFotos={() => setTela("editarFotos")}
          onSalvarCadastro={solicitarSalvarCadastroGestor}
        />
      );
    }

    if (tela === "editarFamilia") {
      return (
        <ComposicaoFamiliar
          dados={cadastroDados}
          onAtualizarDados={(novosDados: any) =>
            setCadastroDados((prev) => mesclarCadastroDados(prev, novosDados))
          }
          onVoltar={() => setTela("editarCadastro")}
          onCancelar={() => setTela("detalhes")}
          onProximo={() => setTela("editarFotos")}
          onSalvarCadastro={solicitarSalvarCadastroGestor}
          onAdicionarMembro={() => {
            setIndiceMembroEditando(null);
            setTela("editarMembro");
          }}
          onEditarMembro={(indice?: number) => {
            setIndiceMembroEditando(typeof indice === "number" ? indice : null);
            setTela("editarMembro");
          }}
          onEditarAnimal={(indice?: number) => {
            setIndiceAnimalEditando(typeof indice === "number" ? indice : null);
            setTela("editarAnimal");
          }}
        />
      );
    }

    if (tela === "editarMembro") {
      const membroSelecionado =
        indiceMembroEditando !== null
          ? cadastroDados.membros[indiceMembroEditando]
          : null;

      return (
        <EditarMembro
          modo={indiceMembroEditando === null ? "adicionar" : "editar"}
          dados={cadastroDados}
          membroEditando={membroSelecionado}
          indiceMembroEditando={indiceMembroEditando}
          onAtualizarDados={(novosDados: any) =>
            setCadastroDados((prev) => mesclarCadastroDados(prev, novosDados))
          }
          onCancelar={() => {
            setIndiceMembroEditando(null);
            setTela("editarFamilia");
          }}
          onSalvar={() => {
            setIndiceMembroEditando(null);
            setTela("editarFamilia");
          }}
        />
      );
    }

    if (tela === "editarAnimal") {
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
            setCadastroDados((prev) => mesclarCadastroDados(prev, novosDados))
          }
          onCancelar={() => {
            setIndiceAnimalEditando(null);
            setTela("editarFamilia");
          }}
          onSalvar={() => {
            setIndiceAnimalEditando(null);
            setTela("editarFamilia");
          }}
        />
      );
    }

    if (tela === "editarFotos") {
      return (
        <Fotos
          dados={cadastroDados}
          modo="editar"
          cadastroId={cadastroGestorSelecionadoId}
          onAtualizarDados={(novosDados: any) =>
            setCadastroDados((prev) => mesclarCadastroDados(prev, novosDados))
          }
          onVoltar={() => setTela("editarFamilia")}
          onCancelar={() => setTela("detalhes")}
          onIrResidencia={() => setTela("editarCadastro")}
          salvarSolicitado={salvarCadastroSolicitado}
          onSalvarSolicitadoProcessado={() => setSalvarCadastroSolicitado(0)}
          onConcluir={() => setTela("detalhes")}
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


