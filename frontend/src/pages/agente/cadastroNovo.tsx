import { useEffect, useRef, useState } from "react";
import { aplicarEstadoVisualCampos } from "../../helpers/camposVisuais.helper";
import { dataNascimentoParaISO, formatarCep, formatarCpf, formatarMoedaRealInput, formatarTelefone, somenteDigitos } from "../../helpers/mascaras.helper";
import { normalizarTextoAoDigitar } from "../../helpers/texto.helper";
import { getCurrentLocation, watchCurrentLocation, type GeolocationData } from "../../helpers/geolocation.helper";
import "../../styles/cadastroNovo.css";
import logoSecundaria from "../../../../assets/logosecundaria.svg";

type CadastroNovoProps = {
  dados: any;
  onAtualizarDados: (novosDados: any) => void;
  onCancelar?: () => void;
  onProximo?: () => void;
  onIrFotos?: () => void;
  onSalvarCadastro?: () => void;
};

// Cabeçalho visual reutilizado nas etapas do cadastro do agente.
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

function formatCoordinate(value: number) {
  return value.toFixed(6);
}

function possuiCoordenadasValidas(coordenadas: any) {
  // Latitude e longitude precisam existir e respeitar os limites geográficos aceitos.
  if (coordenadas?.latitude === null || coordenadas?.latitude === undefined || coordenadas?.latitude === "" ||
      coordenadas?.longitude === null || coordenadas?.longitude === undefined || coordenadas?.longitude === "") return false;
  const latitude = Number(coordenadas?.latitude);
  const longitude = Number(coordenadas?.longitude);
  return Number.isFinite(latitude) && Number.isFinite(longitude) &&
    latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180;
}

function formatarEstado(valor: string) {
  return valor
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z]/g, "")
    .slice(0, 2)
    .toUpperCase();
}

export default function CadastroNovo({ dados, onAtualizarDados, onCancelar, onProximo, onIrFotos, onSalvarCadastro }: CadastroNovoProps) {
  const pararMonitoramentoGpsRef = useRef<(() => void) | null>(null);
  const [mensagemGps, setMensagemGps] = useState(
    possuiCoordenadasValidas(dados.endereco.coordenadas)
      ? "Localização sincronizada e pronta para o cadastro."
      : "Localização ainda não capturada."
  );
  const [capturandoGps, setCapturandoGps] = useState(false);
  const [modoManual, setModoManual] = useState(false);
  const [erroGps, setErroGps] = useState(false);
  const [coordenadasManuais, setCoordenadasManuais] = useState({
    latitude: dados.endereco.coordenadas?.latitude ? String(dados.endereco.coordenadas.latitude) : "",
    longitude: dados.endereco.coordenadas?.longitude ? String(dados.endereco.coordenadas.longitude) : ""
  });

  useEffect(() => {
    return aplicarEstadoVisualCampos(".cadastro-novo-page");
  }, [dados, modoManual, coordenadasManuais]);

  useEffect(() => {
    return () => {
      pararMonitoramentoGpsRef.current?.();
    };
  }, []);

  const mudarCampoSubObjeto = (subObjeto: "endereco" | "responsavel" | "construcao" | "moradia", campo: string, valor: any) => {
    onAtualizarDados({
      [subObjeto]: {
        ...dados[subObjeto],
        [campo]: valor
      }
    });
  };

  const mudarCampoTexto = (subObjeto: "endereco" | "responsavel" | "construcao" | "moradia", campo: string, valor: string) => {
    mudarCampoSubObjeto(subObjeto, campo, normalizarTextoAoDigitar(valor));
  };

  const mudarCamposVulnerabilidade = (campos: Record<string, any>) => {
    onAtualizarDados({
      responsavel: {
        ...dados.responsavel,
        vulnerabilidade: {
          ...dados.responsavel.vulnerabilidade,
          ...campos,
        },
      },
    });
  };

  function avancarParaFamilia() {
    onProximo?.();
  }

  function irParaFotos() {
    onIrFotos?.();
  }

  function salvarLocalizacaoGps(location: GeolocationData) {
    onAtualizarDados({
      endereco: {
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
  }

  function pararMonitoramentoGps() {
    pararMonitoramentoGpsRef.current?.();
    pararMonitoramentoGpsRef.current = null;
  }

  async function sincronizarLocalizacao() {
    setCapturandoGps(true);
    setMensagemGps("Solicitando permissão e capturando coordenadas do GPS do dispositivo...");

    try {
      // O helper centraliza permissão, cache e tratamento das APIs de geolocalização do navegador.
      const location = await getCurrentLocation({ allowCachedLocation: false });

      salvarLocalizacaoGps(location);
      pararMonitoramentoGps();
      pararMonitoramentoGpsRef.current = watchCurrentLocation({
        minDistanceMeters: 2,
        onLocationChange: (novaLocalizacao) => {
          salvarLocalizacaoGps(novaLocalizacao);
          setMensagemGps("GPS ativo: coordenadas atualizadas após deslocamento de pelo menos 2 metros.");
          setErroGps(false);
        },
        onError: (mensagem) => {
          setMensagemGps(`${mensagem} Se estiver sem sinal de GPS, insira as coordenadas manualmente.`);
        },
      });

      setMensagemGps("Coordenadas capturadas. GPS ativo para atualizar quando houver deslocamento de 2 metros.");
      setErroGps(false);
      setModoManual(false);
    } catch (error) {
      const mensagem = error instanceof Error ? error.message : "Não foi possível capturar a localização.";
      setMensagemGps(`${mensagem} Se estiver sem sinal de GPS, insira as coordenadas manualmente.`);
    } finally {
      setCapturandoGps(false);
    }
  }

  function atualizarLocalizacaoManual(campo: "latitude" | "longitude", valor: string) {
    pararMonitoramentoGps();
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

    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      setErroGps(true);
      setMensagemGps("Use uma latitude entre -90 e 90 e uma longitude entre -180 e 180.");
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
        },
        localizacaoManual: true,
        justificativaLocalizacaoManual: "Coordenadas inseridas manualmente em atendimento offline."
      }
    });
    setMensagemGps("Coordenadas manuais prontas para salvar no cadastro.");
    setErroGps(false);
  }

  return (
    <main className="cadastro-novo-page">
      <header className="cadastro-topbar cadastro-fluxo-topbar">
        <LogoTopo />
        <nav className="cadastro-etapas" aria-label="Etapas do cadastro">
          <button className="ativa" type="button">Residência</button>
          <button type="button" onClick={avancarParaFamilia}>Família</button>
          <button type="button" onClick={irParaFotos}>Fotos</button>
        </nav>
        <div className="cadastro-topbar-actions">
          <button type="button" onClick={onCancelar}>Voltar</button>
          <button type="button" onClick={avancarParaFamilia}>Avançar</button>
        </div>
      </header>

      <form className="cadastro-form" onSubmit={(e) => e.preventDefault()}>

        {/* Campos de endereço, localização e condições da residência. */}
        <section className="cadastro-section">
          <h1>Localização da Residência</h1>
          <div className="cadastro-grid">
            <label className="cadastro-field">
              <span>Logradouro (Rua)</span>
              <input
                type="text"
                value={dados.endereco.rua}
                placeholder="Rua Vianas"
                onChange={(e) => mudarCampoTexto("endereco", "rua", e.target.value)}
              />
            </label>
            <label className="cadastro-field meio">
              <span>Número</span>
              <input
                type="text"
                value={dados.endereco.numero}
                placeholder="123"
                onChange={(e) => mudarCampoSubObjeto("endereco", "numero", e.target.value)}
              />
            </label>
            <label className="cadastro-field meio">
              <span>Complemento</span>
              <input
                type="text"
                value={dados.endereco.complemento}
                placeholder="Casa 2"
                onChange={(e) => mudarCampoTexto("endereco", "complemento", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Bairro/Região <strong>*</strong><span className="cadastro-required-text">Campo obrigatório</span></span>
              <input
                type="text"
                value={dados.endereco.bairro}
                placeholder="Vianas"
                onChange={(e) => mudarCampoTexto("endereco", "bairro", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Cidade</span>
              <input
                type="text"
                value={dados.endereco.cidade}
                placeholder="Santo André"
                onChange={(e) => mudarCampoTexto("endereco", "cidade", e.target.value)}
              />
            </label>
            <label className="cadastro-field meio">
              <span>Estado</span>
              <input
                type="text"
                value={dados.endereco.estado}
                maxLength={2}
                placeholder="SP"
                onChange={(e) => mudarCampoSubObjeto("endereco", "estado", formatarEstado(e.target.value))}
              />
            </label>
            <label className="cadastro-field meio">
              <span>País</span>
              <input
                type="text"
                value={dados.endereco.pais}
                placeholder="Brasil"
                onChange={(e) => mudarCampoTexto("endereco", "pais", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>CEP</span>
              <input
                type="text"
                value={formatarCep(dados.endereco.cep)}
                inputMode="numeric"
                maxLength={9}
                placeholder="00000-000"
                onChange={(e) => mudarCampoSubObjeto("endereco", "cep", formatarCep(e.target.value))}
              />
            </label>
            <label className="cadastro-field">
              <span>Ponto de referência</span>
              <input
                type="text"
                value={dados.endereco.referencia}
                placeholder="Próximo à escola municipal"
                onChange={(e) => mudarCampoTexto("endereco", "referencia", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Condição de Ocupação</span>
              <select
                value={dados.construcao.condicaoOcupacao}
                onChange={(e) => mudarCampoSubObjeto("construcao", "condicaoOcupacao", e.target.value)}
              >
                <option value="">Selecione</option>
                <option value="proprio">Próprio</option>
                <option value="alugado">Alugado</option>
                <option value="cedido">Cedido</option>
                <option value="irregular">Irregular</option>
                <option value="invasao">Invasão</option>
              </select>
            </label>
            <label className="cadastro-field">
              <span>Tempo de Residência</span>
              <input
                type="text"
                value={dados.construcao.tempoResidencia}
                placeholder="5 anos"
                onChange={(e) => mudarCampoTexto("construcao", "tempoResidencia", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Tipo de Construção <strong>*</strong><span className="cadastro-required-text">Campo obrigatório</span></span>
              <select
                value={dados.construcao.tipoConstrucao}
                onChange={(e) => {
                  const tipoConstrucao = e.target.value;
                  onAtualizarDados({
                    construcao: {
                      ...dados.construcao,
                      tipoConstrucao,
                      tipoConstrucaoOutro: tipoConstrucao === "outro" ? dados.construcao.tipoConstrucaoOutro : "",
                    },
                  });
                }}
              >
                <option value="">Selecione</option>
                <option value="alvenaria">Alvenaria</option>
                <option value="madeira">Madeira</option>
                <option value="misto">Misto</option>
                <option value="metalica">Metálica</option>
                <option value="outro">Outro</option>
              </select>
            </label>
            {dados.construcao.tipoConstrucao === "outro" ? (
              <label className="cadastro-field">
                <span>Descreva o tipo de construção</span>
                <input
                  type="text"
                  value={dados.construcao.tipoConstrucaoOutro ?? ""}
                  placeholder="Ex: Taipa"
                  onChange={(e) => mudarCampoTexto("construcao", "tipoConstrucaoOutro", e.target.value)}
                />
              </label>
            ) : null}
            <label className="cadastro-field">
              <span>Possui veículo?</span>
              <select
                value={dados.moradia.possuiVeiculo === null ? "" : String(dados.moradia.possuiVeiculo)}
                onChange={(e) => {
                  const value = e.target.value === "" ? null : e.target.value === "true";
                  mudarCampoSubObjeto("moradia", "possuiVeiculo", value);
                }}
              >
                <option value="">Selecione</option>
                <option value="true">Sim</option>
                <option value="false">Não</option>
              </select>
            </label>
          </div>
        </section>

        {/* Dados pessoais e operacionais do responsável familiar. */}
        <section className="cadastro-section">
          <h2>Responsável Familiar</h2>
          <div className="cadastro-grid">
            <label className="cadastro-field">
              <span>Nome Completo <strong>*</strong><span className="cadastro-required-text">Campo obrigatório</span></span>
              <input
                type="text"
                value={dados.responsavel.nomeCompleto}
                placeholder="Maria Silva Santos"
                onChange={(e) => mudarCampoTexto("responsavel", "nomeCompleto", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Nome Social</span>
              <input
                type="text"
                value={dados.responsavel.nomeSocial}
                placeholder="Maria"
                onChange={(e) => mudarCampoTexto("responsavel", "nomeSocial", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Apelido</span>
              <input
                type="text"
                value={dados.responsavel.apelido ?? ""}
                placeholder="Maria"
                onChange={(e) => mudarCampoTexto("responsavel", "apelido", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>CPF</span>
              <input
                type="text"
                value={formatarCpf(dados.responsavel.cpf)}
                inputMode="numeric"
                maxLength={14}
                placeholder="000.000.000-00"
                onChange={(e) => mudarCampoSubObjeto("responsavel", "cpf", formatarCpf(e.target.value))}
              />
            </label>
            <label className="cadastro-field">
              <span>Data de Nascimento <strong>*</strong><span className="cadastro-required-text">Campo obrigatório</span></span>
              <input
                type="date"
                value={dataNascimentoParaISO(dados.responsavel.dataNascimento)}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "dataNascimento", e.target.value)}
              />
            </label>
            <label className="cadastro-field meio telefone-field">
              <span>Telefone / Contato <strong>*</strong><span className="cadastro-required-text">Campo obrigatório</span></span>
              <input
                type="text"
                value={formatarTelefone(dados.responsavel.telefone)}
                inputMode="numeric"
                maxLength={15}
                placeholder="(00) 00000-0000"
                onChange={(e) => mudarCampoSubObjeto("responsavel", "telefone", formatarTelefone(e.target.value))}
              />
            </label>
            <label className="cadastro-field meio telefone-field">
              <span>Telefone de emergência</span>
              <input
                type="text"
                value={formatarTelefone(dados.responsavel.telefoneEmergencia)}
                inputMode="numeric"
                maxLength={15}
                placeholder="(00) 00000-0000"
                onChange={(e) => mudarCampoSubObjeto("responsavel", "telefoneEmergencia", formatarTelefone(e.target.value))}
              />
            </label>
            <label className="cadastro-field">
              <span>E-mail</span>
              <input
                type="email"
                value={dados.responsavel.email}
                placeholder="nome@email.com"
                onChange={(e) => mudarCampoSubObjeto("responsavel", "email", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Escolaridade</span>
              <select
                value={dados.responsavel.escolaridade}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "escolaridade", e.target.value)}
              >
                <option value="">Selecione</option>
                <option value="ensino_fundamental_incompleto">Ensino fundamental incompleto</option>
                <option value="ensino_fundamental_completo">Ensino fundamental completo</option>
                <option value="ensino_medio_incompleto">Ensino médio incompleto</option>
                <option value="ensino_medio_completo">Ensino médio completo</option>
                <option value="ensino_superior_incompleto">Ensino superior incompleto</option>
                <option value="ensino_superior_completo">Ensino superior completo</option>
              </select>
            </label>
            <label className="cadastro-field">
              <span>Renda Bruta Mensal</span>
              <input
                type="text"
                inputMode="decimal"
                value={formatarMoedaRealInput(dados.responsavel.renda)}
                placeholder="R$ 0,00"
                onChange={(e) => mudarCampoSubObjeto("responsavel", "renda", formatarMoedaRealInput(e.target.value))}
              />
            </label>
            <label className="cadastro-field">
              <span>Nome da mãe</span>
              <input
                type="text"
                value={dados.responsavel.nomeMae}
                placeholder="Ana Silva Santos"
                onChange={(e) => mudarCampoTexto("responsavel", "nomeMae", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>Nome do pai</span>
              <input
                type="text"
                value={dados.responsavel.nomePai}
                placeholder="José Silva Santos"
                onChange={(e) => mudarCampoTexto("responsavel", "nomePai", e.target.value)}
              />
            </label>
            <label className="cadastro-field">
              <span>NIS</span>
              <input
                type="text"
                value={dados.responsavel.nis}
                inputMode="numeric"
                maxLength={11}
                placeholder="00000000000"
                onChange={(e) => mudarCampoSubObjeto("responsavel", "nis", somenteDigitos(e.target.value, 11))}
              />
            </label>
            <label className="cadastro-field">
              <span>Estado civil</span>
              <select
                value={dados.responsavel.estadoCivil}
                onChange={(e) => {
                  mudarCampoSubObjeto("responsavel", "estadoCivil", e.target.value);
                }}
              >
                <option value="solteiro">Solteiro</option>
                <option value="casado">Casado</option>
                <option value="divorciado">Divorciado</option>
                <option value="viuvo">Viúvo</option>
                <option value="uniao_estavel">União estável</option>
                <option value="outro">Outro</option>
              </select>
            </label>
            <label className="cadastro-field">
              <span>Raça</span>
              <select
                value={dados.responsavel.corRaca}
                onChange={(e) => mudarCampoSubObjeto("responsavel", "corRaca", e.target.value)}
              >
                <option value="branca">Branca</option>
                <option value="preta">Preta</option>
                <option value="parda">Parda</option>
                <option value="amarela">Amarela</option>
                <option value="indigena">Indígena</option>
                <option value="nao_informado">Não informado</option>
              </select>
            </label>
          </div>

          {/* Seleção simplificada de gênero */}
          <fieldset className="cadastro-opcoes">
            <legend>Gênero <strong className="cadastro-required">*</strong><span className="cadastro-required-text">Campo obrigatório</span></legend>
            <div>
              {["masculino", "feminino", "nao_informado"].map((opcao) => (
                <label key={opcao}>
                  <input
                    type="radio"
                    name="sexo-responsavel"
                    checked={dados.responsavel.sexo === opcao}
                    onChange={() => mudarCampoSubObjeto("responsavel", "sexo", opcao)}
                  />
                  {opcao === "nao_informado" ? "Prefiro não responder" : opcao.charAt(0).toUpperCase() + opcao.slice(1)}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="cadastro-opcoes">
            <legend>Gestante / Lactante</legend>
            <div>
              <label>
                <input
                  type="checkbox"
                  checked={Boolean(dados.responsavel.vulnerabilidade?.gestante)}
                  onChange={(e) => {
                    mudarCamposVulnerabilidade({
                      gestante: e.target.checked,
                      periodoGestacional: e.target.checked ? dados.responsavel.vulnerabilidade?.periodoGestacional ?? "" : "",
                    });
                  }}
                />
                Gestante
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={Boolean(dados.responsavel.vulnerabilidade?.lactante)}
                  onChange={(e) => {
                    mudarCamposVulnerabilidade({
                      lactante: e.target.checked,
                      periodoAmamentacao: e.target.checked ? dados.responsavel.vulnerabilidade?.periodoAmamentacao ?? "" : "",
                    });
                  }}
                />
                Lactante
              </label>
            </div>
          </fieldset>

          <div className="cadastro-grid">
            {dados.responsavel.vulnerabilidade?.gestante ? (
              <label className="cadastro-field">
                <span>Tempo de gestação</span>
                <input
                  type="text"
                  value={dados.responsavel.vulnerabilidade?.periodoGestacional ?? ""}
                  placeholder="20 semanas"
                  onChange={(e) => mudarCamposVulnerabilidade({ periodoGestacional: normalizarTextoAoDigitar(e.target.value) })}
                />
              </label>
            ) : null}

            {dados.responsavel.vulnerabilidade?.lactante ? (
              <label className="cadastro-field">
                <span>Tempo de lactante</span>
                <input
                  type="text"
                  value={dados.responsavel.vulnerabilidade?.periodoAmamentacao ?? ""}
                  placeholder="3 meses"
                  onChange={(e) => mudarCamposVulnerabilidade({ periodoAmamentacao: normalizarTextoAoDigitar(e.target.value) })}
                />
              </label>
            ) : null}
          </div>
        </section>

        <section className={`cadastro-gps-card${erroGps ? " com-erro" : ""}`} aria-labelledby="cadastro-gps-titulo">
          <div className="cadastro-gps-header">
            <div>
              <span className="cadastro-gps-etiqueta">Etapa obrigatória</span>
              <h2 id="cadastro-gps-titulo">Localização por GPS <strong aria-label="obrigatório">*</strong></h2>
              <p>Confirme a posição desta residência antes de avançar.</p>
            </div>
            <span className={`cadastro-gps-status ${possuiCoordenadasValidas(dados.endereco.coordenadas) ? "sincronizado" : "pendente"}`}>
              {possuiCoordenadasValidas(dados.endereco.coordenadas) ? "✓ Sincronizada" : "! Pendente"}
            </span>
          </div>

          {possuiCoordenadasValidas(dados.endereco.coordenadas) ? (
            <div className="cadastro-gps-coordenadas">
              <p><span>Latitude</span><strong>{formatCoordinate(Number(dados.endereco.coordenadas.latitude))}</strong></p>
              <p><span>Longitude</span><strong>{formatCoordinate(Number(dados.endereco.coordenadas.longitude))}</strong></p>
              <span>Precisão: {dados.endereco.coordenadas.accuracy !== null && dados.endereco.coordenadas.accuracy !== undefined && Number.isFinite(Number(dados.endereco.coordenadas.accuracy)) ? `${Math.round(Number(dados.endereco.coordenadas.accuracy))} m` : "não informada"}</span>
              <span>Origem: {dados.endereco.coordenadas.origem === "manual" ? "inserção manual" : dados.endereco.coordenadas.origem === "cache" ? "última captura local" : "GPS do dispositivo"}</span>
            </div>
          ) : null}

          <p className="cadastro-gps-feedback" role="status">{mensagemGps}</p>

          <div className="cadastro-gps-actions">
            <button type="button" onClick={sincronizarLocalizacao} disabled={capturandoGps}>
              {capturandoGps ? "Capturando..." : possuiCoordenadasValidas(dados.endereco.coordenadas) ? "Sincronizar novamente" : "Sincronizar GPS"}
            </button>
            <button type="button" className="secundario" onClick={() => setModoManual((ativo) => !ativo)} aria-expanded={modoManual}>
              {modoManual ? "Fechar inserção manual" : "Inserir manualmente"}
            </button>
          </div>

          {modoManual ? (
            <div className="cadastro-gps-manual" aria-label="Inserção manual das coordenadas">
              <label><span>Latitude *</span><input type="number" step="any" min="-90" max="90" required value={coordenadasManuais.latitude} placeholder="-23.6638" onChange={(event) => atualizarLocalizacaoManual("latitude", event.target.value)} /></label>
              <label><span>Longitude *</span><input type="number" step="any" min="-180" max="180" required value={coordenadasManuais.longitude} placeholder="-46.5383" onChange={(event) => atualizarLocalizacaoManual("longitude", event.target.value)} /></label>
            </div>
          ) : null}
        </section>
      </form>
      <button className="salvar-cadastro-fixo" type="button" onClick={onSalvarCadastro}>Salvar cadastro</button>
    </main>
  );
}
