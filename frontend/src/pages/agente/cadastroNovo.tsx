import { useState } from "react";
import iconeLogo from "../../assets/iconeLogoBranco.svg";
import { getCurrentLocation } from "../../helpers/geolocation.helper";
import "../../styles/cadastroNovo.css";

type CadastroNovoProps = {
  dados: any;
  onAtualizarDados: (novosDados: any) => void;
  onCancelar?: () => void;
  onProximo?: () => void;
};

function LogoTopo() {
  return (
    <div className="cadastro-logo" aria-label="GeoRisc">
      <span className="cadastro-logo-geo">GEO</span>
      <img className="cadastro-logo-icon" src={iconeLogo} alt="" aria-hidden="true" />
      <span className="cadastro-logo-risc">RISC</span>
    </div>
  );
}

function formatCoordinate(value: number) {
  return value.toFixed(6);
}

export default function CadastroNovo({ dados, onAtualizarDados, onCancelar, onProximo }: CadastroNovoProps) {
  const [mensagemGps, setMensagemGps] = useState("Localizacao ainda nao capturada.");
  const [capturandoGps, setCapturandoGps] = useState(false);
  const [modoManual, setModoManual] = useState(false);
  const [coordenadasManuais, setCoordenadasManuais] = useState({
    latitude: dados.endereco.coordenadas?.latitude ? String(dados.endereco.coordenadas.latitude) : "",
    longitude: dados.endereco.coordenadas?.longitude ? String(dados.endereco.coordenadas.longitude) : ""
  });

  const mudarCampoSubObjeto = (subObjeto: "endereco" | "responsavel" | "construcao", campo: string, valor: any) => {
    onAtualizarDados({
      [subObjeto]: {
        ...dados[subObjeto],
        [campo]: valor
      }
    });
  };

  async function sincronizarLocalizacao() {
    setCapturandoGps(true);
    setMensagemGps("Solicitando permissao e capturando coordenadas...");

    try {
      const location = await getCurrentLocation();

      onAtualizarDados({
        endereco: {
          ...dados.endereco,
          coordenadas: {
            latitude: location.latitude,
            longitude: location.longitude,
            accuracy: location.accuracy,
            capturadoEm: location.capturadoEm,
            origem: location.origem
          }
        }
      });

      setCoordenadasManuais({
        latitude: String(location.latitude),
        longitude: String(location.longitude),
      });
      setMensagemGps(
        location.origem === "cache"
          ? "Sem nova leitura do GPS. Usando a ultima coordenada salva neste navegador."
          : "Coordenadas capturadas com sucesso pelo GPS.",
      );
      setModoManual(false);
    } catch (error) {
      setMensagemGps(error instanceof Error ? error.message : "Nao foi possivel capturar a localizacao.");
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

    onAtualizarDados({
      endereco: {
        ...dados.endereco,
        coordenadas: {
          latitude,
          longitude,
          accuracy: null,
          capturadoEm: new Date().toISOString(),
          origem: "manual"
        }
      }
    });
    setMensagemGps("Coordenadas manuais prontas para salvar no cadastro.");
  }

  return (
    <main className="cadastro-novo-page">
      <header className="cadastro-topbar">
        <LogoTopo />
        <nav className="cadastro-etapas" aria-label="Etapas do cadastro">
          <button className="ativa" type="button">Residencia</button>
          <button type="button" onClick={onProximo}>Familia</button>
          <button type="button">Fotos</button>
        </nav>
      </header>

      <section className="cadastro-gps-card" aria-label="Status de sincronizacao do GPS">
        <div>
          <h2>Status de sincronizacao do GPS</h2>
          {dados.endereco.coordenadas ? (
            <div className="cadastro-gps-coordenadas">
              <p>Latitude: {formatCoordinate(dados.endereco.coordenadas.latitude)}</p>
              <p>Longitude: {formatCoordinate(dados.endereco.coordenadas.longitude)}</p>
              <span>
                Precisao:{" "}
                {dados.endereco.coordenadas.accuracy !== null ? `${Math.round(dados.endereco.coordenadas.accuracy)}m` : "nao informada"}
              </span>
              <span>Origem: {dados.endereco.coordenadas.origem === "cache" ? "ultima captura local" : "GPS do dispositivo"}</span>
              <span>Capturado em: {new Date(dados.endereco.coordenadas.capturadoEm).toLocaleString("pt-BR")}</span>
            </div>
          ) : (
            <p>{mensagemGps}</p>
          )}
          {dados.endereco.coordenadas ? <small>{mensagemGps}</small> : null}
        </div>

        <div className="cadastro-gps-actions">
          <button type="button" onClick={sincronizarLocalizacao} disabled={capturandoGps}>
            {capturandoGps ? "Capturando..." : "Sincronizar"}
          </button>
          <button
            type="button"
            onClick={() => {
              setModoManual((ativo) => !ativo);
            }}
          >
            Inserir Manual
          </button>
        </div>
      </section>

      {modoManual ? (
        <section className="cadastro-gps-manual" aria-label="Insercao manual das coordenadas">
          <label>
            <span>Latitude</span>
            <input
              type="number"
              step="any"
              value={coordenadasManuais.latitude}
              onChange={(event) => atualizarLocalizacaoManual("latitude", event.target.value)}
            />
          </label>
          <label>
            <span>Longitude</span>
            <input
              type="number"
              step="any"
              value={coordenadasManuais.longitude}
              onChange={(event) => atualizarLocalizacaoManual("longitude", event.target.value)}
            />
          </label>
        </section>
      ) : null}

      <form className="cadastro-form" onSubmit={(e) => e.preventDefault()}>

        <section className="cadastro-section">
          <h1>Localizacao da Residencia</h1>
          <div className="cadastro-grid">
            <label className="cadastro-field">
              <span>Logradouro (Rua) *</span>
              <input
                type="text"
                value={dados.endereco.rua}
                onChange={(e) => mudarCampoSubObjeto("endereco", "rua", e.target.value)}
              />
            </label>
            <label className="cadastro-field meio">
              <span>Número *</span>
              <input
                type="text"
                value={dados.endereco.numero}
                onChange={(e) => mudarCampoSubObjeto("endereco", "numero", e.target.value)}
              />
            </label>
            <label className="cadastro-field meio">
              <span>Complemento</span>
              <input
                type="text"
                value={dados.endereco.complemento}
                onChange={(e) => mudarCampoSubObjeto("endereco", "complemento", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Bairro/Região *</span>
              <input
                type="text"
                value={dados.endereco.bairro}
                onChange={(e) => {
                  const valorTratado = e.target.value.replace(",", "."); mudarCampoSubObjeto("responsavel", "renda", Number(valorTratado) || 0);
                }}
              />
            </label>
            <label className="cadastro-field">
              <span>Condição de Ocupação</span>
              <input
                type="text"
                value={dados.construcao.condicaoOcupacao}
                onChange={(e) => mudarCampoSubObjeto("construcao", "condicaoOcupacao", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Tempo de Residência</span>
              <input
                type="text"
                value={dados.construcao.tempoResidencia}
                onChange={(e) => mudarCampoSubObjeto("construcao", "tempoResidencia", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Tipo de Construção *</span>
              <input
                type="text"
                value={dados.construcao.tipoConstrucao}
                onChange={(e) => mudarCampoSubObjeto("construcao", "tipoConstrucao", e.target.value)}
              />
            </label>
          </div>
        </section>

        <section className="cadastro-section">
          <h2>Responsável Familiar</h2>
          <div className="cadastro-grid">
            <label className="cadastro-field">
              <span>Nome Completo *</span>
              <input
                type="text"
                value={dados.responsavel.nomeCompleto}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "nomeCompleto", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Nome Social *</span>
              <input
                type="text"
                value={dados.responsavel.nomeSocial}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "nomeSocial", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Apelido *</span>
              <input
                type="text"
                value={dados.responsavel.apelido}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "apelido", e.target.value)}
              />
            </label>
          </div>

          <fieldset className="cadastro-opcoes">
            <legend>Sexo</legend>
            <div>
              {[
                { label: "Masculino", valor: "masculino" },
                { label: "Feminino", valor: "feminino" },
                { label: "Prefiro não responder", valor: "nao_informado" }
              ].map((opcao) => (
                <label key={opcao.valor}>
                  <input
                    type="radio"
                    name="sexo-responsavel"
                    checked={dados.responsavel.sexo === opcao.valor}
                    onChange={() => mudarCampoSubObjeto("responsavel", "sexo", opcao.valor)}
                  />
                  {opcao.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="cadastro-grid" style={{ marginTop: "15px" }}>
            <label className="cadastro-field">
              <span>CPF</span>
              <input
                type="text"
                value={dados.responsavel.cpf}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "cpf", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Renda</span>
              <input
                type="number"
                value={dados.responsavel.renda}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "renda", Number(e.target.value))}
              />
            </label>
            <label className="cadastro-field">
              <span>Data de Nascimento *</span>
              <input
                type="date"
                value={dados.responsavel.dataNascimento}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "dataNascimento", e.target.value)}
              />
            </label>
          </div>

          <fieldset className="cadastro-opcoes">
            <legend>Situação Ocupacional</legend>
            <div>
              {["Estudante", "Aposentado", "Autônomo", "Empregado"].map((opcao) => (
                <label key={opcao}>
                  <input
                    type="radio"
                    name="situacao-ocupacional"
                    checked={dados.responsavel.profissao === opcao}
                    onChange={() => mudarCampoSubObjeto("responsavel", "profissao", opcao)}
                  />
                  {opcao}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="cadastro-grid" style={{ marginTop: "15px" }}>
            <label className="cadastro-field">
              <span>Parentesco *</span>
              <input
                type="text"
                value={dados.responsavel.parentesco || ""}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "parentesco", e.target.value)}
                placeholder="Ex: Chefe da Família"
              />
            </label>
            <label className="cadastro-field">
              <span>Escolaridade</span>
              <input
                type="text"
                value={dados.responsavel.escolaridade}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "escolaridade", e.target.value)}
              />
            </label>
          </div>

          <fieldset className="cadastro-opcoes">
            <legend>Status de Vida</legend>
            <div>
              {[
                { label: "Falecido", valor: "falecido" },
                { label: "Vivo", valor: "ativo" },
                { label: "Desaparecido", valor: "desaparecido" }
              ].map((opcao) => (
                <label key={opcao.valor}>
                  <input
                    type="radio"
                    name="status-vida"
                    checked={dados.responsavel.statusVida === opcao.valor}
                    onChange={() => mudarCampoSubObjeto("responsavel", "statusVida", opcao.valor)}
                  />
                  {opcao.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="cadastro-grid" style={{ marginTop: "15px" }}>
            <label className="cadastro-field">
              <span>Telefone / Contato</span>
              <input
                type="text"
                value={dados.responsavel.telefone}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "telefone", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>E-mail</span>
              <input
                type="email"
                value={dados.responsavel.email || ""}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "email", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Telefone de Emergência</span>
              <input
                type="text"
                value={dados.responsavel.telefoneEmergencia || ""}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "telefoneEmergencia", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Nome da Mãe</span>
              <input
                type="text"
                value={dados.responsavel.nomeMae || ""}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "nomeMae", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Nome do Pai</span>
              <input
                type="text"
                value={dados.responsavel.nomePai || ""}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "nomePai", e.target.value)}
              />
            </label>
          </div>

          <fieldset className="cadastro-opcoes">
            <legend>Raça</legend>
            <div>
              {["Pretos", "Pardos", "Brancos", "Indígenas", "Amarelos"].map((opcao) => {
                const valorMapeado = opcao.toUpperCase().replace("OS", "").replace("AS", "");
                return (
                  <label key={opcao}>
                    <input
                      type="radio"
                      name="raca-responsavel"
                      checked={dados.responsavel.corRaca === valorMapeado}
                      onChange={() => mudarCampoSubObjeto("responsavel", "corRaca", valorMapeado)}
                    />
                    {opcao}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="cadastro-grid" style={{ marginTop: "15px" }}>
            <label className="cadastro-field">
              <span>NIS</span>
              <input
                type="text"
                value={dados.responsavel.nis || ""}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "nis", e.target.value)}
              />
            </label>
          </div>

          <fieldset className="cadastro-opcoes">
            <legend>Estado Civil</legend>
            <div>
              {["Solteiro", "Casado", "Viúvo", "Divorciado"].map((opcao) => (
                <label key={opcao}>
                  <input
                    type="radio"
                    name="estado-civil"
                    checked={dados.responsavel.estadoCivil === opcao.toLowerCase()}
                    onChange={() => mudarCampoSubObjeto("responsavel", "estadoCivil", opcao.toLowerCase())}
                  />
                  {opcao}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="cadastro-opcoes">
            <legend>Tem Veículo</legend>
            <div>
              {[
                { label: "Sim", valor: "sim" },
                { label: "Não", valor: "nao" }
              ].map((opcao) => (
                <label key={opcao.valor}>
                  <input
                    type="radio"
                    name="possui-veiculo"
                    checked={dados.responsavel.possuiVeiculo === opcao.valor}
                    onChange={() => mudarCampoSubObjeto("responsavel", "possuiVeiculo", opcao.valor)}
                  />
                  {opcao.label}
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <footer className="cadastro-actions">
          <button type="button" onClick={onCancelar}>Cancelar</button>
          <button type="button" onClick={onProximo}>Proximo</button>
        </footer>
      </form>
    </main>
  );
}