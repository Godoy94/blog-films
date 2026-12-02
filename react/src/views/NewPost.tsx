import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { Message } from '../components/Message'
import { posterUrl, typeLabel, type MovieShort } from '../models/movie'
import { isConfigured, searchMovies } from '../services/api'
import { getMovieById, postMovie } from '../services/db'

export function NewPost() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState<MovieShort[]>([])
  const [notice, setNotice] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [brokenPosters, setBrokenPosters] = useState<Set<string>>(new Set())
  const apiReady = isConfigured()

  useEffect(() => {
    document.title = 'Novo post · Blog Filmes'
  }, [])

  function emptyResultNotice(): string {
    if (apiReady) {
      return 'Nenhum título encontrado para essa busca.'
    }
    return 'Nenhum título da amostra combina com essa busca. Com a chave da OMDb, a pesquisa alcança o catálogo inteiro.'
  }

  async function onSearch(event: FormEvent) {
    event.preventDefault()
    setNotice('')
    setErrorMessage('')
    const term = searchTerm.trim()
    if (!term) {
      setLoading(false)
      setSearchResults([])
      setNotice('Digite um título para buscar.')
      return
    }

    setLoading(true)
    try {
      const results = await searchMovies(term)
      setSearchResults(results)
      setNotice(results.length === 0 ? emptyResultNotice() : '')
    } catch (error) {
      setSearchResults([])
      setErrorMessage(error instanceof Error && error.message ? error.message : 'Não foi possível buscar agora.')
    } finally {
      setLoading(false)
    }
  }

  function addMovie(movie: MovieShort) {
    setNotice('')
    setErrorMessage('')
    setLoading(true)
    try {
      if (getMovieById(movie.imdbID)) {
        setNotice(`"${movie.Title}" já está nos seus posts.`)
        return
      }
      postMovie(movie)
      navigate('/')
    } catch (error) {
      setErrorMessage(error instanceof Error && error.message ? error.message : 'Não foi possível salvar o post.')
    } finally {
      setLoading(false)
    }
  }

  function shownPoster(movie: MovieShort): string | null {
    if (brokenPosters.has(movie.imdbID)) {
      return null
    }
    return posterUrl(movie.Poster)
  }

  const resultLabel = searchResults.length === 1 ? '1 resultado' : `${searchResults.length} resultados`

  return (
    <section className="container page">
      <div className="page-heading">
        <div>
          <h1>Novo post</h1>
          <p className="lede">Busque um filme ou uma série e salve o título na sua lista.</p>
        </div>
        <Link to="/" className="btn btn-outline-secondary">
          Voltar
        </Link>
      </div>

      {!apiReady ? (
        <p className="note">
          Sem <code>OMDB_API_KEY</code>, a busca usa a amostra que vem com o projeto. Para o catálogo completo, copie <code>.env.example</code> para <code>.env</code>, preencha a chave e suba o servidor de novo. Na Vercel, cadastre a variável e gere um novo deploy. Os posts já salvos continuam disponíveis.
        </p>
      ) : null}

      <form className="search-panel" role="search" onSubmit={onSearch}>
        <label htmlFor="busca">Buscar filme ou série</label>
        <div className="search-form">
          <input
            id="busca"
            name="busca"
            type="search"
            className="form-control"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Ex.: Interestelar"
            disabled={loading}
            autoComplete="off"
          />
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Buscando…' : 'Buscar'}
          </button>
        </div>
      </form>

      {loading ? (
        <div className="loading-wrap">
          <LoadingSpinner />
        </div>
      ) : null}

      {notice ? <Message message={notice} onClose={() => setNotice('')} /> : null}
      {errorMessage ? <Message kind="danger" message={errorMessage} onClose={() => setErrorMessage('')} /> : null}

      {!loading && searchResults.length > 0 ? <p className="result-count">{resultLabel}</p> : null}

      {searchResults.length > 0 ? (
        <ul className="result-list">
          {searchResults.map((movie) => {
            const src = shownPoster(movie)
            return (
              <li key={movie.imdbID}>
                <article className="result">
                  <div className="result__media">
                    {src ? (
                      <img
                        src={src}
                        alt={`Pôster de ${movie.Title}`}
                        onError={() => setBrokenPosters((current) => new Set(current).add(movie.imdbID))}
                      />
                    ) : (
                      <div className="poster-fallback" role="img" aria-label={`Sem pôster para ${movie.Title}`}>
                        Sem pôster
                      </div>
                    )}
                  </div>
                  <div className="result__body">
                    <div>
                      <p className="eyebrow">
                        {typeLabel(movie.Type)} · {movie.Year}
                      </p>
                      <h2>{movie.Title}</h2>
                    </div>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => addMovie(movie)} disabled={loading}>
                      Adicionar<span className="visually-hidden"> {movie.Title}</span>
                    </button>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      ) : null}
    </section>
  )
}
