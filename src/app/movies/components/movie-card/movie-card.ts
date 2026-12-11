import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Movie } from '../../movie.model';

@Component({
  imports: [MatCardModule],
  selector: 'app-movie-card',
  styleUrl: './movie-card.css',
  templateUrl: './movie-card.html',
})
export class MovieCard {
  readonly movie = input.required<Movie>();
}