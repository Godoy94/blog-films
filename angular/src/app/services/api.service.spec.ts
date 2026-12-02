import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiService } from './api.service';
import { MovieFull } from '../models/movie';

describe('ApiService', () => {
  let service: ApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    window.__ENV = { OMDB_API_KEY: '' };
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(ApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should search the bundled sample when the key is missing', () => {
    let titles: string[] = [];
    service.searchMovies('interestelar').subscribe((movies) => {
      titles = movies.map((movie) => movie.Title);
    });

    http.expectNone(() => true);
    expect(service.isConfigured()).toBeFalse();
    expect(titles).toEqual(['Interstellar']);
  });

  it('should explain when a title is outside the sample', () => {
    let message = '';
    service.getMovieDetails('tt0000000').subscribe({
      error: (error: Error) => {
        message = error.message;
      }
    });

    http.expectNone(() => true);
    expect(message).toContain('OMDB_API_KEY');
  });

  it('should return the sample fiche for a known id', () => {
    let title = '';
    service.getMovieDetails('tt0245429').subscribe((movie) => {
      title = movie.Title;
    });

    http.expectNone(() => true);
    expect(title).toBe('Spirited Away');
  });

  it('should search OMDb when the key is set', () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' };
    let titles: string[] = [];
    service.searchMovies('Amelie').subscribe((movies) => {
      titles = movies.map((movie) => movie.Title);
    });

    const req = http.expectOne('https://www.omdbapi.com/?s=Amelie&apikey=test-key');
    expect(req.request.method).toBe('GET');
    req.flush({
      Response: 'True',
      Search: [
        {
          Title: 'Amélie',
          Year: '2001',
          imdbID: 'tt0211915',
          Type: 'movie',
          Poster: 'N/A'
        }
      ]
    });
    expect(titles).toEqual(['Amélie']);
  });

  it('should treat a missing OMDb title as an empty list', () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' };
    let titles: string[] = [];
    service.searchMovies('zzzz-nao-existe').subscribe((movies) => {
      titles = movies.map((movie) => movie.Title);
    });

    http.expectOne('https://www.omdbapi.com/?s=zzzz-nao-existe&apikey=test-key')
      .flush({ Response: 'False', Error: 'Movie not found!' });
    expect(titles).toEqual([]);
  });

  it('should translate an invalid API key', () => {
    window.__ENV = { OMDB_API_KEY: 'ruim' };
    let message = '';
    service.searchMovies('Matrix').subscribe({
      error: (error: Error) => {
        message = error.message;
      }
    });

    http.expectOne('https://www.omdbapi.com/?s=Matrix&apikey=ruim')
      .flush({ Response: 'False', Error: 'Invalid API key!' });
    expect(message).toContain('inválida');
  });

  it('should load details from OMDb when the key is set', () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' };
    let plot = '';
    service.getMovieDetails('tt0211915').subscribe((movie) => {
      plot = movie.Plot;
    });

    const movie = {
      Title: 'Amélie',
      Year: '2001',
      Plot: 'Amélie decides to help those around her.',
      imdbID: 'tt0211915',
      Type: 'movie',
      Response: 'True',
      Poster: 'N/A',
      Ratings: []
    } as unknown as MovieFull;
    http.expectOne('https://www.omdbapi.com/?i=tt0211915&plot=full&apikey=test-key').flush(movie);
    expect(plot).toContain('Amélie');
  });
});
