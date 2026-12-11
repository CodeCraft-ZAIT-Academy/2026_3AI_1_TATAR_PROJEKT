import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Movie } from './movie.model';

interface TmdbMovieResult {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  poster_path: string | null;
  vote_average: number;
  genre_ids: number[];
}
interface TmdbList<T> { results: T[]; }
interface TmdbGenre { id: number; name: string; }

@Injectable({ providedIn: 'root' })
export class TmdbMovieService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://api.themoviedb.org/3';
  private readonly headers = new HttpHeaders({
    Authorization: `Bearer ${environment.tmdbReadAccessToken}`,
    accept: 'application/json',
  });

  isConfigured(): boolean {
    return environment.tmdbReadAccessToken.trim().length > 0;
  }

  getNowPlayingMovies(): Observable<Movie[]> {
    return forkJoin({
      movies: this.http.get<TmdbList<TmdbMovieResult>>(`${this.apiUrl}/movie/now_playing`, {
        headers: this.headers,
        params: { language: 'sk-SK', region: 'SK', page: '1' },
      }),
      genres: this.http.get<TmdbList<TmdbGenre>>(`${this.apiUrl}/genre/movie/list`, {
        headers: this.headers,
        params: { language: 'sk-SK' },
      }),
    }).pipe(map(({ movies, genres }) => {
      const genreNames = new Map(genres.results.map((genre) => [genre.id, genre.name]));
      return movies.results.map((movie) => ({
        id: movie.id,
        tmdbId: movie.id,
        title: movie.title,
        genres: movie.genre_ids.map((id) => genreNames.get(id)).filter((name): name is string => !!name),
        releaseDate: movie.release_date,
        releaseYear: movie.release_date ? Number(movie.release_date.slice(0, 4)) : 0,
        runtimeMinutes: null,
        ageRating: null,
        rating: Number.isFinite(movie.vote_average) ? Math.round(movie.vote_average * 10) / 10 : null,
        posterUrl: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null,
        overview: movie.overview ?? '',
      }));
    }));
  }
}
