import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { MovieShort, posterUrl, typeLabel } from 'src/app/models/movie';
import { ApiService } from 'src/app/services/api.service';
import { DbService } from 'src/app/services/db.service';

@Component({
  selector: 'app-new-post',
  templateUrl: './new-post.component.html',
  styleUrls: ['./new-post.component.css'],
})
export class NewPostComponent implements OnInit {
  searchResults: MovieShort[] = [];
  searchTerm = '';
  notice = '';
  errorMessage = '';
  loading = false;
  brokenPosters = new Set<string>();

  posterUrl = posterUrl;
  typeLabel = typeLabel;

  constructor(
    private apiService: ApiService,
    private dbService: DbService,
    private router: Router,
    private title: Title
  ) {}

  ngOnInit(): void {
    this.title.setTitle('Novo post · Blog Filmes');
  }

  get apiReady(): boolean {
    return this.apiService.isConfigured();
  }

  searchMovies(): void {
    this.notice = '';
    this.errorMessage = '';
    const term = this.searchTerm.trim();
    if (!term) {
      this.loading = false;
      this.searchResults = [];
      this.notice = 'Digite um título para buscar.';
      return;
    }

    this.loading = true;
    this.apiService.searchMovies(term).subscribe({
      next: (results) => {
        this.loading = false;
        this.searchResults = results;
        this.notice = results.length === 0 ? this.emptyResultNotice() : '';
      },
      error: (error: { message?: string }) => {
        this.loading = false;
        this.searchResults = [];
        this.errorMessage = error.message || 'Não foi possível buscar agora.';
      },
    });
  }

  addMovieToDb(movie: MovieShort): void {
    this.notice = '';
    this.errorMessage = '';
    this.loading = true;
    this.dbService.getMovieById(movie.imdbID).subscribe((exists) => {
      if (exists) {
        this.loading = false;
        this.notice = `"${movie.Title}" já está nos seus posts.`;
        return;
      }

      this.dbService.postMovie(movie).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (error: { message?: string }) => {
          this.loading = false;
          this.errorMessage = error.message || 'Não foi possível salvar o post.';
        },
      });
    });
  }

  hidePoster(imdbID: string): void {
    this.brokenPosters.add(imdbID);
  }

  shownPoster(movie: MovieShort): string | null {
    if (this.brokenPosters.has(movie.imdbID)) {
      return null;
    }
    return posterUrl(movie.Poster);
  }

  resultLabel(): string {
    return this.searchResults.length === 1 ? '1 resultado' : `${this.searchResults.length} resultados`;
  }

  private emptyResultNotice(): string {
    if (this.apiReady) {
      return 'Nenhum título encontrado para essa busca.';
    }
    return 'Nenhum título da amostra combina com essa busca. Com a chave da OMDb, a pesquisa alcança o catálogo inteiro.';
  }

  trackByImdb(_: number, movie: MovieShort): string {
    return movie.imdbID;
  }
}
