import seed from '../data/db.json'
import type { MovieShort } from '../models/movie'

const STORAGE_KEY = 'blog-filmes.posts'
const seedPosts = seed.posts as MovieShort[]

let memory: MovieShort[] | null = null

export function resetDbForTests(): void {
  memory = null
  localStorage.removeItem(STORAGE_KEY)
}

function read(): MovieShort[] {
  return safeRead() ?? []
}

function safeRead(): MovieShort[] | null {
  if (memory) {
    return memory.map((movie) => ({ ...movie }))
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) {
      return null
    }
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }
    return parsed as MovieShort[]
  } catch {
    return memory
  }
}

function write(movies: MovieShort[]): void {
  memory = movies.map((movie) => ({ ...movie }))
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memory))
  } catch {
    // Storage can be blocked or full. The in-memory list still updates this session.
  }
}

function ensureSeed(): void {
  if (safeRead() === null) {
    write(seedPosts.map((movie) => ({ ...movie })))
  }
}

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return Math.random().toString(16).slice(2, 10)
}

export function getMovies(): MovieShort[] {
  ensureSeed()
  return read()
}

export function postMovie(movie: MovieShort): MovieShort {
  ensureSeed()
  const posts = read()
  if (posts.some((item) => item.imdbID === movie.imdbID)) {
    throw new Error('Esse título já está nos seus posts.')
  }

  const saved: MovieShort = {
    Title: movie.Title,
    Year: movie.Year,
    imdbID: movie.imdbID,
    Type: movie.Type,
    Poster: movie.Poster,
    id: movie.id || createId(),
  }
  write([saved, ...posts])
  return saved
}

export function deleteMovie(id: string): void {
  ensureSeed()
  write(read().filter((movie) => movie.id !== id))
}

export function getMovieById(imdbID: string): MovieShort | null {
  ensureSeed()
  return read().find((movie) => movie.imdbID === imdbID) ?? null
}
