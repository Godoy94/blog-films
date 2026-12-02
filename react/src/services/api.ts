import { apiKey } from '../config'
import { findSample, searchSamples } from '../data/samples'
import type { MovieFull, MovieShort, OmdbSearchResponse } from '../models/movie'

const SAMPLE_MISS_MESSAGE =
  'Esse título não está na amostra local. Defina OMDB_API_KEY para buscar a ficha na OMDb.'

export function isConfigured(): boolean {
  return apiKey().length > 0
}

export async function searchMovies(searchTerm: string): Promise<MovieShort[]> {
  const key = apiKey()
  if (!key) {
    return searchSamples(searchTerm)
  }

  const url = `https://www.omdbapi.com/?s=${encodeURIComponent(searchTerm)}&apikey=${encodeURIComponent(key)}`
  const response = await fetchJson<OmdbSearchResponse>(url)
  if (response.Response === 'False') {
    if (response.Error === 'Movie not found!') {
      return []
    }
    throw new Error(translateError(response.Error))
  }
  return response.Search ?? []
}

export async function getMovieDetails(imdbID: string): Promise<MovieFull> {
  const key = apiKey()
  if (!key) {
    const sample = findSample(imdbID)
    if (!sample) {
      throw new Error(SAMPLE_MISS_MESSAGE)
    }
    return sample
  }

  const url = `https://www.omdbapi.com/?i=${encodeURIComponent(imdbID)}&plot=full&apikey=${encodeURIComponent(key)}`
  const movie = await fetchJson<MovieFull>(url)
  if (movie.Response === 'False') {
    throw new Error(translateError(movie.Error))
  }
  return movie
}

async function fetchJson<T>(url: string): Promise<T> {
  let response: Response
  try {
    response = await fetch(url)
  } catch {
    throw new Error('Não foi possível consultar a OMDb agora.')
  }
  if (!response.ok) {
    throw new Error('Não foi possível consultar a OMDb agora.')
  }
  return response.json() as Promise<T>
}

function translateError(error?: string): string {
  switch (error) {
    case 'Invalid API key!':
      return 'A chave da OMDb é inválida. Confira o valor de OMDB_API_KEY.'
    case 'Movie not found!':
      return 'Título não encontrado.'
    default:
      return error || 'Não foi possível consultar a OMDb agora.'
  }
}
