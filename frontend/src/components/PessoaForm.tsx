//forms de cadastro de pessoa
import { useState, type FormEvent } from "react";
import { criarPessoa } from "../api/pessoas";
import type { Pessoa } from "../types/Pessoa";

interface PessoaFormProps {
  onPessoaCriada: (pessoa: Pessoa) => void;
}

export function PessoaForm({ onPessoaCriada }: PessoaFormProps) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const nomeLimpo = nome.trim();
    const idadeNumero = Number(idade);

    if (!nomeLimpo) {
      setErro("Informe o nome.");
      return;
    }
    if (idade === "" || !Number.isInteger(idadeNumero) || idadeNumero < 0) {
      setErro("Informe uma idade válida.");
      return;
    }

    setErro(null);
    setEnviando(true);
    try {
      const pessoa = await criarPessoa({ nome: nomeLimpo, idade: idadeNumero });
      onPessoaCriada(pessoa);
      // limpa o formulário depois de salvar
      setNome("");
      setIdade("");
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao cadastrar pessoa.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <div className="campo">
        <label htmlFor="pessoa-nome">Nome</label>
        <input
          id="pessoa-nome"
          type="text"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          placeholder="Nome da pessoa"
        />
      </div>

      <div className="campo campo-curto">
        <label htmlFor="pessoa-idade">Idade</label>
        <input
          id="pessoa-idade"
          type="number"
          min={0}
          value={idade}
          onChange={(event) => setIdade(event.target.value)}
          placeholder="Idade"
        />
      </div>

      <button type="submit" disabled={enviando}>
        {enviando ? "Cadastrando…" : "Cadastrar"}
      </button>

      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
    </form>
  );
}
