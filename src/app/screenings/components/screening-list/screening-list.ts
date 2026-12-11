import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { MovieApiService } from '../../../movies/movie-api.service';
import { Movie } from '../../../movies/movie.model';
import { Screening } from '../../screening.model';
import { ScreeningService } from '../../screening.service';

interface ScreeningRow { screening: Screening; movie: Movie; }
interface MovieProgram { movie: Movie; screenings: Screening[]; }

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-screening-list',
  styleUrl: './screening-list.css',
  templateUrl: './screening-list.html',
})
export class ScreeningList implements OnInit {
  private readonly screeningService = inject(ScreeningService);
  private readonly movieApi = inject(MovieApiService);
  readonly screenings = signal<Screening[]>([]);
  readonly movies = signal<Movie[]>([]);
  readonly selectedDate = signal('');
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');

  readonly days = computed(() => {
    const dates = [...new Set(this.screenings().map((screening) => screening.startsAt.slice(0, 10)))];
    return dates.map((date) => ({
      date,
      count: this.screenings().filter((screening) => screening.startsAt.startsWith(date)).length,
    }));
  });

  readonly dayProgram = computed<MovieProgram[]>(() => {
    const date = this.selectedDate();
    const movieById = new Map(this.movies().map((movie) => [movie.id, movie]));
    const grouped = new Map<number, MovieProgram>();
    for (const screening of this.screenings().filter((item) => item.startsAt.startsWith(date))) {
      const movie = movieById.get(screening.movieId);
      if (!movie) continue;
      const item = grouped.get(movie.id) ?? { movie, screenings: [] };
      item.screenings.push(screening);
      grouped.set(movie.id, item);
    }
    return [...grouped.values()];
  });

  ngOnInit(): void {
    forkJoin({ screenings: this.screeningService.getAll(), movies: this.movieApi.getMovies() }).subscribe({
      next: ({ screenings, movies }) => {
        const sorted = [...screenings].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
        this.screenings.set(sorted);
        this.movies.set(movies);
        this.selectedDate.set(sorted[0]?.startsAt.slice(0, 10) ?? '');
      },
      error: () => { this.errorMessage.set('Program sa nepodarilo načítať. Skús to znova neskôr.'); this.isLoading.set(false); },
      complete: () => this.isLoading.set(false),
    });
  }
}
