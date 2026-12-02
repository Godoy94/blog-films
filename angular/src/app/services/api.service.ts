import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { findSample, searchSamples } from '../data/samples';
import { MovieFull, MovieShort, OmdbSearchResponse } from '../models/movie';

const SAMPLE_MISS_MESSAGE =
  'Esse título não está na amostra local. Defina OMDB_API_KEY para buscar a ficha na OMDb.';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private apiUrl = 'https://www.omdbapi.com/';

  constructor(private http: HttpClient) {}

  isConfigured(): boolean {
    return this.apiKey().length > 0;
  }

  searchMovies(searchTerm: string): Observable<MovieShort[]> {
    const key = this.apiKey();
    if (!key) {
      return of(searchSamples(searchTerm));
    }

    const url = `${this.apiUrl}?s=${encodeURIComponent(searchTerm)}&apikey=${encodeURIComponent(key)}`;
    return this.http.get<OmdbSearchResponse>(url).pipe(
      map((response) => {
        if (response.Response === 'False') {
          if (response.Error === 'Movie not found!') {
            return [];
          }
          throw new Error(this.translateError(response.Error));
        }
        return response.Search ?? [];
      })
    );
  }

  getMovieDetails(imdbID: string): Observable<MovieFull> {
    const key = this.apiKey();
    if (!key) {
      const sample = findSample(imdbID);
      if (!sample) {
        return throwError(() => new Error(SAMPLE_MISS_MESSAGE));
      }
      return of(sample);
    }

    const url = `${this.apiUrl}?i=${encodeURIComponent(imdbID)}&plot=full&apikey=${encodeURIComponent(key)}`;
    return this.http.get<MovieFull>(url).pipe(
      map((movie) => {
        if (movie.Response === 'False') {
          throw new Error(this.translateError(movie.Error));
        }
        return movie;
      })
    );
  }

  private apiKey(): string {
    return (window.__ENV?.OMDB_API_KEY ?? '').trim();
  }

  private translateError(error?: string): string {
    switch (error) {
      case 'Invalid API key!':
        return 'A chave da OMDb é inválida. Confira o valor de OMDB_API_KEY.';
      case 'Movie not found!':
        return 'Título não encontrado.';
      default:
        return error || 'Não foi possível consultar a OMDb agora.';
    }
  }
}
