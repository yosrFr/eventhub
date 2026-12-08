import { EventItem } from '../models/event.model';
import { todayIso } from './date.utils';

// Calculs sur un événement, utilisés par la carte, la page détail, la liste et le service
export function seatsLeft(event: EventItem): number {
  return Math.max(event.capacity - event.bookedSeats, 0);
}

export function isPast(event: EventItem): boolean {
  return event.date < todayIso();
}
