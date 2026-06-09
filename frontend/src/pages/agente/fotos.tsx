import { useRef, useState, type ChangeEvent } from "react";
import iconeLogo from "../../assets/iconeLogoBranco.svg";
import api from "../../services/api";
import { OfflineService } from "../../services/offline.service";
import "../../styles/fotos.css";

type FotosProps = {
  dados: any;
  onAtualizarDados?: (novosDados: any) => void;
  onVoltar?: () => void;
  onConcluir?: () => void;
};

type TipoFoto = "fachada" | "entorno" | "interior" | "sinal_risco" | "outro";

type FotoLocal = {
  id: string;
  tipo: TipoFoto;
  nomeArquivo: string;
  url: string;
  sinaisRisco: string[];
  anexadaEm: string;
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
  "Rachaduras",
  "Encosta Instavel",
  "Erosao",
  "Alagamento Recorrente",
  "Vegetacao Solta",
];

function LogoTopo() {
  return (
    <div className="fotos-logo" aria-label="GeoRisc">
      <span className="fotos-logo-geo">GEO</span>
      <img
        className="cadastro-logo-icon"
        src={iconeLogo}
        alt=""
        aria-hidden="true"
      />
      <span className="fotos-logo-risc">RISC</span>
    </div>
  );
}

function arquivoParaDataUrl(arquivo: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();

    leitor.onload = () => resolve(String(leitor.result));
    leitor.onerror = () => reject(new Error("Nao foi possivel ler a imagem."));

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
  return fotosRecebidas.map((foto) => ({
    id: foto.id ?? gerarIdFoto(),
    tipo: foto.tipo ?? "outro",
    nomeArquivo: foto.nomeArquivo ?? "foto-anexada.png",
    url: foto.url,
    sinaisRisco: foto.sinaisRisco ?? [],
    anexadaEm: foto.anexadaEm ?? new Date().toISOString(),
  }));
}

export default function Fotos({
  dados,
  onAtualizarDados,
  onVoltar,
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
  const [erroFotos, setErroFotos] = useState("");

  function prepararFotosParaPayload(
    listaFotos: FotoLocal[],
    sinais = sinaisSelecionados
  ) {
    return listaFotos.map((foto) => ({
      tipo: foto.tipo,
      url: foto.url,
      nomeArquivo: foto.nomeArquivo,
      sinaisRisco: sinais,
      anexadaEm: foto.anexadaEm,
    }));
  }

  function salvarFotosNoCadastro(
    listaFotos: FotoLocal[],
    sinais = sinaisSelecionados
  ) {
    onAtualizarDados?.({
      fotos: prepararFotosParaPayload(listaFotos, sinais),
    });
  }

  function salvarPayloadNaFilaOffline(payloadFinal: any, mensagemSucesso: string) {
    const erros = OfflineService.salvarNaFila(payloadFinal);

    if (erros.length > 0) {
      const mensagemErro = `Nao foi possivel salvar o cadastro offline:\n${erros.join(
        "\n"
      )}`;

      setErroFotos(erros.join(" "));
      alert(mensagemErro);
      return false;
    }

    setErroFotos("");
    alert(mensagemSucesso);
    return true;
  }

  const lidarComSinalCheckbox = (sinal: string) => {
    const proximosSinais = sinaisSelecionados.includes(sinal)
      ? sinaisSelecionados.filter((s) => s !== sinal)
      : [...sinaisSelecionados, sinal];

    setSinaisSelecionados(proximosSinais);
    salvarFotosNoCadastro(fotos, proximosSinais);
  };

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
      setErroFotos("Formato invalido. Selecione apenas imagens JPG ou PNG.");
      return;
    }

    try {
      const novasFotos: FotoLocal[] = await Promise.all(
        arquivos.map(async (arquivo) => ({
          id: gerarIdFoto(),
          tipo: tipoFotoSelecionado,
          nomeArquivo: arquivo.name,
          url: await arquivoParaDataUrl(arquivo),
          sinaisRisco: sinaisSelecionados,
          anexadaEm: new Date().toISOString(),
        }))
      );

      const fotosAtualizadas = [...fotos, ...novasFotos];

      setFotos(fotosAtualizadas);
      salvarFotosNoCadastro(fotosAtualizadas);
      setErroFotos("");
    } catch {
      setErroFotos("Nao foi possivel anexar a imagem. Tente novamente.");
    }
  }

  function excluirFoto(id: string) {
    const fotosAtualizadas = fotos.filter((foto) => foto.id !== id);

    setFotos(fotosAtualizadas);
    salvarFotosNoCadastro(fotosAtualizadas);

    if (fotosAtualizadas.length > 0) {
      setErroFotos("");
    }
  }

  const lidarComConclusao = async () => {
    if (fotos.length === 0) {
      setErroFotos(
        "Anexe ao menos uma foto da residencia ou do entorno antes de concluir."
      );
      return;
    }

    setEnviando(true);

    const payloadFinal = {
      ...dados,
      idProfissional: Number(localStorage.getItem("profissional-id")) || 1,
      avaliacaoRisco: {
        observacoes: observacoes,
        historicoOcorrencias: sinaisSelecionados.join(", "),
        areaRisco: dados.endereco?.bairro || "Zona de Risco Geral",
      },
      fotos: prepararFotosParaPayload(fotos),
    };

    onAtualizarDados?.({
      avaliacaoRisco: payloadFinal.avaliacaoRisco,
      fotos: payloadFinal.fotos,
    });

    if (!navigator.onLine) {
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

      const resposta = await api.post("/familias", payloadFinal);

      if (resposta.status === 201 || resposta.status === 200) {
        console.log("Cadastro enviado com sucesso para o backend.", resposta.data);
        alert("Cadastro de família realizado com sucesso no Supabase!");

        if (onConcluir) {
          onConcluir();
        }
      }
    } catch (erro) {
      console.error(
        "Erro ou instabilidade na rede detectada. Redirecionando payload para fila offline:",
        erro
      );

      const salvoOffline = salvarPayloadNaFilaOffline(
        payloadFinal,
        "Sinal instável detectado! O formulário foi armazenado com segurança no LocalStorage para sincronização futura."
      );

      if (salvoOffline && onConcluir) {
        onConcluir();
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
          <button type="button" onClick={onVoltar}>
            Residencia
          </button>

          <button type="button" onClick={onVoltar}>
            Familia
          </button>

          <button className="ativa" type="button">
            Fotos
          </button>
        </nav>
      </header>

      <section className="fotos-section">
        <h1>Fotos da Residencia e Entorno</h1>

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

        {erroFotos ? <p className="fotos-erro">{erroFotos}</p> : null}

        <div className="fotos-grid">
          {fotos.length === 0 ? (
            <p className="fotos-vazio">
              Nenhuma foto anexada ainda. Adicione ao menos uma imagem da
              residencia ou do entorno.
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
        <h2>Sinais de Risco Observados</h2>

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
      </section>

      <section className="fotos-section">
        <label className="observacoes-fotos-field">
          Observacoes Adicionais
          <textarea
            value={observacoes}
            onChange={(e) => setObservacoes(e.target.value)}
            placeholder="Descreva detalhes visuais relevantes da área de risco..."
          />
        </label>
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
          {enviando ? "Enviando..." : "Concluir"}
        </button>
      </footer>
    </main>
  );
}
