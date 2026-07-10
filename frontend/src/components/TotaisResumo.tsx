//tabela de totais

import type { TotaisGerais } from "../types/Totais";

interface TotaisResumoProps {
  totais: TotaisGerais;
}

function formatarValor(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function classeSaldo(saldo: number): string {
  return saldo >= 0 ? "saldo saldo-positivo" : "saldo saldo-negativo";
}

export function TotaisResumo({ totais }: TotaisResumoProps) {
  if (totais.pessoas.length === 0) {
    return (
      <p className="vazio">Cadastre pessoas e transações para ver os totais.</p>
    );
  }

  return (
    <table className="tabela">
      <thead>
        <tr>
          <th>Pessoa</th>
          <th>Receitas</th>
          <th>Despesas</th>
          <th>Saldo</th>
        </tr>
      </thead>
      <tbody>
        {totais.pessoas.map((pessoa) => (
          <tr key={pessoa.pessoaId}>
            <td>{pessoa.nome}</td>
            <td className="coluna-valor">
              {formatarValor(pessoa.totalReceitas)}
            </td>
            <td className="coluna-valor">
              {formatarValor(pessoa.totalDespesas)}
            </td>
            <td className={`coluna-valor ${classeSaldo(pessoa.saldo)}`}>
              {formatarValor(pessoa.saldo)}
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td>Total geral</td>
          <td className="coluna-valor">
            {formatarValor(totais.totalReceitas)}
          </td>
          <td className="coluna-valor">
            {formatarValor(totais.totalDespesas)}
          </td>
          <td className={`coluna-valor ${classeSaldo(totais.totalSaldo)}`}>
            {formatarValor(totais.totalSaldo)}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}
