import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { aplicarEstadoVisualCampos } from "../../helpers/camposVisuais.helper";
import { getCurrentLocation } from "../../helpers/geolocation.helper";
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
  onIrResidencia?: () => void;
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

// ALTERADO APENAS AQUI: Ajuste estrutural focado na logo unificada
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

function formatCoordinate(value: number) {
  return value.toFixed(6);
}

function normalizarFotosIniciais(fotosRecebidas: any[] = []): FotoLocal[] {
  return fotosRecebidas.map((foto) => ({
    id: foto.id ?? gerarIdFoto(),
    tipo: foto.tipo ?? "outro",
    nomeArquivo: foto.nomeArquivo ?? "foto-anexada.png",
    url: foto.url,
    anexadaEm: foto.anexadaEm ?? new Date().toISOString(),
  }));
}

function obterMensagemErroCadastro(erro: any) {
  // Ajuste atual: erro 400 e validacao do backend, não instabilidade de rede.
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
  // Ajuste atual: permite navegar entre etapas e exige obrigatorios apenas ao concluir.
  const camposFaltando: string[] = [];

  if (!dados.endereco?.coordenadas) camposFaltando.push("sincronizar ou inserir manualmente o GPS");
  if (!dados.endereco?.bairro?.trim()) camposFaltando.push("bairro/região");
  if (!dados.construcao?.tipoConstrucao) camposFaltando.push("tipo de construção");
  if (!dados.responsavel?.nomeCompleto?.trim()) camposFaltando.push("nome completo do chefe de família");
  if (!dados.responsavel?.dataNascimento) camposFaltando.push("data de nascimento");
  if (!dados.responsavel?.telefone?.trim()) camposFaltando.push("telefone do chefe de família");
  if (!dados.responsavel?.sexo) camposFaltando.push("sexo");

  return camposFaltando;
}

function validarFormatosCadastro(dados: any) {
  const erros: string[] = [];
  const endereco = dados.endereco ?? {};
  const responsavel = dados.responsavel ?? {};

  if (preenchido(endereco.estado) && !/^[A-Z]{2}$/.test(String(endereco.estado).trim())) {
    erros.push("Estado deve usar sigla com 2 letras maiúsculas. Exemplo: SP.");
  }

  if (preenchido(endereco.cep) && !/^\d{5}-\d{3}$/.test(String(endereco.cep).trim())) {
    erros.push("CEP deve seguir o formato 00000-000.");
  }

  if (preenchido(responsavel.cpf) && !/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(String(responsavel.cpf).trim())) {
    erros.push("CPF deve seguir o formato 000.000.000-00.");
  }

  if (preenchido(responsavel.telefone) && !/^\(\d{2}\) \d{5}-\d{4}$/.test(String(responsavel.telefone).trim())) {
    erros.push("Telefone deve seguir o formato (00) 00000-0000.");
  }

  if (preenchido(responsavel.telefoneEmergencia) && !/^\(\d{2}\) \d{5}-\d{4}$/.test(String(responsavel.telefoneEmergencia).trim())) {
    erros.push("Telefone de emergência deve seguir o formato (00) 00000-0000.");
  }

  if (preenchido(responsavel.email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(responsavel.email).trim())) {
    erros.push("Email deve seguir o formato nome@email.com.");
  }

  if (preenchido(responsavel.renda) && !rendaEmFormatoValido(responsavel.renda)) {
    erros.push("Renda Bruta Mensal deve usar apenas números e vírgula para centavos. Exemplo: 1200,00.");
  }

  (dados.membros ?? []).forEach((membro: any, index: number) => {
    if (preenchido(membro.renda) && !rendaEmFormatoValido(membro.renda)) {
      erros.push(`Renda do membro ${index + 1} deve usar apenas números e vírgula para centavos. Exemplo: 1200,00.`);
    }
  });

  return erros;
}

function preenchido(valor: unknown) {
  return String(valor ?? "").trim().length > 0;
}

function rendaEmFormatoValido(valor: unknown) {
  if (typeof valor === "number") return Number.isFinite(valor);
  return /^\d+(,\d{1,2})?$/.test(String(valor ?? "").trim());
}

function normalizarRendaParaBanco(valor: unknown) {
  if (!preenchido(valor)) return null;
  if (typeof valor === "number") return valor;
  return Number(String(valor).trim().replace(",", "."));
}

function normalizarCadastroParaEnvio(dados: any) {
  return {
    ...dados,
    responsavel: {
      ...dados.responsavel,
      renda: normalizarRendaParaBanco(dados.responsavel?.renda),
    },
    membros: (dados.membros ?? []).map((membro: any) => ({
      ...membro,
      renda: normalizarRendaParaBanco(membro.renda),
    })),
  };
}

export default function Fotos({
  dados,
  modo = "criar",
  cadastroId,
  onAtualizarDados,
  onVoltar,
  onIrResidencia,
  onConcluir,
}: FotosProps) {
  const inputCameraRef = useRef<HTMLInputElement>(null);
  const inputGaleriaRef = useRef<HTMLInputElement>(null);

  const [enviando, setEnviando] = useState(false);
  const [observacoes, setObservacoes] = useState("");
  const [sinaisSelecionados, setSinaisSelecionados] = useState<string[]>([]);
  const [tipoFotoSelecionado, setTipoFotoSelecionado] =
    useState<TipoFoto>("fachada");
  const [fotos, setFotos] = useState<FotoLocal[]>(
    normalizarFotosIniciais(dados.fotos ?? [])
  );
  const [feedbackFotos, setFeedbackFotos] = useState<FeedbackFotos | null>(null);
  const [mensagemGps, setMensagemGps] = useState("Localização ainda não capturada.");
  const [capturandoGps, setCapturandoGps] = useState(false);
  const [modoManual, setModoManual] = useState(false);
  const [coordenadasManuais, setCoordenadasManuais] = useState({
    latitude: dados.endereco?.coordenadas?.latitude ? String(dados.endereco.coordenadas.latitude) : "",
    longitude: dados.endereco?.coordenadas?.longitude ? String(dados.endereco.coordenadas.longitude) : ""
  });

  useEffect(() => {
    return aplicarEstadoVisualCampos(".fotos-page");
  }, [tipoFotoSelecionado, observacoes, modoManual, coordenadasManuais]);

  function prepararFotosParaPayload(listaFotos: FotoLocal[]) {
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

  async function sincronizarLocalizacao() {
    setCapturandoGps(true);
    setMensagemGps("Solicitando permissão e capturando coordenadas do GPS do dispositivo...");

    try {
      const location = await getCurrentLocation({ allowCachedLocation: false });

      onAtualizarDados?.({
        endereco: {
          ...(dados.endereco ?? {}),
          coordenadas: {
            latitude: location.latitude,
            longitude: location.longitude,
            accuracy: location.accuracy,
            capturadoEm: location.capturadoEm,
            origem: location.origem
          },
          localizacaoManual: false,
          justificativaLocalizacaoManual: null
        }
      });

      setCoordenadasManuais({
        latitude: String(location.latitude),
        longitude: String(location.longitude),
      });
      setMensagemGps("Coordenadas capturadas diretamente pelo GPS do dispositivo.");
      setModoManual(false);
    } catch (error) {
      const mensagem = error instanceof Error ? error.message : "Não foi possível capturar a localização.";
      setMensagemGps(`${mensagem} Se estiver sem sinal de GPS, insira as coordenadas manualmente.`);
    } finally {
      setCapturandoGps(false);
    }
  }

  function atualizarLocalizacaoManual(campo: "latitude" | "longitude", valor: string) {
    const proximasCoordenadas = {
      ...coordenadasManuais,
      [campo]: valor,
    };

    setCoordenadasManuais(proximasCoordenadas);

    const latitude = Number(proximasCoordenadas.latitude);
    const longitude = Number(proximasCoordenadas.longitude);

    if (
      proximasCoordenadas.latitude.trim() === "" ||
      proximasCoordenadas.longitude.trim() === "" ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude)
    ) {
      setMensagemGps("Informe latitude e longitude para preparar as coordenadas manuais.");
      return;
    }

    onAtualizarDados?.({
      endereco: {
        ...(dados.endereco ?? {}),
        coordenadas: {
          latitude,
          longitude,
          accuracy: null,
          capturadoEm: new Date().toISOString(),
          origem: "manual"
        },
        localizacaoManual: true,
        justificativaLocalizacaoManual: "Coordenadas inseridas manualmente em atendimento offline."
      }
    });
    setMensagemGps("Coordenadas manuais prontas para salvar no cadastro.");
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

  const lidarComConclusao = async () => {
    const camposFaltando = validarCamposObrigatoriosCadastro(dados);
    if (camposFaltando.length > 0) {
      setFeedbackFotos({
        tipo: "erro",
        texto: `Preencha os campos obrigatórios antes de concluir: ${camposFaltando.join(", ")}.`,
      });
      return;
    }

    const errosFormato = validarFormatosCadastro(dados);
    if (errosFormato.length > 0) {
      setFeedbackFotos({
        tipo: "erro",
        texto: `Corrija os campos fora do formato antes de concluir: ${errosFormato.join(" ")}`,
      });
      return;
    }

    if (modo !== "editar" && fotos.length === 0) {
      setFeedbackFotos({
        tipo: "erro",
        texto: "Anexe ao menos uma foto da residência ou do entorno antes de concluir.",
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

  return (
    <main className="fotos-page">
      <header className="fotos-topbar">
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
      </header>

      <section className="fotos-section">
        <div className="fotos-section-heading">
          <h1>Fotos da Residência e Entorno <strong className="fotos-required">*</strong></h1>
          <span className="fotos-required-text">Foto obrigatória para concluir</span>
        </div>

        <div className="camera-card" aria-label="Captura de foto">
          <div className="camera-icon" aria-hidden="true" />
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
          accept="image/jpeg,image/png"
          capture="environment"
          multiple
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
            onClick={() => inputCameraRef.current?.click()}
          >
            Tirar Foto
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
                <button type="button" onClick={() => excluirFoto(foto.id)}>
                  Excluir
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


      <section className="fotos-section fotos-gps-section" aria-label="Geolocalização obrigatória">
        <div className="fotos-gps-card">
          <div>
            <div className="fotos-section-heading">
              <h2>Geolocalização <strong className="fotos-required">*</strong></h2>
              <span className="fotos-required-text">Localização obrigatória para concluir</span>
            </div>

            {dados.endereco?.coordenadas ? (
              <div className="fotos-gps-coordenadas">
                <p>Latitude: {formatCoordinate(dados.endereco.coordenadas.latitude)}</p>
                <p>Longitude: {formatCoordinate(dados.endereco.coordenadas.longitude)}</p>
                <span>
                  Precisão:{" "}
                  {dados.endereco.coordenadas.accuracy !== null ? `${Math.round(dados.endereco.coordenadas.accuracy)}m` : "não informada"}
                </span>
                <span>
                  Origem:{" "}
                  {dados.endereco.coordenadas.origem === "manual"
                    ? "inserção manual"
                    : dados.endereco.coordenadas.origem === "cache"
                      ? "última captura local"
                      : "GPS do dispositivo"}
                </span>
                <span>Capturado em: {new Date(dados.endereco.coordenadas.capturadoEm).toLocaleString("pt-BR")}</span>
              </div>
            ) : (
              <p>{mensagemGps}</p>
            )}

            {dados.endereco?.coordenadas ? <small>{mensagemGps}</small> : null}
          </div>

          <div className="fotos-gps-actions">
            <button type="button" onClick={sincronizarLocalizacao} disabled={capturandoGps}>
              {capturandoGps ? "Capturando..." : "Sincronizar"}
            </button>
            <button type="button" onClick={() => setModoManual((ativo) => !ativo)}>
              Inserir manualmente
            </button>
          </div>
        </div>

        {modoManual ? (
          <div className="fotos-gps-manual" aria-label="Inserção manual das coordenadas">
            <label>
              <span>Latitude</span>
              <input
                type="number"
                step="any"
                value={coordenadasManuais.latitude}
                placeholder="-23.6638"
                onChange={(event) => atualizarLocalizacaoManual("latitude", event.target.value)}
              />
            </label>
            <label>
              <span>Longitude</span>
              <input
                type="number"
                step="any"
                value={coordenadasManuais.longitude}
                placeholder="-46.5383"
                onChange={(event) => atualizarLocalizacaoManual("longitude", event.target.value)}
              />
            </label>
          </div>
        ) : null}
      </section>
      <footer className="fotos-actions">
        <button type="button" onClick={onVoltar} disabled={enviando}>
          Voltar
        </button>

        <button
          type="button"
          onClick={lidarComConclusao}
          disabled={enviando}
          style={{
            backgroundColor: enviando ? "#bdc3c7" : "#00336a",
            color: "white",
            fontWeight: "bold",
          }}
        >
          {enviando ? "Enviando..." : modo === "editar" ? "Salvar alterações" : "Concluir"}
        </button>
      </footer>
    </main>
  );
}
