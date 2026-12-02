import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('Blog Filmes', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('mostra o post inicial e o atalho para o conteúdo', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: 'Posts recentes' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Breaking Bad' })).toBeInTheDocument()
    expect(screen.getByText('Série · 2008–2013')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ir para o conteúdo' })).toHaveAttribute('href', '#conteudo')
    expect(document.title).toBe('Posts recentes · Blog Filmes')
  })

  it('apaga um post só depois da confirmação', async () => {
    const user = userEvent.setup()
    renderAt('/')
    await user.click(screen.getByRole('button', { name: /Excluir\s*Breaking Bad/ }))
    expect(screen.getByText('Excluir este post deste navegador?')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(screen.getByRole('heading', { name: 'Breaking Bad' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Excluir\s*Breaking Bad/ }))
    await user.click(screen.getByRole('button', { name: 'Excluir' }))
    expect(screen.getByRole('heading', { name: 'Nenhum post por aqui' })).toBeInTheDocument()
  })

  it('busca na amostra, salva o título e recusa duplicata', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/new-post')

    expect(screen.getByText(/amostra que vem com o projeto/)).toBeInTheDocument()
    expect(document.title).toBe('Novo post · Blog Filmes')

    await user.click(screen.getByRole('button', { name: 'Buscar' }))
    expect(screen.getByText('Digite um título para buscar.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Fechar aviso' }))
    expect(screen.queryByText('Digite um título para buscar.')).not.toBeInTheDocument()

    await user.type(screen.getByLabelText('Buscar filme ou série'), 'interestelar')
    await user.click(screen.getByRole('button', { name: 'Buscar' }))
    expect(await screen.findByRole('heading', { name: 'Interstellar' })).toBeInTheDocument()
    expect(screen.getByText('1 resultado')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: /Adicionar\s*Interstellar/ }))
    expect(await screen.findByRole('heading', { name: 'Posts recentes' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Interstellar' })).toBeInTheDocument()

    await user.click(screen.getAllByRole('link', { name: 'Novo post' })[0])
    await user.type(screen.getByLabelText('Buscar filme ou série'), 'interestelar')
    await user.click(screen.getByRole('button', { name: 'Buscar' }))
    await user.click(await screen.findByRole('button', { name: /Adicionar\s*Interstellar/ }))
    expect(screen.getByText(/já está nos seus posts/)).toBeInTheDocument()
  })

  it('avisa quando a amostra não tem o título', async () => {
    const user = userEvent.setup()
    renderAt('/new-post')
    await user.type(screen.getByLabelText('Buscar filme ou série'), 'zzzz-nao-existe')
    await user.click(screen.getByRole('button', { name: 'Buscar' }))
    expect(await screen.findByText(/Nenhum título da amostra/)).toBeInTheDocument()
  })

  it('consulta a OMDb de mentira quando a chave está definida', async () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' }
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        Response: 'True',
        Search: [{ Title: 'Amélie', Year: '2001', imdbID: 'tt0211915', Type: 'movie', Poster: 'N/A' }],
      }),
    })
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    renderAt('/new-post')

    expect(screen.queryByText(/amostra que vem com o projeto/)).not.toBeInTheDocument()
    await user.type(screen.getByLabelText('Buscar filme ou série'), 'Amelie')
    await user.click(screen.getByRole('button', { name: 'Buscar' }))
    expect(await screen.findByRole('heading', { name: 'Amélie' })).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith('https://www.omdbapi.com/?s=Amelie&apikey=test-key')
  })

  it('mostra a ficha da amostra e o link do IMDb', async () => {
    renderAt('/details-post/tt0245429')
    expect(await screen.findByRole('heading', { name: 'Spirited Away' })).toBeInTheDocument()
    expect(screen.getAllByText('Hayao Miyazaki').length).toBeGreaterThan(0)
    expect(screen.getByText(/amostra que acompanha o projeto/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver no IMDb' })).toHaveAttribute(
      'href',
      'https://www.imdb.com/title/tt0245429/',
    )
    expect(document.title).toBe('Spirited Away · Blog Filmes')
  })

  it('explica a chave quando o id não está na amostra', async () => {
    renderAt('/details-post/tt0000000')
    expect(await screen.findByText(/OMDB_API_KEY/)).toBeInTheDocument()
    expect(screen.queryByText(/amostra que acompanha/)).not.toBeInTheDocument()
  })

  it('renderiza a ficha devolvida pela OMDb', async () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' }
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          Title: 'Amélie',
          Year: '2001',
          Rated: 'R',
          Released: '08 Feb 2002',
          Runtime: '122 min',
          Genre: 'Comedy, Romance',
          Director: 'Jean-Pierre Jeunet',
          Writer: 'Guillaume Laurant',
          Actors: 'Audrey Tautou',
          Plot: 'Amélie decides to help those around her.',
          Language: 'French',
          Country: 'France',
          Awards: 'N/A',
          Poster: 'N/A',
          Ratings: [{ Source: 'Internet Movie Database', Value: '8.3/10' }],
          Metascore: 'N/A',
          imdbRating: '8.3',
          imdbVotes: '800000',
          imdbID: 'tt0211915',
          Type: 'movie',
          Response: 'True',
        }),
      }),
    )
    renderAt('/details-post/tt0211915')
    expect(await screen.findByRole('heading', { name: 'Amélie' })).toBeInTheDocument()
    expect(screen.getByText('Jean-Pierre Jeunet')).toBeInTheDocument()
    expect(screen.getByText('Nota IMDb 8.3')).toBeInTheDocument()
    expect(screen.queryByText(/amostra que acompanha/)).not.toBeInTheDocument()
  })

  it('mostra a página de endereço inexistente', () => {
    renderAt('/caminho-que-nao-existe')
    expect(screen.getByRole('heading', { name: 'Página não encontrada' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ir para os posts' })).toBeInTheDocument()
    expect(document.title).toBe('Página não encontrada · Blog Filmes')
  })
})
