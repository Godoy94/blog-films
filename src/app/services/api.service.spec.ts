import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiService } from './api.service';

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

  it('should fail with a clear message when the key is missing', () => {
    let message = '';
    service.searchMovies('Interestelar').subscribe({
      error: (error: Error) => {
        message = error.message;
      }
    });
    expect(service.isConfigured()).toBeFalse();
    expect(message).toContain('OMDB_API_KEY');
  });
});
