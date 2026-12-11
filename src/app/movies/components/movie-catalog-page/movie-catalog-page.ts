import { Component, OnInit, signal } from '@angular/core';
import { MovieCard } from '../movie-card/movie-card';
import { MovieApiService } from '../../movie-api.service';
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

  constructor(private readonly movieApi: MovieApiService) {}

  ngOnInit(): void {
    this.movieApi.getMovies().subscribe({
      next: (movies) => this.movies.set(movies),
      error: () => {
        this.errorMessage.set('Filmy sa nepodarilo načítať. Skontroluj, či beží JSON Server.');
        this.isLoading.set(false);
      },
      complete: () => this.isLoading.set(false),
    });
  }
}