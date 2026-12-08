// Le nom "Event" existe déjà dans le DOM (MouseEvent, KeyboardEvent...),
// d'où EventItem pour éviter les confusions.
export interface EventItem {
  id: number;
  title: string;
  category: EventCategory;
  description: string;
  venue: string;
  city: string;
  date: string; // format 'YYYY-MM-DD'
  startTime: string; // format 'HH:mm'
  endTime: string;
  price: number; // en TND, 0 = gratuit
  capacity: number;
  bookedSeats: number;
  status: EventStatus;
}

export type EventStatus = 'Brouillon' | 'Publié' | 'Annulé';

export type EventCategory = 'Concert' | 'Atelier' | 'Conférence' | 'Sport' | 'Exposition';

export const EVENT_STATUSES: EventStatus[] = ['Brouillon', 'Publié', 'Annulé'];

export const EVENT_CATEGORIES: EventCategory[] = [
  'Concert',
  'Atelier',
  'Conférence',
  'Sport',
  'Exposition',
];
