import { Component } from '@angular/core';
import { Movie } from '../../movie/movie';

@Component({
  imports: [Movie],
  selector: 'app-movie-card',
  styleUrl: './movie-card.css',
  templateUrl: './movie-card.html',
})
export class MovieCard {}
