import { Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { DetailsPost } from './views/DetailsPost'
import { Home } from './views/Home'
import { NewPost } from './views/NewPost'
import { NotFound } from './views/NotFound'

export function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new-post" element={<NewPost />} />
          <Route path="/details-post/:imdbID" element={<DetailsPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>
            Fichas de filmes pela <a href="https://www.omdbapi.com/" rel="noopener noreferrer">OMDb API</a>. Posts salvos apenas neste navegador.
          </p>
        </div>
      </footer>
    </div>
  )
}
