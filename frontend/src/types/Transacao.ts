export type TipoTransacao = 'Despesa' | 'Receita'

export interface Transacao {
  id: number
  descricao: string
  valor: number
  tipo: TipoTransacao
  pessoaId: number
  pessoaNome: string
}

export interface NovaTransacao {
  descricao: string
  valor: number
  tipo: TipoTransacao
  pessoaId: number
}
