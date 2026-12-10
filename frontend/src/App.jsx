//App trata de apresentar os dados e faz chama a api.js
import { useEffect, useState } from 'react'
import { getTerapias } from './services/api'
import './App.css'

function App() {
  const [terapias, setTerapias] = useState([])
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarTerapias() {
      try {
        const dados = await getTerapias()
        setTerapias(dados)
      } catch (erro) {
        setErro('Não foi possível carregar as terapias. Confirma que a API está a correr.')
        console.error(erro)
      } finally {
        setACarregar(false)
      }
    }

    carregarTerapias()
  }, [])

  return (
      <main>
        <h1>Terapias</h1>

        {aCarregar && <p>A carregar terapias...</p>}

        {erro && <p role="alert">{erro}</p>}

        {!aCarregar && !erro && terapias.length === 0 && (
            <p>Não existem terapias disponíveis.</p>
        )}

        {!aCarregar && !erro && terapias.length > 0 && (
            <ul>
              {terapias.map((terapia) => (
                  <li key={terapia.id}>
                    <h2>{terapia.nome}</h2>
                    <p>Categoria: {terapia.categoria}</p>
                  </li>
              ))}
            </ul>
        )}
      </main>
  )
}

export default App