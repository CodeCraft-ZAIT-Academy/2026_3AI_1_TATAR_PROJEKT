import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Screening } from './screening.model';
@Injectable({ providedIn: 'root' })
export class ScreeningService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/screenings';
  getAll(): Observable<Screening[]> { return this.http.get<Screening[]>(this.apiUrl); }
  getById(id: number): Observable<Screening> { return this.http.get<Screening>(`${this.apiUrl}/${id}`); }
}