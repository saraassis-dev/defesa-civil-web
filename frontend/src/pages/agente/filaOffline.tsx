import { useEffect, useMemo, useState } from "react";
import logoSecundaria from "../../../../assets/logosecundaria.svg";
import {
  OfflineService,
  type CadastroOffline
} from "../../services/offline.service";
import "../../styles/filaOffline.css";

type AbaFila = "pendentes" | "sincronizados" | "erros";

type FilaOfflineProps = {
  onVoltar?: () => void;
  onNovoCadastro?: () => void;
};

function formatarData(valor?: string) {
  // Datas da fila podem vir de gravação local, erro ou sincronização.
  if (!valor) return "Sem data";

  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return "Data inválida";

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(data);
}

function obterNome(cadastro: CadastroOffline) {
  return cadastro.responsavel?.nomeCompleto || cadastro.responsavel?.nome_completo || "Responsável sem nome";
}

function obterBairro(cadastro: CadastroOffline) {
  return cadastro.endereco?.bairro || "Bairro não informado";
}

function FilaVazia({ texto }: { texto: string }) {
  return <p className="fila-offline-vazia">{texto}</p>;
}

export default function FilaOffline({ onVoltar, onNovoCadastro }: FilaOfflineProps) {
  const [abaAtiva, setAbaAtiva] = useState<AbaFila>("pendentes");
  const [online, setOnline] = useState(() => (typeof navigator === "undefined" ? true : navigator.onLine));
  const [pendentes, setPendentes] = useState<CadastroOffline[]>([]);
  const [sincronizados, setSincronizados] = useState<CadastroOffline[]>([]);
  const [comErro, setComErro] = useState<CadastroOffline[]>([]);
  const [sincronizando, setSincronizando] = useState(false);

  const estatisticas = useMemo(() => ({
    pendentes: pendentes.length,
    sincronizados: sincronizados.length,
    erros: comErro.length
  }), [pendentes.length, sincronizados.length, comErro.length]);

  function atualizarTela() {
    // A tela lê diretamente do armazenamento local usado pela fila offline.
    setPendentes(OfflineService.obterPendentes());
    setSincronizados(OfflineService.obterSincronizados());
    setComErro(OfflineService.obterComErro());
  }

  useEffect(() => {
    atualizarTela();

    const atualizarConexao = () => setOnline(typeof navigator === "undefined" ? true : navigator.onLine);

    window.addEventListener("online", atualizarConexao);
    window.addEventListener("offline", atualizarConexao);
    window.addEventListener("georisco:fila-offline-atualizada", atualizarTela);

    return () => {
      window.removeEventListener("online", atualizarConexao);
      window.removeEventListener("offline", atualizarConexao);
      window.removeEventListener("georisco:fila-offline-atualizada", atualizarTela);
    };
  }, []);

  async function sincronizarAgora() {
    // Sincronização manual reaproveita a mesma rotina automática do serviço offline.
    setSincronizando(true);

    try {
      await OfflineService.sincronizarFilaPendente();
    } finally {
      atualizarTela();
      setSincronizando(false);
    }
  }

  function deletarCadastro(offlineId: string) {
    const confirmou = window.confirm("Deseja remover este cadastro da fila offline?");

    if (!confirmou) return;

    OfflineService.removerCadastro(offlineId);
    atualizarTela();
  }

  async function reenviarCadastro(offlineId: string) {
    OfflineService.marcarComoPendente(offlineId);
    atualizarTela();
    await sincronizarAgora();
  }

  return (
    <main className="fila-offline-page">
      <header className="fila-offline-topbar">
        <button className="fila-offline-voltar" type="button" onClick={onVoltar}>
          Voltar
        </button>

        <nav className="fila-offline-menu" aria-label="Atalhos do agente">
          <button type="button" onClick={onNovoCadastro}>
            <span aria-hidden="true">+</span> Cadastrar
          </button>
          <button className="ativa" type="button">
            Fila offline
          </button>
        </nav>

        <div className="fila-offline-logo-container">
          <img className="fila-offline-logo-nova" src={logoSecundaria} alt="GeoRisco" />
        </div>
      </header>

      <section className="fila-offline-header" aria-labelledby="fila-offline-titulo">
        <div className="fila-offline-title-row">
          <div>
            <h1 id="fila-offline-titulo">Fila Offline</h1>
            <p className="fila-offline-contadores">
              {estatisticas.pendentes} pendentes | {estatisticas.sincronizados} sincronizados | {estatisticas.erros} erro
            </p>
          </div>

          <span className={`fila-offline-conexao ${online ? "online" : "offline"}`}>
            <span aria-hidden="true" />
            {online ? "Online" : "Offline"}
          </span>
        </div>

        <button
          className="fila-offline-sync"
          type="button"
          onClick={sincronizarAgora}
          disabled={sincronizando || !online}
        >
          {sincronizando ? "Sincronizando..." : "Sincronizar Agora"}
        </button>
      </section>

      <nav className="fila-offline-tabs" aria-label="Status da fila offline">
        <button
          className={abaAtiva === "pendentes" ? "ativa pendentes" : "pendentes"}
          type="button"
          onClick={() => setAbaAtiva("pendentes")}
        >
          Pendentes
        </button>
        <button
          className={abaAtiva === "sincronizados" ? "ativa sincronizados" : "sincronizados"}
          type="button"
          onClick={() => setAbaAtiva("sincronizados")}
        >
          Sincronizados
        </button>
        <button
          className={abaAtiva === "erros" ? "ativa erros" : "erros"}
          type="button"
          onClick={() => setAbaAtiva("erros")}
        >
          Erros
        </button>
      </nav>

      {abaAtiva === "pendentes" && (
        <section className="fila-offline-lista pendentes" aria-label="Cadastros pendentes">
          {pendentes.length === 0 && <FilaVazia texto="Nenhum cadastro pendente." />}

          {pendentes.map((cadastro) => (
            <article className="fila-offline-card pendente" key={cadastro.offlineId}>
              <div className="fila-offline-card-info">
                <strong>{obterNome(cadastro)}</strong>
                <span>{obterBairro(cadastro)}</span>
                <span>Gravado em {formatarData(cadastro.dataGravacao)}</span>
                <small>{cadastro.offlineId}</small>
              </div>

              <button className="fila-offline-danger" type="button" onClick={() => deletarCadastro(cadastro.offlineId)}>
                Deletar
              </button>
            </article>
          ))}
        </section>
      )}

      {abaAtiva === "sincronizados" && (
        <section className="fila-offline-lista sincronizados" aria-label="Cadastros sincronizados">
          {sincronizados.length === 0 && <FilaVazia texto="Nenhum cadastro sincronizado." />}

          {sincronizados.map((cadastro) => (
            <article className="fila-offline-card sincronizado" key={cadastro.offlineId}>
              <div className="fila-offline-card-info">
                <strong>{obterNome(cadastro)}</strong>
                <span>{obterBairro(cadastro)}</span>
                <span>Sincronizado em {formatarData(cadastro.dataSincronização)}</span>
                <span>{cadastro.idMoradia ? `Moradia #${cadastro.idMoradia}` : "Moradia sincronizada"}</span>
                <small>{cadastro.offlineId}</small>
              </div>
            </article>
          ))}
        </section>
      )}

      {abaAtiva === "erros" && (
        <section className="fila-offline-lista erros" aria-label="Cadastros com erro">
          {comErro.length === 0 && <FilaVazia texto="Nenhum cadastro com erro." />}

          {comErro.map((cadastro) => (
            <article className="fila-offline-card erro" key={cadastro.offlineId}>
              <div className="fila-offline-card-info">
                <strong>{obterNome(cadastro)}</strong>
                <span>{obterBairro(cadastro)}</span>
                <span>Erro em {formatarData(cadastro.dataErro)}</span>
                <small>{cadastro.offlineId}</small>
              </div>

              <ul className="fila-offline-erros">
                {(cadastro.erros?.length ? cadastro.erros : ["Erro desconhecido"]).map((erro) => (
                  <li key={erro}>{erro}</li>
                ))}
              </ul>

              <div className="fila-offline-card-actions">
                <button type="button" onClick={() => reenviarCadastro(cadastro.offlineId)}>
                  Reenviar
                </button>
                <button className="fila-offline-danger" type="button" onClick={() => deletarCadastro(cadastro.offlineId)}>
                  Deletar
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
