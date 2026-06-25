// Reexporta a validação offline compartilhada com o backend para manter as regras iguais.
export {
  CONDICOES_OCUPACAO_VALIDAS,
  GRAUS_RISCO_VALIDOS,
  PARENTESCOS_VALIDOS,
  SEXOS_VALIDOS,
  TIPOS_CONSTRUCAO_VALIDOS,
  USOS_IMOVEL_VALIDOS,
  validarCadastroParaOffline
} from "../../../src/validators/familia-offline.validator";
