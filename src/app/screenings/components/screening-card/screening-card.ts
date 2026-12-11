import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Movie } from '../../../movies/movie.model';
import { Screening } from '../../screening.model';
@Component({
  imports: [DatePipe, RouterLink, MatButtonModule, MatCardModule],
  selector: 'app-screening-card', styleUrl: './screening-card.css', templateUrl: './screening-card.html',
})
export class ScreeningCard {
  readonly screening = input.required<Screening>();
  readonly movie = input.required<Movie>();
}