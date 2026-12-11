export interface Screening {
  id: number;
  movieId: number;
  startsAt: string;
  hallName: string;
  format: '2D' | '3D';
  language: string;
  price: number;
}