import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { NewPostComponent } from './new-post.component';

describe('NewPostComponent', () => {
  let component: NewPostComponent;
  let fixture: ComponentFixture<NewPostComponent>;
  let http: HttpTestingController;

  beforeEach(() => {
    window.__ENV = { OMDB_API_KEY: '' };
    localStorage.removeItem('blog-filmes.posts');
    TestBed.configureTestingModule({
      imports: [FormsModule, HttpClientTestingModule, RouterTestingModule],
      declarations: [NewPostComponent],
      schemas: [NO_ERRORS_SCHEMA]
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(NewPostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should ask for a title when the search is empty', () => {
    component.searchTerm = '   ';
    component.searchMovies();
    expect(component.notice).toBe('Digite um título para buscar.');
    expect(component.loading).toBeFalse();
    http.expectNone(() => true);
  });

  it('should explain the sample catalog when the key is missing', () => {
    expect(fixture.nativeElement.textContent).toContain('OMDB_API_KEY');
    expect(fixture.nativeElement.textContent).toContain('amostra');
  });

  it('should list a sample title without calling OMDb', () => {
    component.searchTerm = 'chihiro';
    component.searchMovies();
    fixture.detectChanges();

    http.expectNone(() => true);
    expect(component.searchResults.map((movie) => movie.Title)).toEqual(['Spirited Away']);
    expect(fixture.nativeElement.textContent).toContain('Spirited Away');
    expect(fixture.nativeElement.textContent).toContain('1 resultado');
  });

  it('should say when nothing in the sample matches', () => {
    component.searchTerm = 'zzzz-nao-existe';
    component.searchMovies();
    expect(component.searchResults).toEqual([]);
    expect(component.notice).toContain('amostra');
  });

  it('should save a sample title and go back to the posts', () => {
    const router = TestBed.inject(Router);
    const navigate = spyOn(router, 'navigate');
    component.searchTerm = 'matrix';
    component.searchMovies();
    component.addMovieToDb(component.searchResults[0]);

    expect(navigate).toHaveBeenCalledWith(['/']);
    const stored = JSON.parse(localStorage.getItem('blog-filmes.posts') || '[]') as { Title: string }[];
    expect(stored[0].Title).toBe('The Matrix');
  });

  it('should search OMDb when the key is set', () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' };
    component.searchTerm = 'Amelie';
    component.searchMovies();

    const req = http.expectOne('https://www.omdbapi.com/?s=Amelie&apikey=test-key');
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
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Amélie');
  });
});
