export interface Booking {
  id: number;
  screeningId: number;
  customerEmail: string;
  seatLabels: string[];
  createdAt: string;
  status: 'confirmed' | 'cancelled';
}
export type NewBooking = Omit<Booking, 'id'>;