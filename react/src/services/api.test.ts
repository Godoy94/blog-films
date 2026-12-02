import { afterEach, describe, expect, it, vi } from 'vitest'
import { getMovieDetails, isConfigured, searchMovies } from './api'

function mockFetch(body: unknown, ok = true) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok,
    json: async () => body,
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

describe('consulta à OMDb', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    window.__ENV = { OMDB_API_KEY: '' }
  })

  it('busca na amostra quando não há chave e não chama a rede', async () => {
    const fetchMock = mockFetch({})
    const movies = await searchMovies('interestelar')
    expect(isConfigured()).toBe(false)
    expect(movies.map((movie) => movie.Title)).toEqual(['Interstellar'])
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('explica quando o título não está na amostra', async () => {
    await expect(getMovieDetails('tt0000000')).rejects.toThrow(/OMDB_API_KEY/)
  })

  it('devolve a ficha da amostra para um id conhecido', async () => {
    const movie = await getMovieDetails('tt0245429')
    expect(movie.Title).toBe('Spirited Away')
    expect(movie.Director).toBe('Hayao Miyazaki')
  })

  it('consulta a OMDb quando a chave existe', async () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' }
    const fetchMock = mockFetch({
      Response: 'True',
      Search: [{ Title: 'Amélie', Year: '2001', imdbID: 'tt0211915', Type: 'movie', Poster: 'N/A' }],
    })

    const movies = await searchMovies('Amelie')
    expect(fetchMock).toHaveBeenCalledWith('https://www.omdbapi.com/?s=Amelie&apikey=test-key')
    expect(movies.map((movie) => movie.Title)).toEqual(['Amélie'])
  })

  it('trata título inexistente como lista vazia', async () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' }
    mockFetch({ Response: 'False', Error: 'Movie not found!' })
    await expect(searchMovies('zzzz')).resolves.toEqual([])
  })

  it('traduz uma chave inválida', async () => {
    window.__ENV = { OMDB_API_KEY: 'ruim' }
    mockFetch({ Response: 'False', Error: 'Invalid API key!' })
    await expect(searchMovies('Matrix')).rejects.toThrow(/inválida/)
  })

  it('carrega a ficha pela rede quando a chave existe', async () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' }
    mockFetch({
      Title: 'Amélie',
      Plot: 'Amélie decides to help those around her.',
      imdbID: 'tt0211915',
      Response: 'True',
    })
    const movie = await getMovieDetails('tt0211915')
    expect(movie.Plot).toContain('Amélie')
  })

  it('avisa quando a OMDb não responde', async () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' }
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    await expect(searchMovies('Matrix')).rejects.toThrow(/Não foi possível consultar/)
  })
})
