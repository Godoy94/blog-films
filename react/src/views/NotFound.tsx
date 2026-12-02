import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export function NotFound() {
  useEffect(() => {
    document.title = 'Página não encontrada · Blog Filmes'
  }, [])

  return (
    <section className="container empty">
      <h1>Página não encontrada</h1>
      <p>Esse endereço não leva a nenhuma página do Blog Filmes.</p>
      <Link to="/" className="btn btn-primary">
        Ir para os posts
      </Link>
    </section>
  )
}
