import { NavLink } from 'react-router-dom'

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__bar">
        <NavLink to="/" className={() => 'brand'}>
          <span className="brand__mark" aria-hidden="true" />
          <span>Blog Filmes</span>
        </NavLink>
        <nav aria-label="Principal">
          <ul className="nav-list">
            <li>
              <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
                Posts
              </NavLink>
            </li>
            <li>
              <NavLink to="/new-post" className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
                Novo post
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
