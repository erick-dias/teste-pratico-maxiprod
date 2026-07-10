import { useEffect, useState } from 'react'
import { listarPessoas } from './api/pessoas'
import { listarTransacoes } from './api/transacoes'
import { buscarTotais } from './api/totais'
import { PessoaForm } from './components/PessoaForm'
import { PessoaList } from './components/PessoaList'
import { TransacaoForm } from './components/TransacaoForm'
import { TransacaoList } from './components/TransacaoList'
import { TotaisResumo } from './components/TotaisResumo'
import type { Pessoa } from './types/Pessoa'
import type { Transacao } from './types/Transacao'
import type { TotaisGerais } from './types/Totais'
import './App.css'

const TOTAIS_VAZIOS: TotaisGerais = { pessoas: [], totalReceitas: 0, totalDespesas: 0, totalSaldo: 0 }

function App() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([])
  const [transacoes, setTransacoes] = useState<Transacao[]>([])
  const [totais, setTotais] = useState<TotaisGerais>(TOTAIS_VAZIOS)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([listarPessoas(), listarTransacoes(), buscarTotais()])
      .then(([pessoasCarregadas, transacoesCarregadas, totaisCarregados]) => {
        setPessoas(pessoasCarregadas)
        setTransacoes(transacoesCarregadas)
        setTotais(totaisCarregados)
      })
      .catch((err) => setErro(err instanceof Error ? err.message : 'Erro ao carregar dados.'))
      .finally(() => setCarregando(false))
  }, [])

  // Os totais são sempre recalculados no backend (não temos essa lógica no
  // front). Sempre que algo muda receitas/despesas/pessoas, buscamos de novo.
  async function recarregarTotais() {
    try {
      setTotais(await buscarTotais())
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Erro ao carregar totais.')
    }
  }

  function handlePessoaCriada(pessoa: Pessoa) {
    setPessoas((atual) => [...atual, pessoa])
    void recarregarTotais()
  }

  function handlePessoaRemovida(id: number) {
    setPessoas((atual) => atual.filter((pessoa) => pessoa.id !== id))
    // As transações dessa pessoa já foram apagadas em cascata no backend;
    // aqui só espelhamos isso na tela sem precisar recarregar tudo.
    setTransacoes((atual) => atual.filter((transacao) => transacao.pessoaId !== id))
    void recarregarTotais()
  }

  function handleTransacaoCriada(transacao: Transacao) {
    setTransacoes((atual) => [...atual, transacao])
    void recarregarTotais()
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

        <section className="cartao">
          <h2>Totais</h2>
          {carregando ? <p>Carregando…</p> : <TotaisResumo totais={totais} />}
        </section>
      </main>
    </div>
  )
}

export default App
