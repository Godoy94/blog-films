import { Component, OnDestroy, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Subscription, EMPTY } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MovieFull, hasValue, posterUrl, typeLabel } from 'src/app/models/movie';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-details-post',
  templateUrl: './details-post.component.html',
  styleUrls: ['./details-post.component.css']
})
export class DetailsPostComponent implements OnInit, OnDestroy {
  imdbID = '';
  errorMessage = '';
  loading = false;
  movieDetails: MovieFull | undefined;
  posterBroken = false;

  posterUrl = posterUrl;
  typeLabel = typeLabel;
  hasValue = hasValue;

  private paramsSub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private title: Title
  ) {}

  ngOnInit(): void {
    this.title.setTitle('Detalhes · Blog Filmes');
    this.paramsSub = this.route.params.subscribe(params => {
      this.imdbID = params['imdbID'] ?? '';
      this.posterBroken = false;
      this.movieDetails = undefined;
      this.getMovieDetails();
    });
  }

  ngOnDestroy(): void {
    this.paramsSub?.unsubscribe();
  }

  get apiReady(): boolean {
    return this.apiService.isConfigured();
  }

  getMovieDetails(): void {
    this.loading = true;
    this.errorMessage = '';
    this.apiService.getMovieDetails(this.imdbID)
      .pipe(
        catchError(error => {
          this.loading = false;
          this.errorMessage = error?.message || 'Não foi possível carregar os detalhes.';
          return EMPTY;
        })
      )
      .subscribe(movie => {
        this.loading = false;
        this.movieDetails = movie;
        this.title.setTitle(`${movie.Title} · Blog Filmes`);
      });
  }

  shownPoster(): string | null {
    if (this.posterBroken || !this.movieDetails) {
      return null;
    }
    return posterUrl(this.movieDetails.Poster);
  }

  hidePoster(): void {
    this.posterBroken = true;
  }
}
