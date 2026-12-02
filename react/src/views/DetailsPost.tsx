import { Fragment, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { Message } from '../components/Message'
import { hasValue, posterUrl, typeLabel, type MovieFull } from '../models/movie'
import { getMovieDetails, isConfigured } from '../services/api'

const fields: { label: string; key: keyof MovieFull }[] = [
  { label: 'Ano', key: 'Year' },
  { label: 'Classificação', key: 'Rated' },
  { label: 'Lançamento', key: 'Released' },
  { label: 'Duração', key: 'Runtime' },
  { label: 'Gênero', key: 'Genre' },
  { label: 'Direção', key: 'Director' },
  { label: 'Roteiro', key: 'Writer' },
  { label: 'Elenco', key: 'Actors' },
  { label: 'Idioma', key: 'Language' },
  { label: 'País', key: 'Country' },
  { label: 'Prêmios', key: 'Awards' },
]

export function DetailsPost() {
  const { imdbID = '' } = useParams()
  const [movie, setMovie] = useState<MovieFull | null>(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [posterBroken, setPosterBroken] = useState(false)
  const apiReady = isConfigured()

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setErrorMessage('')
    setMovie(null)
    setPosterBroken(false)
    document.title = 'Detalhes · Blog Filmes'

    getMovieDetails(imdbID)
      .then((result) => {
        if (cancelled) {
          return
        }
        setMovie(result)
        document.title = `${result.Title} · Blog Filmes`
      })
      .catch((error: unknown) => {
        if (cancelled) {
          return
        }
        setErrorMessage(error instanceof Error && error.message ? error.message : 'Não foi possível carregar os detalhes.')
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [imdbID])

  const src = !posterBroken && movie ? posterUrl(movie.Poster) : null

  return (
    <section className="container">
      <div className="page-heading">
        <div>
          {movie ? <p className="eyebrow">{typeLabel(movie.Type)}</p> : null}
          <h1>{movie?.Title || 'Detalhes'}</h1>
        </div>
        <Link to="/" className="btn btn-outline-secondary">
          Voltar
        </Link>
      </div>

      {loading ? <LoadingSpinner /> : null}
      {errorMessage ? <Message kind="danger" message={errorMessage} onClose={() => setErrorMessage('')} /> : null}

      {movie && !loading && !apiReady ? (
        <p className="note">
          Esta ficha veio da amostra que acompanha o projeto. Com <code>OMDB_API_KEY</code>, os detalhes são buscados na OMDb.
        </p>
      ) : null}

      {movie && !loading ? (
        <article className="detail">
          <div className="detail__poster">
            {src ? (
              <img src={src} alt={`Pôster de ${movie.Title}`} onError={() => setPosterBroken(true)} />
            ) : (
              <div className="poster-fallback" role="img" aria-label={`Sem pôster para ${movie.Title}`}>
                Sem pôster
              </div>
            )}
            {hasValue(movie.imdbRating) ? <p className="score">Nota IMDb {movie.imdbRating}</p> : null}
          </div>
          <div className="detail__copy">
            {hasValue(movie.Plot) ? <p className="plot">{movie.Plot}</p> : <p className="plot muted">Sinopse indisponível para este título.</p>}
            <dl className="meta-list">
              {fields.map(({ label, key }) => {
                const value = movie[key]
                if (typeof value !== 'string' || !hasValue(value)) {
                  return null
                }
                return (
                  <Fragment key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </Fragment>
                )
              })}
            </dl>
            {movie.Ratings?.length ? <h2>Notas</h2> : null}
            {movie.Ratings?.length ? (
              <ul className="ratings">
                {movie.Ratings.map((rating) => (
                  <li key={rating.Source}>
                    <span>{rating.Source}</span>
                    <strong>{rating.Value}</strong>
                  </li>
                ))}
              </ul>
            ) : null}
            {movie.imdbID ? (
              <p className="imdb-row">
                <a href={`https://www.imdb.com/title/${movie.imdbID}/`} target="_blank" rel="noopener noreferrer">
                  Ver no IMDb
                </a>
              </p>
            ) : null}
          </div>
        </article>
      ) : null}
    </section>
  )
}
