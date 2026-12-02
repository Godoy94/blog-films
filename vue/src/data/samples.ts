import { MovieFull, MovieShort } from '../models/movie';

export interface SampleMovie extends MovieFull {
  aliases: string[];
}

const sampleMovies: SampleMovie[] = [
  {
    Title: 'Breaking Bad',
    Year: '2008–2013',
    Rated: 'TV-MA',
    Released: '20 Jan 2008',
    Runtime: '49 min',
    Genre: 'Crime, Drama, Thriller',
    Director: 'N/A',
    Writer: 'Vince Gilligan',
    Actors: 'Bryan Cranston, Aaron Paul, Anna Gunn',
    Plot: 'A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student in order to secure his family\'s future.',
    Language: 'English, Spanish',
    Country: 'United States',
    Awards: 'Won 16 Primetime Emmys. 153 wins & 247 nominations total',
    Poster: 'https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDQ1LWFjMjMtNjA5ZDdiYjdiODU5XkEyXkFqcGdeQXVyMTMzNDExODE5._V1_SX300.jpg',
    Ratings: [
      { Source: 'Internet Movie Database', Value: '9.5/10' }
    ],
    Metascore: 'N/A',
    imdbRating: '9.5',
    imdbVotes: '2,200,000',
    imdbID: 'tt0903747',
    Type: 'series',
    DVD: 'N/A',
    BoxOffice: 'N/A',
    Production: 'N/A',
    Website: 'N/A',
    Response: 'True',
    aliases: ['Breaking Bad']
  },
  {
    Title: 'Spirited Away',
    Year: '2001',
    Rated: 'PG',
    Released: '28 Mar 2003',
    Runtime: '125 min',
    Genre: 'Animation, Adventure, Family',
    Director: 'Hayao Miyazaki',
    Writer: 'Hayao Miyazaki',
    Actors: 'Miyu Irino, Rumi Hiiragi, Mari Natsuki',
    Plot: 'The fanciful adventures of a ten-year-old girl named Chihiro, who discovers a secret world when she and her family get lost and venture through a hillside tunnel. When her parents undergo a mysterious transformation, Chihiro must fend for herself as she encounters strange spirits, assorted creatures and a grumpy sorceress who seeks to prevent her from returning to the human world.',
    Language: 'Japanese, English',
    Country: 'Japan, United States',
    Awards: 'Won 1 Oscar. 58 wins & 31 nominations total',
    Poster: 'https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZDBhYWQ0NTcxNWRhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
    Ratings: [
      { Source: 'Internet Movie Database', Value: '8.6/10' },
      { Source: 'Metacritic', Value: '96/100' }
    ],
    Metascore: '96',
    imdbRating: '8.6',
    imdbVotes: '900,000',
    imdbID: 'tt0245429',
    Type: 'movie',
    DVD: 'N/A',
    BoxOffice: 'N/A',
    Production: 'N/A',
    Website: 'N/A',
    Response: 'True',
    aliases: ['A Viagem de Chihiro', 'Chihiro', 'Sen to Chihiro']
  },
  {
    Title: 'Interstellar',
    Year: '2014',
    Rated: 'PG-13',
    Released: '07 Nov 2014',
    Runtime: '169 min',
    Genre: 'Adventure, Drama, Sci-Fi',
    Director: 'Christopher Nolan',
    Writer: 'Jonathan Nolan, Christopher Nolan',
    Actors: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
    Plot: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    Language: 'English',
    Country: 'United States, United Kingdom',
    Awards: 'Won 1 Oscar. 44 wins & 148 nominations total',
    Poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDctN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
    Ratings: [
      { Source: 'Internet Movie Database', Value: '8.7/10' },
      { Source: 'Metacritic', Value: '74/100' }
    ],
    Metascore: '74',
    imdbRating: '8.7',
    imdbVotes: '2,200,000',
    imdbID: 'tt0816692',
    Type: 'movie',
    DVD: 'N/A',
    BoxOffice: 'N/A',
    Production: 'N/A',
    Website: 'N/A',
    Response: 'True',
    aliases: ['Interestelar']
  },
  {
    Title: 'The Matrix',
    Year: '1999',
    Rated: 'R',
    Released: '31 Mar 1999',
    Runtime: '136 min',
    Genre: 'Action, Sci-Fi',
    Director: 'Lana Wachowski, Lilly Wachowski',
    Writer: 'Lilly Wachowski, Lana Wachowski',
    Actors: 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss',
    Plot: 'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.',
    Language: 'English',
    Country: 'United States, Australia',
    Awards: 'Won 4 Oscars. 42 wins & 52 nominations total',
    Poster: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
    Ratings: [
      { Source: 'Internet Movie Database', Value: '8.7/10' },
      { Source: 'Metacritic', Value: '73/100' }
    ],
    Metascore: '73',
    imdbRating: '8.7',
    imdbVotes: '2,100,000',
    imdbID: 'tt0133093',
    Type: 'movie',
    DVD: 'N/A',
    BoxOffice: 'N/A',
    Production: 'N/A',
    Website: 'N/A',
    Response: 'True',
    aliases: ['Matrix']
  },
  {
    Title: 'The Godfather',
    Year: '1972',
    Rated: 'R',
    Released: '24 Mar 1972',
    Runtime: '175 min',
    Genre: 'Crime, Drama',
    Director: 'Francis Ford Coppola',
    Writer: 'Mario Puzo, Francis Ford Coppola',
    Actors: 'Marlon Brando, Al Pacino, James Caan',
    Plot: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    Language: 'English, Italian, Latin',
    Country: 'United States',
    Awards: 'Won 3 Oscars. 32 wins & 31 nominations total',
    Poster: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
    Ratings: [
      { Source: 'Internet Movie Database', Value: '9.2/10' },
      { Source: 'Metacritic', Value: '100/100' }
    ],
    Metascore: '100',
    imdbRating: '9.2',
    imdbVotes: '2,000,000',
    imdbID: 'tt0068646',
    Type: 'movie',
    DVD: 'N/A',
    BoxOffice: 'N/A',
    Production: 'N/A',
    Website: 'N/A',
    Response: 'True',
    aliases: ['O Poderoso Chefão', 'Poderoso Chefao', 'Godfather']
  },
  {
    Title: 'Parasite',
    Year: '2019',
    Rated: 'R',
    Released: '08 Nov 2019',
    Runtime: '132 min',
    Genre: 'Drama, Thriller',
    Director: 'Bong Joon Ho',
    Writer: 'Bong Joon Ho, Han Jin-won',
    Actors: 'Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong',
    Plot: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    Language: 'Korean, English',
    Country: 'South Korea',
    Awards: 'Won 4 Oscars. 267 wins & 257 nominations total',
    Poster: 'https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg',
    Ratings: [
      { Source: 'Internet Movie Database', Value: '8.5/10' },
      { Source: 'Metacritic', Value: '96/100' }
    ],
    Metascore: '96',
    imdbRating: '8.5',
    imdbVotes: '1,100,000',
    imdbID: 'tt6751668',
    Type: 'movie',
    DVD: 'N/A',
    BoxOffice: 'N/A',
    Production: 'N/A',
    Website: 'N/A',
    Response: 'True',
    aliases: ['Parasita', 'Gisaengchung']
  }
];

function normalize(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function toShort(movie: SampleMovie): MovieShort {
  return {
    Title: movie.Title,
    Year: movie.Year,
    imdbID: movie.imdbID,
    Type: movie.Type,
    Poster: movie.Poster
  };
}

export function searchSamples(term: string): MovieShort[] {
  const query = normalize(term.trim());
  if (!query) {
    return [];
  }

  return sampleMovies
    .filter((movie) => [movie.Title, ...movie.aliases].some((name) => normalize(name).includes(query)))
    .map(toShort);
}

export function findSample(imdbID: string): MovieFull | null {
  const found = sampleMovies.find((movie) => movie.imdbID === imdbID);
  if (!found) {
    return null;
  }
  const { aliases, ...movie } = found;
  void aliases;
  return movie;
}
