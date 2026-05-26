import {
  AnimalModel,
  AvaliacaoRiscoModel,
  ChefeDeFamiliaModel,
  EnderecoModel,
  FotoModel,
  HistoricoAlteracaoModel,
  InformacoesConstrucaoModel,
  MembroModel,
  MoradiaModel,
  PessoaModel,
  ProfissionalModel,
  UsuarioModel,
  VulnerabilidadeModel
} from './models';

type Tabela<Row, Insert = Partial<Row>, Update = Partial<Row>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: Array<{
    foreignKeyName: string;
    columns: string[];
    referencedRelation: string;
    referencedColumns: string[];
  }>;
};

type NovoUsuario = Omit<UsuarioModel, 'id' | 'criado_em'>;
type NovoProfissional = Omit<ProfissionalModel, 'id' | 'criado_em'>;
type NovaMoradia = Omit<MoradiaModel, 'id' | 'data_criacao' | 'data_atualizacao' | 'data_ultima_confirmacao'>;
type NovoEndereco = Omit<EnderecoModel, 'id'>;
type NovaConstrucao = Omit<InformacoesConstrucaoModel, 'id'>;
type NovaAvaliacao = Omit<AvaliacaoRiscoModel, 'id'>;
type NovaPessoa = Omit<PessoaModel, 'id' | 'criado_em'>;
type NovoChefe = Omit<ChefeDeFamiliaModel, 'id'>;
type NovoMembro = Omit<MembroModel, 'id'>;
type NovaVulnerabilidade = Omit<VulnerabilidadeModel, 'id'>;
type NovoAnimal = Omit<AnimalModel, 'id'>;
type NovaFoto = Omit<FotoModel, 'id'>;
type NovoHistorico = Omit<HistoricoAlteracaoModel, 'id' | 'data_alteracao'>;

export type Database = {
  public: {
    Tables: {
      USUARIOS: Tabela<UsuarioModel, NovoUsuario>;
      PROFISSIONAL: Tabela<ProfissionalModel, NovoProfissional>;
      MORADIA: Tabela<MoradiaModel, NovaMoradia>;
      ENDERECO: Tabela<EnderecoModel, NovoEndereco>;
      INFORMACOES_CONSTRUCAO: Tabela<InformacoesConstrucaoModel, NovaConstrucao>;
      AVALIACAO_RISCO: Tabela<AvaliacaoRiscoModel, NovaAvaliacao>;
      PESSOA: Tabela<PessoaModel, NovaPessoa>;
      CHEFE_DE_FAMILIA: Tabela<ChefeDeFamiliaModel, NovoChefe>;
      MEMBRO: Tabela<MembroModel, NovoMembro>;
      VULNERABILIDADE: Tabela<VulnerabilidadeModel, NovaVulnerabilidade>;
      ANIMAL: Tabela<AnimalModel, NovoAnimal>;
      FOTO: Tabela<FotoModel, NovaFoto>;
      HISTORICO_ALTERACAO: Tabela<HistoricoAlteracaoModel, NovoHistorico>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
