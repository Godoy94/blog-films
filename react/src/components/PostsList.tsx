import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { posterUrl, typeLabel, type MovieShort } from '../models/movie'
import { deleteMovie, getMovies } from '../services/db'
import { LoadingSpinner } from './LoadingSpinner'
import { Message } from './Message'

export function PostsList() {
  const [movies, setMovies] = useState<MovieShort[]>([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  const [brokenPosters, setBrokenPosters] = useState<Set<string>>(new Set())

  function loadMovies() {
    setLoading(true)
    setErrorMessage('')
    try {
      setMovies(getMovies())
    } catch {
      setErrorMessage('Não foi possível carregar os posts.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMovies()
  }, [])

  function confirmDelete(movie: MovieShort) {
    if (!movie.id) {
      return
    }
    setLoading(true)
    try {
      deleteMovie(movie.id)
      setPendingDeleteId(null)
      setMovies(getMovies())
    } catch {
      setErrorMessage('Não foi possível excluir o post.')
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

  return (
    <>
      {errorMessage ? (
        <Message kind="danger" message={errorMessage} onClose={() => setErrorMessage('')} />
      ) : null}

      {loading ? (
        <div className="loading-wrap">
          <LoadingSpinner />
        </div>
      ) : null}

      {!loading && !errorMessage && movies.length === 0 ? (
        <div className="empty">
          <h2>Nenhum post por aqui</h2>
          <p>Busque um filme ou uma série e salve o primeiro post.</p>
          <Link to="/new-post" className="btn btn-primary">
            Buscar um título
          </Link>
        </div>
      ) : null}

      {!loading && movies.length > 0 ? (
        <ul className="post-list">
          {movies.map((movie) => {
            const src = shownPoster(movie)
            return (
              <li key={movie.id || movie.imdbID}>
                <article className="post-card">
                  <div className="post-card__media">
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
                  <div className="post-card__body">
                    <div>
                      <p className="eyebrow">
                        {typeLabel(movie.Type)} · {movie.Year}
                      </p>
                      <h2 className="post-card__title">{movie.Title}</h2>
                    </div>
                    {pendingDeleteId !== movie.id ? (
                      <div className="post-card__actions">
                        <Link className="btn btn-primary btn-sm" to={`/details-post/${movie.imdbID}`}>
                          Detalhes<span className="visually-hidden"> de {movie.Title}</span>
                        </Link>
                        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setPendingDeleteId(movie.id ?? null)}>
                          Excluir<span className="visually-hidden"> {movie.Title}</span>
                        </button>
                      </div>
                    ) : (
                      <div
                        className="confirm"
                        role="group"
                        aria-label={`Confirmar exclusão de ${movie.Title}`}
                        onKeyDown={(event) => {
                          if (event.key === 'Escape') {
                            setPendingDeleteId(null)
                          }
                        }}
                      >
                        <p>Excluir este post deste navegador?</p>
                        <button type="button" className="btn btn-danger btn-sm" onClick={() => confirmDelete(movie)}>
                          Excluir
                        </button>
                        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setPendingDeleteId(null)}>
                          Cancelar
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      ) : null}
    </>
  )
}
