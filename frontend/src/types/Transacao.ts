export type TipoTransacao = "Despesa" | "Receita";

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  pessoaId: number;
  pessoaNome: string;
}

// Espelha o CriarTransacaoDto do backend (o que eu mando no POST).
export interface NovaTransacao {
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  pessoaId: number;
}
