import { Component, OnInit } from '@angular/core';
import { MovieShort, posterUrl, typeLabel } from 'src/app/models/movie';
import { DbService } from 'src/app/services/db.service';

@Component({
  selector: 'app-posts-list',
  templateUrl: './posts-list.component.html',
  styleUrls: ['./posts-list.component.css'],
})
export class PostsListComponent implements OnInit {
  movies: MovieShort[] = [];
  loading = false;
  errorMessage = '';
  pendingDeleteId: string | null = null;
  brokenPosters = new Set<string>();

  posterUrl = posterUrl;
  typeLabel = typeLabel;

  constructor(private dbService: DbService) {}

  ngOnInit(): void {
    this.getMovies();
  }

  getMovies(): void {
    this.loading = true;
    this.errorMessage = '';
    this.dbService.getMovies().subscribe({
      next: (movies) => {
        this.movies = movies;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Não foi possível carregar os posts.';
      },
    });
  }

  askDelete(movie: MovieShort): void {
    this.pendingDeleteId = movie.id ?? null;
  }

  cancelDelete(): void {
    this.pendingDeleteId = null;
  }

  confirmDelete(movie: MovieShort): void {
    if (!movie.id) {
      return;
    }
    this.loading = true;
    this.dbService.deleteMovie(movie.id).subscribe({
      next: () => {
        this.pendingDeleteId = null;
        this.getMovies();
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Não foi possível excluir o post.';
      },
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

  trackById(_: number, movie: MovieShort): string {
    return movie.id || movie.imdbID;
  }
}
