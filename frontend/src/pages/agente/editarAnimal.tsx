import { useEffect, useRef, useState, type ChangeEvent } from "react";
import iconeLogo from "../../assets/iconeLogoBranco.svg";
import { aplicarEstadoVisualCampos } from "../../helpers/camposVisuais.helper";
import "../../styles/editarAnimal.css";

type EditarAnimalProps = {
  dados: any;
  animalEditando?: any | null;
  indiceAnimalEditando?: number | null;
  onAtualizarDados: (novosDados: any) => void;
  onCancelar?: () => void;
  onSalvar?: () => void;
};

type FotoAnimal = {
  id: string;
  nomeArquivo: string;
  url: string;
  anexadaEm: string;
};

type AnimalCadastro = {
  id: string;
  especie: string;
  tipo: string;
  porte: string;
  quantidade: number;
  observacoes: string;
  fotos: FotoAnimal[];
  origem: "formulario_agente";
  cadastradoEm: string;
  atualizadoEm?: string;
};

const especies = [
  { label: "Cachorro", value: "cao" },
  { label: "Gato", value: "gato" },
  { label: "Ave", value: "ave" },
  { label: "Outro", value: "outro" },
];

const portes = [
  { label: "Pequeno", value: "pequeno" },
  { label: "Médio", value: "medio" },
  { label: "Grande", value: "grande" },
  // Ajuste atual: usa o mesmo literal aceito pelo backend e pelo banco.
  { label: "Não se aplica", value: "nao_aplicavel" },
];

const formatosPermitidos = ["image/jpeg", "image/png"];

function LogoTopo() {
  return (
    <div className="editar-animal-logo" aria-label="GeoRisc">
      <span className="editar-animal-logo-geo">GEO</span>
      <img
        className="editar-animal-logo-icon"
        src={iconeLogo}
        alt=""
        aria-hidden="true"
      />
      <span className="editar-animal-logo-risc">RISC</span>
    </div>
  );
}

function gerarId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()}`;
}

function arquivoParaDataUrl(arquivo: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();

    leitor.onload = () => resolve(String(leitor.result));
    leitor.onerror = () => reject(new Error("Não foi possível ler a imagem."));

    leitor.readAsDataURL(arquivo);
  });
}

function normalizarEspecieInicial(valor?: string) {
  if (!valor) {
    return "";
  }

  const valorNormalizado = valor.toLowerCase();

  if (valorNormalizado === "cachorro") {
    return "cao";
  }

  if (valorNormalizado === "cao") {
    return "cao";
  }

  if (valorNormalizado === "gato") {
    return "gato";
  }

  if (valorNormalizado === "ave") {
    return "ave";
  }

  return "outro";
}

function normalizarPorteInicial(valor?: string) {
  if (!valor) {
    return "nao_aplicavel";
  }

  const valorNormalizado = valor.toLowerCase();

  if (valorNormalizado === "pequeno") {
    return "pequeno";
  }

  if (valorNormalizado === "medio" || valorNormalizado === "medio") {
    return "medio";
  }

  if (valorNormalizado === "grande") {
    return "grande";
  }

  return "nao_aplicavel";
}

export default function EditarAnimal({
  dados,
  animalEditando,
  indiceAnimalEditando,
  onAtualizarDados,
  onCancelar,
  onSalvar,
}: EditarAnimalProps) {
  const inputGaleriaRef = useRef<HTMLInputElement>(null);
  const videoCameraRef = useRef<HTMLVideoElement>(null);
  const streamCameraRef = useRef<MediaStream | null>(null);

  const [especie, setEspecie] = useState(
    normalizarEspecieInicial(animalEditando?.especie ?? animalEditando?.tipo)
  );

  const [porte, setPorte] = useState(
    normalizarPorteInicial(animalEditando?.porte)
  );

  const [quantidade, setQuantidade] = useState(
    String(animalEditando?.quantidade ?? "1")
  );

  const [observacoes, setObservacoes] = useState(
    animalEditando?.observacoes ?? ""
  );

  const [fotos, setFotos] = useState<FotoAnimal[]>(
    animalEditando?.fotos ?? []
  );

  const [erro, setErro] = useState("");
  const [cameraAberta, setCameraAberta] = useState(false);
  const [abrindoCamera, setAbrindoCamera] = useState(false);
  const [erroCamera, setErroCamera] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    return aplicarEstadoVisualCampos(".editar-animal-page");
  }, [especie, porte, quantidade, observacoes]);

  useEffect(() => {
    return () => pararCamera();
  }, []);

  function pararCamera() {
    streamCameraRef.current?.getTracks().forEach((track) => track.stop());
    streamCameraRef.current = null;
  }

  async function abrirCamera() {
    setErro("");
    setErroCamera("");
    setCameraAberta(true);
    setAbrindoCamera(true);

    if (!navigator.mediaDevices?.getUserMedia) {
      setErroCamera("Este navegador não permite abrir a câmera diretamente. Tente acessar por HTTPS ou pelo celular.");
      setAbrindoCamera(false);
      return;
    }

    try {
      pararCamera();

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
    } catch {
      setErroCamera("Não foi possível abrir a câmera. Verifique a permissão do navegador e se existe uma câmera disponível.");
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

    const novaFoto: FotoAnimal = {
      id: gerarId(),
      nomeArquivo: `foto-animal-camera-${new Date().toISOString().replace(/[:.]/g, "-")}.jpg`,
      url: canvas.toDataURL("image/jpeg", 0.92),
      anexadaEm: new Date().toISOString(),
    };

    setFotos((fotosAtuais) => [...fotosAtuais, novaFoto]);
    setErro("");
    fecharCamera();
  }

  async function lidarComSelecaoDeFoto(event: ChangeEvent<HTMLInputElement>) {
    const arquivos = Array.from(event.target.files ?? []);

    event.target.value = "";

    if (arquivos.length === 0) {
      return;
    }

    const arquivosInvalidos = arquivos.filter(
      (arquivo) => !formatosPermitidos.includes(arquivo.type)
    );

    if (arquivosInvalidos.length > 0) {
      setErro("Formato inválido. Selecione apenas imagens JPG ou PNG.");
      return;
    }

    try {
      const novasFotos: FotoAnimal[] = await Promise.all(
        arquivos.map(async (arquivo) => ({
          id: gerarId(),
          nomeArquivo: arquivo.name,
          url: await arquivoParaDataUrl(arquivo),
          anexadaEm: new Date().toISOString(),
        }))
      );

      setFotos((fotosAtuais) => [...fotosAtuais, ...novasFotos]);
      setErro("");
    } catch {
      setErro("Não foi possível anexar a foto do animal. Tente novamente.");
    }
  }

  function excluirFoto(id: string) {
    setFotos((fotosAtuais) => fotosAtuais.filter((foto) => foto.id !== id));
  }

  function salvarAnimal() {
    const quantidadeNumerica = Number(quantidade);

    if (!especie) {
      setErro("O campo espécie é obrigatório.");
      return;
    }

    if (!Number.isFinite(quantidadeNumerica) || quantidadeNumerica <= 0) {
      setErro("Informe uma quantidade válida maior que zero.");
      return;
    }

    const novoAnimal: AnimalCadastro = {
      id: animalEditando?.id ?? gerarId(),
      especie,
      tipo: especie,
      porte,
      quantidade: quantidadeNumerica,
      observacoes,
      fotos,
      origem: "formulario_agente",
      cadastradoEm: animalEditando?.cadastradoEm ?? new Date().toISOString(),
      atualizadoEm: animalEditando ? new Date().toISOString() : undefined,
    };

    const animaisAtuais = dados.animais ?? [];

    if (indiceAnimalEditando !== null && indiceAnimalEditando !== undefined) {
      const animaisAtualizados = animaisAtuais.map((animal: any, index: number) =>
        index === indiceAnimalEditando ? novoAnimal : animal
      );

      onAtualizarDados({
        animais: animaisAtualizados,
      });
    } else {
      onAtualizarDados({
        animais: [...animaisAtuais, novoAnimal],
      });
    }

    setErro("");

    if (onSalvar) {
      onSalvar();
    }
  }

  return (
    <main className="editar-animal-page">
      <header className="editar-animal-topbar">
        <LogoTopo />

        <nav className="editar-animal-etapas" aria-label="Etapas do cadastro">
          <button type="button">Residência</button>

          <button className="ativa" type="button">
            Família
          </button>

          <button type="button">Fotos</button>
        </nav>
      </header>

      <form className="editar-animal-form" onSubmit={(e) => e.preventDefault()}>
        <h1>{animalEditando ? "Editar animal" : "Adicionar animal"}</h1>

        <label className="editar-animal-field">
          <span>Espécie <strong className="editar-animal-required">*</strong><span className="editar-animal-required-text">Campo obrigatório</span></span>

          <select
            value={especie}
            onChange={(event) => {
              setEspecie(event.target.value);
              setErro("");
            }}
          >
            <option value="">Selecione a espécie</option>

            {especies.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <fieldset className="editar-animal-porte">
          <legend>Porte</legend>

          <div>
            {portes.map((item) => (
              <label key={item.value}>
                <input
                  type="radio"
                  name="porte-animal"
                  checked={porte === item.value}
                  onChange={() => setPorte(item.value)}
                />

                {item.label}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="editar-animal-field">
          <span>Quantidade <strong className="editar-animal-required">*</strong><span className="editar-animal-required-text">Campo obrigatório</span></span>

          <input
            type="number"
            min="1"
            value={quantidade}
            onChange={(event) => {
              setQuantidade(event.target.value);
              setErro("");
            }}
          />
        </label>

        <label className="editar-animal-field">
          <span>Observações</span>

          <textarea
            value={observacoes}
            onChange={(event) => setObservacoes(event.target.value)}
            placeholder="Ex: animal bravo, ave em gaiola, precisa de caixa de transporte..."
          />
        </label>

        <section
          className="editar-animal-fotos"
          aria-labelledby="editar-animal-fotos-title"
        >
          <h2 id="editar-animal-fotos-title">Fotos do animal</h2>

          <input
            ref={inputGaleriaRef}
            className="editar-animal-input-arquivo"
            type="file"
            accept="image/jpeg,image/png"
            multiple
            onChange={lidarComSelecaoDeFoto}
          />

          <div className="editar-animal-fotos-grid">
            <div className="editar-animal-captura">
              <button
                className="editar-animal-tirar-foto"
                type="button"
                onClick={abrirCamera}
              >
                <span className="camera-icon" aria-hidden="true" />
                Tirar Foto
              </button>

              <button
                className="editar-animal-galeria"
                type="button"
                onClick={() => inputGaleriaRef.current?.click()}
              >
                Selecionar da Galeria
              </button>
            </div>

            <div className="editar-animal-preview-lista">
              {fotos.length === 0 ? (
                <div className="editar-animal-preview">
                  <span className="editar-animal-sem-foto">
                    Nenhuma foto anexada.
                  </span>
                </div>
              ) : (
                fotos.map((foto) => (
                  <div className="editar-animal-preview" key={foto.id}>
                    <button className="editar-animal-excluir-foto" type="button" onClick={() => excluirFoto(foto.id)} aria-label="Excluir foto do animal">
                      <span className="material-symbols-outlined" aria-hidden="true">delete</span>
                    </button>

                    <img
                      className="editar-animal-preview-img"
                      src={foto.url}
                      alt={`Foto do animal: ${foto.nomeArquivo}`}
                    />

                    <span className="editar-animal-foto-nome">
                      {foto.nomeArquivo}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {erro ? <p className="editar-animal-erro">{erro}</p> : null}

        <footer className="editar-animal-actions">
          <button type="button" onClick={onCancelar}>
            Cancelar
          </button>

          <button type="button" onClick={salvarAnimal}>
            Salvar
          </button>
        </footer>
      </form>

      {cameraAberta ? (
        <div className="editar-animal-camera-modal" role="dialog" aria-modal="true" aria-label="Câmera para foto do animal">
          <div className="editar-animal-camera-conteudo">
            <div className="editar-animal-camera-topo">
              <h2>Tirar foto do animal</h2>
              <button type="button" onClick={fecharCamera} aria-label="Fechar câmera">×</button>
            </div>

            <div className="editar-animal-camera-preview">
              <video ref={videoCameraRef} autoPlay playsInline muted />
              {abrindoCamera ? <span>Abrindo câmera...</span> : null}
              {erroCamera ? <p>{erroCamera}</p> : null}
            </div>

            <div className="editar-animal-camera-acoes">
              <button type="button" onClick={fecharCamera}>Cancelar</button>
              <button type="button" onClick={capturarFotoDaCamera} disabled={abrindoCamera}>Capturar foto</button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
