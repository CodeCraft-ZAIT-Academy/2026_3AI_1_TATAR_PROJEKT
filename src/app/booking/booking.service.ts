import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Booking, NewBooking } from './booking.model';
@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/bookings';
  getAll(): Observable<Booking[]> { return this.http.get<Booking[]>(this.apiUrl); }
  create(booking: NewBooking): Observable<Booking> { return this.http.post<Booking>(this.apiUrl, booking); }
}