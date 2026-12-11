export interface Movie {
  id: number;
  title: string;
  genres: string[];
  releaseDate: string;
  releaseYear: number;
  runtimeMinutes: number | null;
  ageRating: string | null;
  rating: number | null;
  posterUrl: string | null;
  overview: string;
  tmdbId: number | null;
}