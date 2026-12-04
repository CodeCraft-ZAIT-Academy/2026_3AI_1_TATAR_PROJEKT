import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-movie',
  styleUrl: './movie.css',
  templateUrl: './movie.html',
})
export class Movie {
  public title: string = 'Movie Component';
  public description: string = 'This is a movie component that displays information about a movie.';
  public releaseDate: string = '2023-01-01';
  public rating: number = 8.5;
  public genre: string = 'Action';
  public director: string = 'John Doe';
  public cast: string[] = ['Actor 1', 'Actor 2', 'Actor 3'];
  public duration: number = 120; 
  public language: string = 'English';
  public country: string = 'USA';
}
