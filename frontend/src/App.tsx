import { useEffect, useState } from 'react'
import { listarPessoas } from './api/pessoas'
import { listarTransacoes } from './api/transacoes'
import { PessoaForm } from './components/PessoaForm'
import { PessoaList } from './components/PessoaList'
import { TransacaoForm } from './components/TransacaoForm'
import { TransacaoList } from './components/TransacaoList'
import type { Pessoa } from './types/Pessoa'
import type { Transacao } from './types/Transacao'
import './App.css'

function App() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([])
  const [transacoes, setTransacoes] = useState<Transacao[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([listarPessoas(), listarTransacoes()])
      .then(([pessoasCarregadas, transacoesCarregadas]) => {
        setPessoas(pessoasCarregadas)
        setTransacoes(transacoesCarregadas)
      })
      .catch((err) => setErro(err instanceof Error ? err.message : 'Erro ao carregar dados.'))
      .finally(() => setCarregando(false))
  }, [])

  function handlePessoaCriada(pessoa: Pessoa) {
    setPessoas((atual) => [...atual, pessoa])
  }

  function handlePessoaRemovida(id: number) {
    setPessoas((atual) => atual.filter((pessoa) => pessoa.id !== id))
    // As transações dessa pessoa já foram apagadas em cascata no backend;
    // aqui só espelhamos isso na tela sem precisar recarregar tudo.
    setTransacoes((atual) => atual.filter((transacao) => transacao.pessoaId !== id))
  }

  function handleTransacaoCriada(transacao: Transacao) {
    setTransacoes((atual) => [...atual, transacao])
  }

  return (
    <div className="app">
      <header className="cabecalho">
        <h1>Controle de Gastos Residenciais</h1>
      </header>

      <main>
        {erro && (
          <p className="erro" role="alert">
            {erro}
          </p>
        )}

        <section className="cartao">
          <h2>Pessoas</h2>
          <PessoaForm onPessoaCriada={handlePessoaCriada} />
          {carregando ? (
            <p>Carregando…</p>
          ) : (
            <PessoaList pessoas={pessoas} onPessoaRemovida={handlePessoaRemovida} />
          )}
        </section>

        <section className="cartao">
          <h2>Transações</h2>
          {carregando ? (
            <p>Carregando…</p>
          ) : (
            <>
              <TransacaoForm pessoas={pessoas} onTransacaoCriada={handleTransacaoCriada} />
              <TransacaoList transacoes={transacoes} />
            </>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
