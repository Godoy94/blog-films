import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { DetailsPostComponent } from './details-post.component';
import { MovieFull } from 'src/app/models/movie';

describe('DetailsPostComponent', () => {
  describe('without an API key', () => {
    let component: DetailsPostComponent;
    let fixture: ComponentFixture<DetailsPostComponent>;
    let http: HttpTestingController;

    beforeEach(() => {
      window.__ENV = { OMDB_API_KEY: '' };
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule, RouterTestingModule],
        declarations: [DetailsPostComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { params: of({ imdbID: 'tt0903747' }) }
          }
        ],
        schemas: [NO_ERRORS_SCHEMA]
      });
      http = TestBed.inject(HttpTestingController);
      fixture = TestBed.createComponent(DetailsPostComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    afterEach(() => {
      http.verify();
    });

    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should show the bundled fiche and mention the sample', () => {
      http.expectNone(() => true);
      expect(component.loading).toBeFalse();
      expect(component.movieDetails?.Title).toBe('Breaking Bad');
      expect(fixture.nativeElement.textContent).toContain('amostra');
      expect(fixture.nativeElement.textContent).toContain('Vince Gilligan');
    });
  });

  describe('with an unknown id and no key', () => {
    let component: DetailsPostComponent;
    let http: HttpTestingController;

    beforeEach(() => {
      window.__ENV = { OMDB_API_KEY: '' };
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule, RouterTestingModule],
        declarations: [DetailsPostComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { params: of({ imdbID: 'tt0000000' }) }
          }
        ],
        schemas: [NO_ERRORS_SCHEMA]
      });
      http = TestBed.inject(HttpTestingController);
      const fixture = TestBed.createComponent(DetailsPostComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    afterEach(() => {
      http.verify();
    });

    it('should explain how to set the API key', () => {
      http.expectNone(() => true);
      expect(component.errorMessage).toContain('OMDB_API_KEY');
      expect(component.loading).toBeFalse();
    });
  });

  describe('with a mocked OMDb response', () => {
    let fixture: ComponentFixture<DetailsPostComponent>;
    let http: HttpTestingController;

    beforeEach(() => {
      window.__ENV = { OMDB_API_KEY: 'test-key' };
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule, RouterTestingModule],
        declarations: [DetailsPostComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { params: of({ imdbID: 'tt0211915' }) }
          }
        ],
        schemas: [NO_ERRORS_SCHEMA]
      });
      http = TestBed.inject(HttpTestingController);
      fixture = TestBed.createComponent(DetailsPostComponent);
      fixture.detectChanges();
      const movie = {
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
        imdbVotes: '800,000',
        imdbID: 'tt0211915',
        Type: 'movie',
        DVD: 'N/A',
        BoxOffice: 'N/A',
        Production: 'N/A',
        Website: 'N/A',
        Response: 'True'
      } as MovieFull;
      http.expectOne('https://www.omdbapi.com/?i=tt0211915&plot=full&apikey=test-key').flush(movie);
      fixture.detectChanges();
    });

    afterEach(() => {
      http.verify();
    });

    it('should render the title returned by OMDb', () => {
      expect(fixture.nativeElement.textContent).toContain('Amélie');
      expect(fixture.nativeElement.textContent).toContain('Jean-Pierre Jeunet');
      expect(fixture.nativeElement.textContent).not.toContain('amostra que acompanha');
    });
  });
});
