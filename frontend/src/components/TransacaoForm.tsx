import { useEffect, useState, type FormEvent } from 'react'
import { criarTransacao } from '../api/transacoes'
import type { Pessoa } from '../types/Pessoa'
import type { TipoTransacao, Transacao } from '../types/Transacao'

interface TransacaoFormProps {
  pessoas: Pessoa[]
  onTransacaoCriada: (transacao: Transacao) => void
}

export function TransacaoForm({ pessoas, onTransacaoCriada }: TransacaoFormProps) {
  const [pessoaId, setPessoaId] = useState('')
  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')
  const [tipo, setTipo] = useState<TipoTransacao>('Despesa')
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  const pessoaSelecionada = pessoas.find((pessoa) => pessoa.id === Number(pessoaId))
  const pessoaMenorDeIdade = pessoaSelecionada !== undefined && pessoaSelecionada.idade < 18

  // Se o usuário trocar para uma pessoa menor de idade enquanto "Receita"
  // está selecionado, volta pra "Despesa" automaticamente (regra de negócio
  // real do backend: menor de 18 anos só pode ter despesas).
  useEffect(() => {
    if (pessoaMenorDeIdade && tipo === 'Receita') {
      setTipo('Despesa')
    }
  }, [pessoaMenorDeIdade, tipo])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const valorNumero = Number(valor)

    if (!pessoaId) {
      setErro('Selecione a pessoa.')
      return
    }
    if (!descricao.trim()) {
      setErro('Informe a descrição.')
      return
    }
    if (!valor || Number.isNaN(valorNumero) || valorNumero <= 0) {
      setErro('Informe um valor maior que zero.')
      return
    }

    setErro(null)
    setEnviando(true)
    try {
      const transacao = await criarTransacao({
        descricao: descricao.trim(),
        valor: valorNumero,
        tipo,
        pessoaId: Number(pessoaId),
      })
      onTransacaoCriada(transacao)
      setDescricao('')
      setValor('')
      setTipo('Despesa')
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Erro ao cadastrar transação.')
    } finally {
      setEnviando(false)
    }
  }

  if (pessoas.length === 0) {
    return <p className="vazio">Cadastre uma pessoa antes de lançar transações.</p>
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <div className="campo">
        <label htmlFor="transacao-pessoa">Pessoa</label>
        <select
          id="transacao-pessoa"
          value={pessoaId}
          onChange={(event) => setPessoaId(event.target.value)}
        >
          <option value="">Selecione…</option>
          {pessoas.map((pessoa) => (
            <option key={pessoa.id} value={pessoa.id}>
              {pessoa.nome} ({pessoa.idade} anos)
            </option>
          ))}
        </select>
      </div>

      <div className="campo">
        <label htmlFor="transacao-descricao">Descrição</label>
        <input
          id="transacao-descricao"
          type="text"
          value={descricao}
          onChange={(event) => setDescricao(event.target.value)}
          placeholder="Ex: Supermercado"
        />
      </div>

      <div className="campo campo-curto">
        <label htmlFor="transacao-valor">Valor</label>
        <input
          id="transacao-valor"
          type="number"
          min={0.01}
          step="0.01"
          value={valor}
          onChange={(event) => setValor(event.target.value)}
          placeholder="Valor"
        />
      </div>

      <div className="campo campo-curto">
        <label htmlFor="transacao-tipo">Tipo</label>
        <select
          id="transacao-tipo"
          value={tipo}
          onChange={(event) => setTipo(event.target.value as TipoTransacao)}
        >
          <option value="Despesa">Despesa</option>
          <option value="Receita" disabled={pessoaMenorDeIdade}>
            Receita
          </option>
        </select>
      </div>

      <button type="submit" disabled={enviando}>
        {enviando ? 'Lançando…' : 'Lançar'}
      </button>

      {pessoaMenorDeIdade && (
        <p className="dica">Pessoa menor de 18 anos: só é possível cadastrar despesas.</p>
      )}
      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
    </form>
  )
}
