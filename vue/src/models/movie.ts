export interface MovieShort {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
  id?: string;
}

export interface Rating {
  Source: string;
  Value: string;
}

export interface MovieFull {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: Rating[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
  Error?: string;
}

export interface OmdbSearchResponse {
  Search?: MovieShort[];
  totalResults?: string;
  Response: string;
  Error?: string;
}

const typeLabels: Record<string, string> = {
  movie: 'Filme',
  series: 'Série',
  episode: 'Episódio',
  game: 'Jogo',
};

export function posterUrl(poster: string | null | undefined): string | null {
  if (!poster || poster === 'N/A') {
    return null;
  }
  return poster;
}

export function typeLabel(type: string): string {
  return typeLabels[type] ?? type;
}

export function hasValue(value: string | null | undefined): boolean {
  return !!value && value !== 'N/A';
}
