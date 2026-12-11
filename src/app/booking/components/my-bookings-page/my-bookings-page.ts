import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { AuthService } from '../../../core/auth/auth.service';
import { Booking } from '../../booking.model';
import { BookingService } from '../../booking.service';
import { MovieApiService } from '../../../movies/movie-api.service';
import { Movie } from '../../../movies/movie.model';
import { Screening } from '../../../screenings/screening.model';
import { ScreeningService } from '../../../screenings/screening.service';
interface BookingRow { booking: Booking; movieTitle: string; startsAt: string | null; hallName: string | null; }
@Component({
  imports: [DatePipe], selector: 'app-my-bookings-page',
  styleUrl: './my-bookings-page.css', templateUrl: './my-bookings-page.html',
})
export class MyBookingsPage implements OnInit {
  private readonly bookingService = inject(BookingService);
  private readonly screeningService = inject(ScreeningService);
  private readonly movieApi = inject(MovieApiService);
  private readonly auth = inject(AuthService);
  readonly rows = signal<BookingRow[]>([]);
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');
  ngOnInit(): void {
    const user = this.auth.currentUser();
    if (!user) { this.isLoading.set(false); return; }
    forkJoin({ bookings: this.bookingService.getAll(), screenings: this.screeningService.getAll(), movies: this.movieApi.getMovies() }).subscribe({
      next: ({ bookings, screenings, movies }) => {
        const screeningById = new Map<number, Screening>(screenings.map((item) => [item.id, item]));
        const movieById = new Map<number, Movie>(movies.map((item) => [item.id, item]));
        this.rows.set(bookings.filter((booking) => booking.customerEmail === user.email)
          .map((booking): BookingRow => {
            const screening = screeningById.get(booking.screeningId) ?? null;
            const movie = screening ? movieById.get(screening.movieId) : null;
            return { booking, movieTitle: movie?.title ?? 'Neznámy film', startsAt: screening?.startsAt ?? null, hallName: screening?.hallName ?? null };
          }).sort((a, b) => b.booking.createdAt.localeCompare(a.booking.createdAt)));
      },
      error: () => { this.errorMessage.set('Rezervácie sa nepodarilo načítať.'); this.isLoading.set(false); },
      complete: () => this.isLoading.set(false),
    });
  }
}