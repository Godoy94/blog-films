import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import db from '../data/db.json';
import { MovieShort } from '../models/movie';

const STORAGE_KEY = 'blog-filmes.posts';
const seedPosts: MovieShort[] = db.posts;

@Injectable({
  providedIn: 'root',
})
export class DbService {
  private memory: MovieShort[] | null = null;

  constructor() {
    if (this.safeRead() === null) {
      this.write(seedPosts.map((movie) => ({ ...movie })));
    }
  }

  getMovies(): Observable<MovieShort[]> {
    return of(this.read());
  }

  postMovie(movie: MovieShort): Observable<MovieShort> {
    const posts = this.read();
    if (posts.some((item) => item.imdbID === movie.imdbID)) {
      return throwError(() => new Error('Esse título já está nos seus posts.'));
    }

    const saved: MovieShort = {
      Title: movie.Title,
      Year: movie.Year,
      imdbID: movie.imdbID,
      Type: movie.Type,
      Poster: movie.Poster,
      id: movie.id || this.createId(),
    };
    this.write([saved, ...posts]);
    return of(saved);
  }

  deleteMovie(id: string): Observable<void> {
    this.write(this.read().filter((movie) => movie.id !== id));
    return of(undefined);
  }

  getMovieById(imdbID: string): Observable<MovieShort | null> {
    return of(this.read().find((movie) => movie.imdbID === imdbID) ?? null);
  }

  private read(): MovieShort[] {
    return this.safeRead() ?? [];
  }

  private safeRead(): MovieShort[] | null {
    if (this.memory) {
      return this.memory.map((movie) => ({ ...movie }));
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) {
        return null;
      }
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed as MovieShort[];
    } catch {
      return this.memory;
    }
  }

  private write(movies: MovieShort[]): void {
    this.memory = movies.map((movie) => ({ ...movie }));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.memory));
    } catch {
      // Storage can be blocked or full. The in-memory list still updates this session.
    }
  }

  private createId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return Math.random().toString(16).slice(2, 10);
  }
}
