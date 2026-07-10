//tabela de pessoas cadastradas
import { useState } from "react";
import { deletarPessoa } from "../api/pessoas";
import type { Pessoa } from "../types/Pessoa";

interface PessoaListProps {
  pessoas: Pessoa[];
  onPessoaRemovida: (id: number) => void;
}

export function PessoaList({ pessoas, onPessoaRemovida }: PessoaListProps) {
  const [removendoId, setRemovendoId] = useState<number | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  async function handleRemover(id: number, nome: string) {
    const confirmado = window.confirm(
      `Remover "${nome}"? As transações dessa pessoa também serão apagadas.`,
    );
    if (!confirmado) return;

    setErro(null);
    setRemovendoId(id);
    try {
      await deletarPessoa(id);
      onPessoaRemovida(id);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao remover pessoa.");
    } finally {
      setRemovendoId(null);
    }
  }

  if (pessoas.length === 0) {
    return <p className="vazio">Nenhuma pessoa cadastrada ainda.</p>;
  }

  return (
    <div>
      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
      <table className="tabela">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Idade</th>
            <th aria-label="Ações" />
          </tr>
        </thead>
        <tbody>
          {pessoas.map((pessoa) => (
            <tr key={pessoa.id}>
              <td>{pessoa.nome}</td>
              <td>{pessoa.idade}</td>
              <td className="coluna-acao">
                <button
                  type="button"
                  className="botao-secundario"
                  onClick={() => handleRemover(pessoa.id, pessoa.nome)}
                  disabled={removendoId === pessoa.id}
                >
                  {removendoId === pessoa.id ? "Removendo…" : "Remover"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
