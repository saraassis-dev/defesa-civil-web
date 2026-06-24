import api from "../services/api";

// Baixa o CSV gerado pelo backend sem trocar de página.
export async function baixarRelatorioCsv(nomeArquivo = "relatorio-familias.csv", params: Record<string, any> = {}) {
  const resposta = await api.get("/relatorios/exportar", {
    params,
    responseType: "blob",
  });

  const url = URL.createObjectURL(new Blob([resposta.data], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = nomeArquivo;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
