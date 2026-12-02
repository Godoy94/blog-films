import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PostsList } from '../components/PostsList'

export function Home() {
  useEffect(() => {
    document.title = 'Posts recentes · Blog Filmes'
  }, [])

  return (
    <section className="container">
      <div className="page-heading">
        <div>
          <h1>Posts recentes</h1>
          <p className="lede">Filmes e séries salvos neste navegador.</p>
        </div>
        <Link to="/new-post" className="btn btn-primary">
          Novo post
        </Link>
      </div>
      <PostsList />
    </section>
  )
}
