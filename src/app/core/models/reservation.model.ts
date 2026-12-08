export interface Reservation {
  id: number;
  eventId: number;
  fullName: string;
  email: string;
  seats: number;
  createdAt: string; // date ISO
}

// Ce que le formulaire de réservation renvoie (le reste est complété par la page détail)
export type ReservationRequest = Pick<Reservation, 'fullName' | 'email' | 'seats'>;

// Une personne ne peut pas réserver plus de 6 places d'un coup
export const MAX_SEATS_PER_RESERVATION = 6;
