import { Component, OnInit, signal } from '@angular/core';
import { MovieCard } from '../movie-card/movie-card';
import { MovieApiService } from '../../movie-api.service';
import { TmdbMovieService } from '../../tmdb-movie.service';
import { Movie } from '../../movie.model';

@Component({
  imports: [MovieCard],
  selector: 'app-movie-catalog-page',
  styleUrl: './movie-catalog-page.css',
  templateUrl: './movie-catalog-page.html',
})
export class MovieCatalogPage implements OnInit {
  readonly movies = signal<Movie[]>([]);
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');
  readonly dataSource = signal('');

  constructor(
    private readonly movieApi: MovieApiService,
    private readonly tmdb: TmdbMovieService,
  ) {}

  ngOnInit(): void {
    if (!this.tmdb.isConfigured()) {
      this.loadLocalMovies('TMDB token ešte nie je nastavený. Zobrazujú sa ukážkové filmy z lokálnej databázy.');
      return;
    }

    this.tmdb.getNowPlayingMovies().subscribe({
      next: (movies) => {
        this.movies.set(movies);
        this.dataSource.set('Aktuálne v kinách · The Movie Database (TMDB)');
      },
      error: () => this.loadLocalMovies('TMDB sa nepodarilo načítať. Zobrazujú sa ukážkové filmy z lokálnej databázy.'),
      complete: () => this.isLoading.set(false),
    });
  }

  private loadLocalMovies(message: string): void {
    this.movieApi.getMovies().subscribe({
      next: (movies) => {
        this.movies.set(movies);
        this.dataSource.set(message);
      },
      error: () => this.errorMessage.set('Filmy sa nepodarilo načítať. Skontroluj, či beží JSON Server.'),
      complete: () => this.isLoading.set(false),
    });
  }
}
