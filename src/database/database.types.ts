import {
  AnimalModel,
  AvaliacaoRiscoModel,
  ChefeFamiliaModel,
  EnderecoModel,
  FotoModel,
  InformacoesConstrucaoModel,
  MoradiaModel,
  PessoaModel,
  ProfissionalModel,
  UsuarioModel,
  VinculoMoradiaPessoaModel,
  VulnerabilidadeModel
} from './models';

// Formato compativel com o client tipado do Supabase.
// Row representa leitura, Insert representa criacao e Update usa Partial por padrao.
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

// Tipos de insercao removem campos gerados pelo banco, como ids e timestamps.
type NovoUsuario = Omit<UsuarioModel, 'id' | 'criado_em'>;
type NovoProfissional = Omit<ProfissionalModel, 'id' | 'criado_em'>;
type NovaMoradia = Omit<MoradiaModel, 'id' | 'data_criacao' | 'data_atualizacao' | 'data_ultima_confirmacao' | 'versao' | 'ultima_mutacao_cliente'>;
type NovoEndereco = Omit<EnderecoModel, 'id'>;
type NovaConstrucao = Omit<InformacoesConstrucaoModel, 'id'>;
type NovaAvaliacao = Omit<AvaliacaoRiscoModel, 'id'>;
type NovaPessoa = Omit<PessoaModel, 'id' | 'criado_em'>;
type NovoChefe = Omit<ChefeFamiliaModel, 'id'>;
type NovaVulnerabilidade = Omit<VulnerabilidadeModel, 'id'>;
type NovoAnimal = Omit<AnimalModel, 'id'>;
type NovaFoto = Omit<FotoModel, 'id'>;
type NovoVinculo = Omit<VinculoMoradiaPessoaModel, 'id' | 'data_alteracao' | 'data_inicio'>;

export type Database = {
  public: {
    // Nomes em maiusculo seguem exatamente as tabelas definidas na migracao SQL.
    Tables: {
      USUARIOS: Tabela<UsuarioModel, NovoUsuario>;
      PROFISSIONAL: Tabela<ProfissionalModel, NovoProfissional>;
      MORADIA: Tabela<MoradiaModel, NovaMoradia>;
      ENDERECO: Tabela<EnderecoModel, NovoEndereco>;
      INFORMACOES_CONSTRUCAO: Tabela<InformacoesConstrucaoModel, NovaConstrucao>;
      AVALIACAO_RISCO: Tabela<AvaliacaoRiscoModel, NovaAvaliacao>;
      PESSOA: Tabela<PessoaModel, NovaPessoa>;
      CHEFE_FAMILIA: Tabela<ChefeFamiliaModel, NovoChefe>;
      VULNERABILIDADE: Tabela<VulnerabilidadeModel, NovaVulnerabilidade>;
      ANIMAL: Tabela<AnimalModel, NovoAnimal>;
      FOTO: Tabela<FotoModel, NovaFoto>;
      VINCULO_MORADIA_PESSOA: Tabela<VinculoMoradiaPessoaModel, NovoVinculo>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
