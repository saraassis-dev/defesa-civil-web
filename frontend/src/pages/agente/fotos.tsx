import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { aplicarEstadoVisualCampos } from "../../helpers/camposVisuais.helper";
import { dataNascimentoParaISO, dataNascimentoValida, formatarCep, formatarTelefone, limparCpf, moedaRealValida, normalizarMoedaRealParaNumero } from "../../helpers/mascaras.helper";
import { normalizarTextoCapitalizado } from "../../helpers/texto.helper";
import api from "../../services/api";
import { OfflineService } from "../../services/offline.service";
import "../../styles/fotos.css";
import logoSecundaria from "../../../../assets/logosecundaria.svg";

type FotosProps = {
  dados: any;
  modo?: "criar" | "editar";
  cadastroId?: string | null;
  onAtualizarDados?: (novosDados: any) => void;
  onVoltar?: () => void;
  onCancelar?: () => void;
  onIrResidencia?: () => void;
  salvarSolicitado?: number;
  onSalvarSolicitadoProcessado?: () => void;
  onConcluir?: () => void;
};

type TipoFoto = "fachada" | "entorno" | "interior" | "sinal_risco" | "outro";

type FotoLocal = {
  id: string;
  tipo: TipoFoto;
  nomeArquivo: string;
  url: string;
  anexadaEm: string;
};

type FeedbackFotos = {
  tipo: "erro" | "sucesso" | "info";
  texto: string;
};

const tiposFoto: { label: string; value: TipoFoto }[] = [
  { label: "Fachada", value: "fachada" },
  { label: "Entorno", value: "entorno" },
  { label: "Interior", value: "interior" },
  { label: "Sinal de risco", value: "sinal_risco" },
  { label: "Outro", value: "outro" },
];

const formatosPermitidos = ["image/jpeg", "image/png"];

const sinaisRisco = [
  "Deslizamento",
  "Inundação",
  "Alagamento",
  "Enxurrada",
  "Incêndio",
  "Tecnológico",
];

// Cabeçalho reutilizado nas etapas do cadastro do agente.
function LogoTopo() {
  return (
    <div className="visao-agente-logo-container">
      <img
        className="visao-agente-logo-nova"
        src={logoSecundaria}
        alt="Logo GeoRisco"
      />
    </div>
  );
}

function arquivoParaDataUrl(arquivo: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();

    leitor.onload = () => resolve(String(leitor.result));
    leitor.onerror = () => reject(new Error("Não foi possível ler a imagem."));

    leitor.readAsDataURL(arquivo);
  });
}

function gerarIdFoto() {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()}`;
}

function normalizarFotosIniciais(fotosRecebidas: any[] = []): FotoLocal[] {
  // Fotos podem vir do backend ou da fila offline; aqui deixamos todas no mesmo formato da tela.
  return fotosRecebidas.map((foto) => ({
    id: foto.id ?? gerarIdFoto(),
    tipo: foto.tipo ?? "outro",
    nomeArquivo: foto.nomeArquivo ?? "foto-anexada.png",
    url: foto.url,
    anexadaEm: foto.anexadaEm ?? new Date().toISOString(),
  }));
}

function obterMensagemErroCadastro(erro: any) {
  // Quando o backend retorna detalhes de validação, mostramos tudo para orientar a correção do cadastro.
  const detalhes = erro?.response?.data?.detalhes;
  if (Array.isArray(detalhes) && detalhes.length > 0) {
    return detalhes.join("\n");
  }

  return erro?.response?.data?.erro || "Dados inválidos para cadastro.";
}

function obterOperadorAuditoria() {
  const operadorNome = localStorage.getItem("operador-nome") ?? "";
  const operadorCpf = localStorage.getItem("operador-cpf") ?? "";
  return {
    operadorNome,
    operadorCpf,
    operador: {
      nome: operadorNome,
      cpf: operadorCpf,
    },
  };
}

function validarCamposObrigatoriosCadastro(dados: any) {
  // A navegação entre etapas é livre; a exigência dos campos acontece somente no salvamento final.
  const camposFaltando: string[] = [];

  if (!dados.endereco?.coordenadas) camposFaltando.push("sincronizar ou inserir manualmente o GPS");
  if (!dados.endereco?.bairro?.trim()) camposFaltando.push("bairro/região");
  if (!dados.construcao?.tipoConstrucao) camposFaltando.push("tipo de construção");
  if (!dados.responsavel?.nomeCompleto?.trim()) camposFaltando.push("nome completo do chefe de família");
  if (!dados.responsavel?.dataNascimento) camposFaltando.push("data de nascimento");
  if (!dados.responsavel?.telefone?.trim()) camposFaltando.push("telefone do chefe de família");
  if (!dados.responsavel?.sexo) camposFaltando.push("gênero");

  return camposFaltando;
}

function validarFormatosCadastro(dados: any) {
  const erros: string[] = [];
  const endereco = dados.endereco ?? {};
  const responsavel = dados.responsavel ?? {};

  if (preenchido(endereco.estado) && !/^[A-Z]{2}$/.test(String(endereco.estado).trim())) {
    erros.push("Estado deve usar sigla com 2 letras maiúsculas. Exemplo: SP.");
  }

  if (preenchido(endereco.cep) && !/^\d{5}-\d{3}$/.test(formatarCep(String(endereco.cep)))) {
    erros.push("CEP deve seguir o formato 00000-000.");
  }

  if (preenchido(responsavel.cpf) && limparCpf(String(responsavel.cpf)).length !== 11) {
    erros.push("CPF deve seguir o formato 000.000.000-00.");
  }

  if (preenchido(responsavel.dataNascimento) && !dataNascimentoValida(String(responsavel.dataNascimento))) {
    erros.push("Data de nascimento deve seguir o formato dd/mm/aaaa.");
  }

  if (preenchido(responsavel.telefone) && !/^\(\d{2}\) \d{5}-\d{4}$/.test(formatarTelefone(String(responsavel.telefone)))) {
    erros.push("Telefone deve seguir o formato (00) 00000-0000.");
  }

  if (preenchido(responsavel.telefoneEmergencia) && !/^\(\d{2}\) \d{5}-\d{4}$/.test(formatarTelefone(String(responsavel.telefoneEmergencia)))) {
    erros.push("Telefone de emergência deve seguir o formato (00) 00000-0000.");
  }

  if (preenchido(responsavel.email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(responsavel.email).trim())) {
    erros.push("Email deve seguir o formato nome@email.com.");
  }

  if (preenchido(responsavel.renda) && !moedaRealValida(responsavel.renda)) {
    erros.push("Renda bruta mensal deve seguir o formato de real. Exemplo: R$ 1.200,00.");
  }

  (dados.membros ?? []).forEach((membro: any, index: number) => {
    if (preenchido(membro.renda) && !moedaRealValida(membro.renda)) {
      erros.push(`Renda do membro ${index + 1} deve seguir o formato de real. Exemplo: R$ 1.200,00.`);
    }

    if (preenchido(membro.cpf) && limparCpf(String(membro.cpf)).length !== 11) {
      erros.push(`CPF do membro ${index + 1} deve seguir o formato 000.000.000-00.`);
    }

    if (preenchido(membro.dataNascimento) && !dataNascimentoValida(String(membro.dataNascimento))) {
      erros.push(`Data de nascimento do membro ${index + 1} deve seguir o formato dd/mm/aaaa.`);
    }
  });

  return erros;
}

function preenchido(valor: unknown) {
  return String(valor ?? "").trim().length > 0;
}

function normalizarRendaParaBanco(valor: unknown) {
  return normalizarMoedaRealParaNumero(valor);
}

function normalizarTextoOpcional(valor: unknown) {
  const texto = normalizarTextoCapitalizado(valor);
  return texto || null;
}

function normalizarCadastroParaEnvio(dados: any) {
  // Antes de enviar ao backend, textos são padronizados e valores vazios viram null quando o banco espera ausência.
  return {
    ...dados,
    endereco: {
      ...(dados.endereco ?? {}),
      rua: normalizarTextoOpcional(dados.endereco?.rua) || "",
      bairro: normalizarTextoCapitalizado(dados.endereco?.bairro),
      complemento: normalizarTextoOpcional(dados.endereco?.complemento),
      cidade: normalizarTextoOpcional(dados.endereco?.cidade) || "",
      pais: normalizarTextoOpcional(dados.endereco?.pais) || "",
      referencia: normalizarTextoOpcional(dados.endereco?.referencia),
      cep: formatarCep(String(dados.endereco?.cep ?? "")),
    },
    construcao: {
      ...(dados.construcao ?? {}),
      tempoResidencia: normalizarTextoOpcional(dados.construcao?.tempoResidencia),
      tipoConstrucaoOutro: dados.construcao?.tipoConstrucao === "outro"
        ? normalizarTextoOpcional(dados.construcao?.tipoConstrucaoOutro)
        : null,
    },
    responsavel: {
      ...(dados.responsavel ?? {}),
      nomeCompleto: normalizarTextoCapitalizado(dados.responsavel?.nomeCompleto),
      nomeSocial: normalizarTextoOpcional(dados.responsavel?.nomeSocial),
      apelido: normalizarTextoOpcional(dados.responsavel?.apelido),
      cpf: limparCpf(String(dados.responsavel?.cpf ?? "")) || null,
      dataNascimento: dataNascimentoParaISO(String(dados.responsavel?.dataNascimento ?? "")),
      telefone: formatarTelefone(String(dados.responsavel?.telefone ?? "")),
      telefoneEmergencia: formatarTelefone(String(dados.responsavel?.telefoneEmergencia ?? "")),
      renda: normalizarRendaParaBanco(dados.responsavel?.renda),
      nomePai: normalizarTextoOpcional(dados.responsavel?.nomePai),
      nomeMae: normalizarTextoOpcional(dados.responsavel?.nomeMae),
      vulnerabilidade: {
        ...(dados.responsavel?.vulnerabilidade ?? {}),
        periodoGestacional: normalizarTextoOpcional(dados.responsavel?.vulnerabilidade?.periodoGestacional),
        periodoAmamentacao: normalizarTextoOpcional(dados.responsavel?.vulnerabilidade?.periodoAmamentacao),
        observacao: normalizarTextoOpcional(dados.responsavel?.vulnerabilidade?.observacao),
      },
    },
    membros: (dados.membros ?? []).map((membro: any) => ({
      ...membro,
      nomeCompleto: normalizarTextoCapitalizado(membro.nomeCompleto),
      nomeSocial: normalizarTextoOpcional(membro.nomeSocial),
      apelido: normalizarTextoOpcional(membro.apelido),
      parentescoOutro: membro.parentesco === "outro_parente" ? normalizarTextoOpcional(membro.parentescoOutro) : null,
      cpf: limparCpf(String(membro.cpf ?? "")) || null,
      dataNascimento: dataNascimentoParaISO(String(membro.dataNascimento ?? "")),
      renda: normalizarRendaParaBanco(membro.renda),
      vulnerabilidade: {
        ...(membro.vulnerabilidade ?? {}),
        observacao: normalizarTextoOpcional(membro.vulnerabilidade?.observacao),
      },
    })),
    animais: (dados.animais ?? []).map((animal: any) => ({
      ...animal,
      observacoes: normalizarTextoOpcional(animal.observacoes),
    })),
  };
}

export default function Fotos({
  dados,
  modo = "criar",
  cadastroId,
  onAtualizarDados,
  onVoltar,
  onCancelar,
  onIrResidencia,
  salvarSolicitado = 0,
  onSalvarSolicitadoProcessado,
  onConcluir,
}: FotosProps) {
  const inputCameraRef = useRef<HTMLInputElement>(null);
  const inputGaleriaRef = useRef<HTMLInputElement>(null);
  const videoCameraRef = useRef<HTMLVideoElement>(null);
  const streamCameraRef = useRef<MediaStream | null>(null);

  const [enviando, setEnviando] = useState(false);
  const [cameraAberta, setCameraAberta] = useState(false);
  const [abrindoCamera, setAbrindoCamera] = useState(false);
  const [erroCamera, setErroCamera] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [sinaisSelecionados, setSinaisSelecionados] = useState<string[]>([]);
  const [tipoFotoSelecionado, setTipoFotoSelecionado] =
    useState<TipoFoto>("fachada");
  const [fotos, setFotos] = useState<FotoLocal[]>(
    normalizarFotosIniciais(dados.fotos ?? [])
  );
  const [feedbackFotos, setFeedbackFotos] = useState<FeedbackFotos | null>(null);

  useEffect(() => {
    return aplicarEstadoVisualCampos(".fotos-page");
  }, [tipoFotoSelecionado, observacoes]);

  useEffect(() => {
    return () => {
      pararCamera();
    };
  }, []);

  function prepararFotosParaPayload(listaFotos: FotoLocal[]) {
    // O payload leva apenas os dados necessários para persistência, sem estado visual da tela.
    return listaFotos.map((foto) => ({
      tipo: foto.tipo,
      url: foto.url,
      nomeArquivo: foto.nomeArquivo,
      anexadaEm: foto.anexadaEm,
    }));
  }

  function salvarFotosNoCadastro(listaFotos: FotoLocal[]) {
    onAtualizarDados?.({
      fotos: prepararFotosParaPayload(listaFotos),
    });
  }

  function salvarSinaisNoCadastro(sinais: string[]) {
    onAtualizarDados?.({
      avaliacaoRisco: {
        ...(dados.avaliacaoRisco ?? {}),
        sinaisRisco: sinais.join(", "),
      },
    });
  }

  function salvarPayloadNaFilaOffline(payloadFinal: any, mensagemSucesso: string) {
    // Se a API não puder receber agora, o cadastro fica preparado para sincronizar depois.
    const erros = OfflineService.salvarNaFila(payloadFinal);

    if (erros.length > 0) {
      const mensagemErro = `Não foi possível salvar o cadastro offline:\n${erros.join(
        "\n"
      )}`;

      setFeedbackFotos({ tipo: "erro", texto: mensagemErro.replace(/\n/g, " ") });
      return false;
    }

    setFeedbackFotos({ tipo: "sucesso", texto: mensagemSucesso });
    return true;
  }

  const lidarComSinalCheckbox = (sinal: string) => {
    const proximosSinais = sinaisSelecionados.includes(sinal)
      ? sinaisSelecionados.filter((s) => s !== sinal)
      : [...sinaisSelecionados, sinal];

    setSinaisSelecionados(proximosSinais);
    salvarSinaisNoCadastro(proximosSinais);
  };

  const lidarComGrauRisco = (grauRisco: string) => {
    onAtualizarDados?.({
      construcao: {
        ...(dados.construcao ?? {}),
        grauRisco,
      },
    });
  };

  function pararCamera() {
    streamCameraRef.current?.getTracks().forEach((track) => track.stop());
    streamCameraRef.current = null;
  }

  async function abrirCamera() {
    setErroCamera("");
    setCameraAberta(true);
    setAbrindoCamera(true);

    if (!navigator.mediaDevices?.getUserMedia) {
      setFeedbackFotos({ tipo: "erro", texto: "Este navegador não permite abrir a câmera diretamente. Tente acessar por HTTPS ou pelo celular." });
      setErroCamera("Este navegador não permite abrir a câmera diretamente.");
      setAbrindoCamera(false);
      return;
    }

    try {
      pararCamera();

      // Preferimos a câmera traseira no celular, mas aceitamos qualquer câmera disponível como fallback.
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }

      streamCameraRef.current = stream;

      requestAnimationFrame(() => {
        if (videoCameraRef.current) {
          videoCameraRef.current.srcObject = stream;
          void videoCameraRef.current.play();
        }
      });
    } catch (error) {
      console.error("Não foi possível abrir a câmera:", error);
      setErroCamera("Não foi possível abrir a câmera. Verifique a permissão do navegador e se existe uma câmera disponível.");
      setFeedbackFotos({ tipo: "erro", texto: "Não foi possível abrir a câmera. Autorize o uso da câmera no navegador." });
    } finally {
      setAbrindoCamera(false);
    }
  }

  function fecharCamera() {
    pararCamera();
    setCameraAberta(false);
    setErroCamera("");
  }

  function capturarFotoDaCamera() {
    const video = videoCameraRef.current;
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
      setErroCamera("A câmera ainda está carregando. Aguarde a imagem aparecer antes de capturar.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const contexto = canvas.getContext("2d");
    if (!contexto) {
      setErroCamera("Não foi possível capturar a imagem da câmera.");
      return;
    }

    contexto.drawImage(video, 0, 0, canvas.width, canvas.height);

    const novaFoto: FotoLocal = {
      id: gerarIdFoto(),
      tipo: tipoFotoSelecionado,
      nomeArquivo: `foto-camera-${new Date().toISOString().replace(/[:.]/g, "-")}.jpg`,
      url: canvas.toDataURL("image/jpeg", 0.92),
      anexadaEm: new Date().toISOString(),
    };

    const fotosAtualizadas = [...fotos, novaFoto];
    setFotos(fotosAtualizadas);
    salvarFotosNoCadastro(fotosAtualizadas);
    setFeedbackFotos({ tipo: "sucesso", texto: "Foto capturada pela câmera com sucesso." });
    fecharCamera();
  }

  async function lidarComSelecaoDeArquivos(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const arquivos = Array.from(event.target.files ?? []);

    event.target.value = "";

    if (arquivos.length === 0) {
      return;
    }

    const arquivosInvalidos = arquivos.filter(
      (arquivo) => !formatosPermitidos.includes(arquivo.type)
    );

    if (arquivosInvalidos.length > 0) {
      setFeedbackFotos({ tipo: "erro", texto: "Formato inválido. Selecione apenas imagens JPG ou PNG." });
      return;
    }

    try {
      const novasFotos: FotoLocal[] = await Promise.all(
        arquivos.map(async (arquivo) => ({
          id: gerarIdFoto(),
          tipo: tipoFotoSelecionado,
          nomeArquivo: arquivo.name,
          url: await arquivoParaDataUrl(arquivo),
          anexadaEm: new Date().toISOString(),
        }))
      );

      const fotosAtualizadas = [...fotos, ...novasFotos];

      setFotos(fotosAtualizadas);
      salvarFotosNoCadastro(fotosAtualizadas);
      setFeedbackFotos({ tipo: "sucesso", texto: `${novasFotos.length} foto(s) anexada(s) com sucesso.` });
    } catch {
      setFeedbackFotos({ tipo: "erro", texto: "Não foi possível anexar a imagem. Tente novamente." });
    }
  }

  function excluirFoto(id: string) {
    const fotosAtualizadas = fotos.filter((foto) => foto.id !== id);

    setFotos(fotosAtualizadas);
    salvarFotosNoCadastro(fotosAtualizadas);

    setFeedbackFotos({
      tipo: "info",
      texto: fotosAtualizadas.length > 0 ? "Foto removida do cadastro." : "Todas as fotos foram removidas.",
    });
  }

  function montarMensagemValidacao(camposFaltando: string[], errosFormato: string[]) {
    const partes = ["Não foi possível salvar o cadastro ainda."];

    if (camposFaltando.length > 0) {
      partes.push(`Campos obrigatórios faltando: ${camposFaltando.join("; ")}.`);
    }

    if (errosFormato.length > 0) {
      partes.push(`Campos preenchidos de forma inválida: ${errosFormato.join(" ")}`);
    }

    return partes.join(" ");
  }

  const lidarComConclusao = async () => {
    const camposFaltando = validarCamposObrigatoriosCadastro(dados);
    if (modo !== "editar" && fotos.length === 0) {
      camposFaltando.push("ao menos uma foto da residência ou do entorno");
    }
    const errosFormato = validarFormatosCadastro(dados);

    if (camposFaltando.length > 0 || errosFormato.length > 0) {
      setFeedbackFotos({
        tipo: "erro",
        texto: montarMensagemValidacao(camposFaltando, errosFormato),
      });
      return;
    }

    setEnviando(true);
    setFeedbackFotos({ tipo: "info", texto: "Enviando cadastro. Aguarde..." });

    const dadosNormalizados = normalizarCadastroParaEnvio(dados);
    const operadorAuditoria = obterOperadorAuditoria();

    const payloadFinal = {
      ...dadosNormalizados,
      ...operadorAuditoria,
      idProfissional: dadosNormalizados.idProfissional,
      construcao: {
        ...dadosNormalizados.construcao,
        condicaoOcupacao: dadosNormalizados.construcao?.condicaoOcupacao || "proprio",
      },
      avaliacaoRisco: {
        observacoes: observacoes,
        sinaisRisco: sinaisSelecionados.join(", "),
        areaRisco: dadosNormalizados.endereco?.bairro || "Zona de Risco Geral",
      },
      fotos: prepararFotosParaPayload(fotos),
    };

    onAtualizarDados?.({
      avaliacaoRisco: payloadFinal.avaliacaoRisco,
      fotos: payloadFinal.fotos,
    });

    if (modo === "editar" && !cadastroId) {
      setFeedbackFotos({ tipo: "erro", texto: "Nenhum cadastro selecionado para edição." });
      setEnviando(false);
      return;
    }

    if (modo !== "editar" && !navigator.onLine) {
      console.warn(
        "Dispositivo offline detectado pelo navegador. Salvando na fila local..."
      );

      const salvoOffline = salvarPayloadNaFilaOffline(
        payloadFinal,
        "Você está sem internet! O cadastro foi salvo localmente e será enviado de forma automática assim que o sinal voltar."
      );

      setEnviando(false);

      if (!salvoOffline) {
        return;
      }

      if (onConcluir) {
        onConcluir();
      }

      return;
    }

    try {
      console.log("Tentando enviar JSON estruturado para o backend...", payloadFinal);

      const resposta = modo === "editar"
        ? await api.put(`/familias/${cadastroId}`, {
          ...payloadFinal,
          motivoAlteracao: "Cadastro atualizado pelo gestor",
        })
        : await api.post("/familias", payloadFinal);

      const familiaSalva = resposta.data?.familia;
      const idMoradiaSalva = familiaSalva?.idMoradia || familiaSalva?.id_moradia || familiaSalva?.id;

      if ((resposta.status === 201 || resposta.status === 200) && idMoradiaSalva) {
        console.log("Cadastro enviado com sucesso para o backend.", resposta.data);
        setFeedbackFotos({
          tipo: "sucesso",
          texto: modo === "editar" ? "Cadastro atualizado com sucesso." : `Cadastro de família salvo no banco. ID: ${idMoradiaSalva}.`,
        });

        if (onConcluir) {
          window.setTimeout(onConcluir, 900);
        }
      } else {
        console.error("Backend respondeu sem confirmar o ID da moradia salva.", resposta.data);
        setFeedbackFotos({
          tipo: "erro",
          texto: "O backend respondeu, mas não confirmou o ID salvo no Supabase. Verifique o servidor antes de tentar novamente.",
        });
      }
    } catch (erro: any) {
      if (erro?.response) {
        const status = erro.response.status;
        const mensagem = obterMensagemErroCadastro(erro);
        console.error("Backend rejeitou o cadastro:", { status, mensagem });
        setFeedbackFotos({
          tipo: "erro",
          texto: status >= 500
            ? `Erro interno no servidor ao salvar o cadastro: ${mensagem}`
            : `Revise o cadastro antes de enviar: ${mensagem}`,
        });
        return;
      }

      if (modo === "editar") {
        console.error("Erro ao atualizar cadastro:", erro);
        setFeedbackFotos({ tipo: "erro", texto: "Não foi possível atualizar o cadastro." });
        return;
      }

      console.error(
        "Erro ou instabilidade na rede detectada. Redirecionando payload para fila offline:",
        erro
      );

      const salvoOffline = salvarPayloadNaFilaOffline(
        payloadFinal,
        "Sinal instável detectado! O formulário foi armazenado com segurança no LocalStorage para sincronização futura."
      );

      if (salvoOffline && onConcluir) {
        window.setTimeout(onConcluir, 900);
      }
    } finally {
      setEnviando(false);
    }
  };

  useEffect(() => {
    if (!salvarSolicitado) return;
    onSalvarSolicitadoProcessado?.();
    void lidarComConclusao();
  }, [salvarSolicitado]);

  return (
    <main className="fotos-page">
      <header className="fotos-topbar cadastro-fluxo-topbar">
        <LogoTopo />

        <nav className="cadastro-etapas" aria-label="Etapas do cadastro">
          <button type="button" onClick={onIrResidencia ?? onVoltar}>
            Residência
          </button>

          <button type="button" onClick={onVoltar}>
            Família
          </button>

          <button className="ativa" type="button">
            Fotos
          </button>
        </nav>

        <div className="cadastro-topbar-actions">
          <button type="button" onClick={onVoltar} disabled={enviando}>Voltar</button>
        </div>
      </header>

      <section className="fotos-section">
        <div className="fotos-section-heading">
          <h1>Fotos da Residência e Entorno <strong className="fotos-required">*</strong></h1>
          <span className="fotos-required-text">Foto obrigatória para concluir</span>
        </div>

        <label className="tipo-foto-field">
          Tipo da foto
          <select
            value={tipoFotoSelecionado}
            onChange={(event) =>
              setTipoFotoSelecionado(event.target.value as TipoFoto)
            }
          >
            {tiposFoto.map((tipo) => (
              <option key={tipo.value} value={tipo.value}>
                {tipo.label}
              </option>
            ))}
          </select>
        </label>

        <input
          ref={inputCameraRef}
          className="fotos-input-arquivo"
          type="file"
          accept="image/*"
          capture="environment"
          onChange={lidarComSelecaoDeArquivos}
        />

        <input
          ref={inputGaleriaRef}
          className="fotos-input-arquivo"
          type="file"
          accept="image/jpeg,image/png"
          multiple
          onChange={lidarComSelecaoDeArquivos}
        />

        <div className="fotos-upload-actions">
          <button
            className="tirar-foto-button"
            type="button"
            onClick={abrirCamera}
            disabled={abrindoCamera}
          >
            <span className="camera-icon" aria-hidden="true" />
            {abrindoCamera ? "Abrindo..." : "Tirar Foto"}
          </button>

          <button
            className="galeria-button"
            type="button"
            onClick={() => inputGaleriaRef.current?.click()}
          >
            Selecionar da Galeria
          </button>
        </div>

        {feedbackFotos ? (
          <p className={`fotos-feedback ${feedbackFotos.tipo}`} role="status">
            {feedbackFotos.texto}
          </p>
        ) : null}

        <div className="fotos-grid">
          {fotos.length === 0 ? (
            <p className="fotos-vazio">
              Nenhuma foto anexada ainda. Adicione ao menos uma imagem da
              residência ou do entorno.
            </p>
          ) : (
            fotos.map((foto) => (
              <article className="foto-card" key={foto.id}>
                <button className="foto-excluir-button" type="button" onClick={() => excluirFoto(foto.id)} aria-label="Excluir foto">
                  <span className="material-symbols-outlined" aria-hidden="true">delete</span>
                </button>

                <img
                  className="foto-preview preenchida"
                  src={foto.url}
                  alt={`Foto anexada: ${foto.nomeArquivo}`}
                />

                <strong>
                  {tiposFoto.find((tipo) => tipo.value === foto.tipo)?.label ??
                    "Foto"}
                </strong>

                <span className="foto-nome">{foto.nomeArquivo}</span>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="fotos-section">
        <h2>Sinais de risco observados</h2>

        <div className="sinais-risco-lista">
          {sinaisRisco.map((sinal) => (
            <label key={sinal}>
              <input
                type="checkbox"
                checked={sinaisSelecionados.includes(sinal)}
                onChange={() => lidarComSinalCheckbox(sinal)}
              />{" "}
              {sinal}
            </label>
          ))}
        </div>

        <div className="grau-risco-fotos-field">
          <h2>Grau de risco da casa</h2>
          <select
            value={dados.construcao?.grauRisco ?? "R1"}
            onChange={(e) => lidarComGrauRisco(e.target.value)}
            aria-label="Grau de risco da casa"
          >
            <option value="R1">Sem risco</option>
            <option value="R3">Alto-R3</option>
            <option value="R4">Muito alto-R4</option>
          </select>
        </div>
      </section>

      <section className="fotos-section">
        <label className="observacoes-fotos-field">
          Observações adicionais
          <textarea
            value={observacoes}
            onChange={(e) => setObservacoes(e.target.value)}
            placeholder="Descreva detalhes visuais relevantes da área de risco..."
          />
        </label>
      </section>

      <button className="salvar-cadastro-fixo" type="button" onClick={lidarComConclusao} disabled={enviando}>
        {enviando ? "Salvando..." : "Salvar cadastro"}
      </button>

      {cameraAberta ? (
        <div className="camera-modal" role="dialog" aria-modal="true" aria-label="Câmera para tirar foto">
          <section className="camera-modal-conteudo">
            <div className="camera-modal-topo">
              <strong>Câmera</strong>
              <button type="button" onClick={fecharCamera} aria-label="Fechar câmera">x</button>
            </div>

            <video
              ref={videoCameraRef}
              className="camera-video"
              playsInline
              muted
              autoPlay
            />

            {abrindoCamera ? <p className="camera-status" role="status">Abrindo câmera e solicitando permissão...</p> : null}
            {erroCamera ? <p className="camera-erro" role="alert">{erroCamera}</p> : null}

            <div className="camera-modal-actions">
              <button type="button" onClick={capturarFotoDaCamera} disabled={abrindoCamera}>Capturar foto</button>
              <button type="button" className="secundario" onClick={fecharCamera}>Fechar</button>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
}
