export interface PessoaTotal {
  pessoaId: number;
  nome: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface TotaisGerais {
  pessoas: PessoaTotal[];
  totalReceitas: number;
  totalDespesas: number;
  totalSaldo: number;
}
