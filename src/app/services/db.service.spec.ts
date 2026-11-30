import { TestBed } from '@angular/core/testing';
import { DbService } from './db.service';
import { MovieShort } from '../models/movie';

describe('DbService', () => {
  let service: DbService;

  beforeEach(() => {
    localStorage.removeItem('blog-filmes.posts');
    TestBed.configureTestingModule({});
    service = TestBed.inject(DbService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should seed Breaking Bad when storage is empty', () => {
    let titles: string[] = [];
    service.getMovies().subscribe((movies) => {
      titles = movies.map((movie) => movie.Title);
    });
    expect(titles).toEqual(['Breaking Bad']);
  });

  it('should save a new movie and refuse a duplicate', () => {
    const movie: MovieShort = {
      Title: 'Interestelar',
      Year: '2014',
      imdbID: 'tt0816692',
      Type: 'movie',
      Poster: 'N/A'
    };

    let saved = false;
    service.postMovie(movie).subscribe(() => {
      saved = true;
    });
    expect(saved).toBeTrue();

    let duplicate = '';
    service.postMovie(movie).subscribe({
      error: (error: Error) => {
        duplicate = error.message;
      }
    });
    expect(duplicate).toContain('já está');

    let count = 0;
    service.getMovies().subscribe((movies) => {
      count = movies.length;
    });
    expect(count).toBe(2);
  });

  it('should delete a post by id', () => {
    let id = '';
    service.getMovies().subscribe((movies) => {
      id = movies[0].id || '';
    });

    service.deleteMovie(id).subscribe();

    let remaining = -1;
    service.getMovies().subscribe((movies) => {
      remaining = movies.length;
    });
    expect(remaining).toBe(0);
  });
});
