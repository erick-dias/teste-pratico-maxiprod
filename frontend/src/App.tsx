import { useEffect, useState } from 'react'
import { listarPessoas } from './api/pessoas'
import { PessoaForm } from './components/PessoaForm'
import { PessoaList } from './components/PessoaList'
import type { Pessoa } from './types/Pessoa'
import './App.css'

function App() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    listarPessoas()
      .then(setPessoas)
      .catch((err) => setErro(err instanceof Error ? err.message : 'Erro ao carregar pessoas.'))
      .finally(() => setCarregando(false))
  }, [])

  function handlePessoaCriada(pessoa: Pessoa) {
    setPessoas((atual) => [...atual, pessoa])
  }

  function handlePessoaRemovida(id: number) {
    setPessoas((atual) => atual.filter((pessoa) => pessoa.id !== id))
  }

  return (
    <div className="app">
      <header className="cabecalho">
        <h1>Controle de Gastos Residenciais</h1>
      </header>

      <main>
        <section className="cartao">
          <h2>Pessoas</h2>
          <PessoaForm onPessoaCriada={handlePessoaCriada} />

          {erro && (
            <p className="erro" role="alert">
              {erro}
            </p>
          )}
          {carregando ? (
            <p>Carregando…</p>
          ) : (
            <PessoaList pessoas={pessoas} onPessoaRemovida={handlePessoaRemovida} />
          )}
        </section>
      </main>
    </div>
  )
}

export default App
