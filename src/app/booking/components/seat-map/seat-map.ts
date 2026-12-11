import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { forkJoin } from 'rxjs';
import { AuthService } from '../../../core/auth/auth.service';
import { Booking, NewBooking } from '../../booking.model';
import { BookingService } from '../../booking.service';
import { MovieApiService } from '../../../movies/movie-api.service';
import { Movie } from '../../../movies/movie.model';
import { Screening } from '../../../screenings/screening.model';
import { ScreeningService } from '../../../screenings/screening.service';
@Component({
  imports: [DatePipe, MatButtonModule], selector: 'app-seat-map',
  styleUrl: './seat-map.css', templateUrl: './seat-map.html',
})
export class SeatMap implements OnInit {
  readonly id = input.required<string>();
  private readonly screeningService = inject(ScreeningService);
  private readonly bookingService = inject(BookingService);
  private readonly movieApi = inject(MovieApiService);
  private readonly auth = inject(AuthService);
  readonly screening = signal<Screening | null>(null);
  readonly movie = signal<Movie | null>(null);
  readonly seatRows = ['A', 'B', 'C', 'D', 'E'];
  readonly seatNumbers = [1, 2, 3, 4, 5, 6, 7, 8];
  readonly reservedSeats = signal<string[]>([]);
  readonly selectedSeats = signal<string[]>([]);
  readonly isLoading = signal(true);
  readonly isSaving = signal(false);
  readonly errorMessage = signal('');
  readonly confirmationMessage = signal('');
  readonly totalPrice = computed(() => (this.screening()?.price ?? 0) * this.selectedSeats().length);

  ngOnInit(): void {
    const screeningId = Number(this.id());
    if (!Number.isInteger(screeningId)) {
      this.errorMessage.set('Neplatné predstavenie.');
      this.isLoading.set(false);
      return;
    }
    forkJoin({
      screening: this.screeningService.getById(screeningId),
      movies: this.movieApi.getMovies(),
      bookings: this.bookingService.getAll(),
    }).subscribe({
      next: ({ screening, movies, bookings }) => {
        this.screening.set(screening);
        this.movie.set(movies.find((movie) => movie.id === screening.movieId) ?? null);
        this.reservedSeats.set(bookings
          .filter((booking) => booking.screeningId === screening.id && booking.status === 'confirmed')
          .flatMap((booking) => booking.seatLabels));
      },
      error: () => {
        this.errorMessage.set('Údaje o predstavení sa nepodarilo načítať.');
        this.isLoading.set(false);
      },
      complete: () => this.isLoading.set(false),
    });
  }

  isReserved(seat: string): boolean { return this.reservedSeats().includes(seat); }
  isSelected(seat: string): boolean { return this.selectedSeats().includes(seat); }
  toggleSeat(seat: string): void {
    if (this.isReserved(seat) || this.isSaving()) return;
    this.confirmationMessage.set('');
    this.selectedSeats.update((selected) => selected.includes(seat)
      ? selected.filter((item) => item !== seat)
      : [...selected, seat]);
  }

  confirmBooking(): void {
    const screening = this.screening();
    const user = this.auth.currentUser();
    const seats = this.selectedSeats();
    if (!screening || !user || seats.length === 0 || this.isSaving()) return;
    const booking: NewBooking = {
      screeningId: screening.id,
      customerEmail: user.email,
      seatLabels: seats,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
    };
    this.isSaving.set(true);
    this.bookingService.create(booking).subscribe({
      next: (saved: Booking) => {
        this.reservedSeats.update((reserved) => [...reserved, ...saved.seatLabels]);
        this.selectedSeats.set([]);
        this.confirmationMessage.set(`Rezervácia ${saved.id} bola vytvorená.`);
      },
      error: () => {
        this.errorMessage.set('Rezerváciu sa nepodarilo uložiť. Skús to znova.');
        this.isSaving.set(false);
      },
      complete: () => this.isSaving.set(false),
    });
  }
}