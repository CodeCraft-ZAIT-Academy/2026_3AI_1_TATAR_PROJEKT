import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MovieCard } from './movies/components/movie-card/movie-card';
import { Toolbar } from './shared/components/toolbar/toolbar';

@Component({
  imports: [RouterOutlet, MovieCard, Toolbar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('cinema-manager-app');
}
