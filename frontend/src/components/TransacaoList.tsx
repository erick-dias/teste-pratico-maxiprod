//tabela com todas as transacoes
import type { Transacao } from "../types/Transacao";

interface TransacaoListProps {
  transacoes: Transacao[];
}

// mascara para real
function formatarValor(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function TransacaoList({ transacoes }: TransacaoListProps) {
  if (transacoes.length === 0) {
    return <p className="vazio">Nenhuma transação cadastrada ainda.</p>;
  }

  return (
    <table className="tabela">
      <thead>
        <tr>
          <th>Pessoa</th>
          <th>Descrição</th>
          <th>Tipo</th>
          <th>Valor</th>
        </tr>
      </thead>
      <tbody>
        {transacoes.map((transacao) => (
          <tr key={transacao.id}>
            <td>{transacao.pessoaNome}</td>
            <td>{transacao.descricao}</td>
            <td>
              {/* etiqueta colorida: vermelho pra despesa, verde pra receita */}
              <span
                className={`etiqueta etiqueta-${transacao.tipo.toLowerCase()}`}
              >
                {transacao.tipo}
              </span>
            </td>
            <td className="coluna-valor">{formatarValor(transacao.valor)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
