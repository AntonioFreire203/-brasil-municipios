import { MunicipioProvider } from './context/MunicipioContext'
import { SearchForm } from './components/SearchForm'
import { MunicipioList } from './components/MunicipioList'
import { MunicipioDetalhes } from './components/MunicipioDetalhes'
import { ErrorMessage } from './components/ErrorMessage'
import { LoadingSpinner } from './components/LoadingSpinner'

function App() {
  return (
    <MunicipioProvider>
      <div className="app">
        <header className="app-header">
          <h1>Brasil Municípios</h1>
          <p>Explore os municípios brasileiros via API do IBGE</p>
        </header>
        <main className="app-main">
          <SearchForm />
          <ErrorMessage />
          <LoadingSpinner />
          <MunicipioDetalhes />
          <MunicipioList />
        </main>
      </div>
    </MunicipioProvider>
  )
}

export default App
