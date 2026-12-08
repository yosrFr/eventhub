import { EventItem } from '../models/event.model';
import { todayIso } from './date.utils';

// Calculs sur un événement, utilisés par la carte, la page détail, la liste et le service
export function seatsLeft(event: EventItem): number {
  return Math.max(event.capacity - event.bookedSeats, 0);
}

export function isPast(event: EventItem): boolean {
  return event.date < todayIso();
}

// Taux de remplissage entre 0 et 1 (0 si la capacité est nulle, pour éviter une division par zéro)
export function fillRate(event: EventItem): number {
  return event.capacity > 0 ? event.bookedSeats / event.capacity : 0;
}

export function revenue(event: EventItem): number {
  return event.bookedSeats * event.price;
}
