import { beforeEach, describe, expect, it } from 'vitest'
import type { MovieShort } from '../models/movie'
import { deleteMovie, getMovies, postMovie, resetDbForTests } from './db'

const interstellar: MovieShort = {
  Title: 'Interstellar',
  Year: '2014',
  imdbID: 'tt0816692',
  Type: 'movie',
  Poster: 'N/A',
}

describe('posts salvos', () => {
  beforeEach(() => {
    resetDbForTests()
  })

  it('começa com Breaking Bad quando o navegador ainda não tem lista', () => {
    expect(getMovies().map((movie) => movie.Title)).toEqual(['Breaking Bad'])
  })

  it('salva um título novo e recusa a repetição', () => {
    const saved = postMovie(interstellar)
    expect(saved.Title).toBe('Interstellar')
    expect(saved.id).toBeTruthy()

    expect(() => postMovie(interstellar)).toThrow(/já está/)
    expect(getMovies()).toHaveLength(2)
  })

  it('apaga um post pelo id', () => {
    const [seed] = getMovies()
    deleteMovie(seed.id || '')
    expect(getMovies()).toHaveLength(0)
  })

  it('mantém a lista na memória se o localStorage falhar', () => {
    const original = Storage.prototype.setItem
    Storage.prototype.setItem = () => {
      throw new Error('cheio')
    }
    try {
      postMovie(interstellar)
      expect(getMovies()[0].Title).toBe('Interstellar')
    } finally {
      Storage.prototype.setItem = original
    }
  })
})
