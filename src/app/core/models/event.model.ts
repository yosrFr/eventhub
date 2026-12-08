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

// Icône Material + dégradé de la bannière pour chaque catégorie
export const CATEGORY_STYLE: Record<EventCategory, { icon: string; cover: string }> = {
  Concert: { icon: 'music_note', cover: 'from-[#d9483b] to-[#7e1f3d]' },
  Atelier: { icon: 'palette', cover: 'from-[#e8a13a] to-[#c0612b]' },
  Conférence: { icon: 'mic', cover: 'from-[#3b5566] to-[#231d26]' },
  Sport: { icon: 'directions_run', cover: 'from-[#2a8c82] to-[#1d5c63]' },
  Exposition: { icon: 'photo_camera', cover: 'from-[#8b6bb5] to-[#43305f]' },
};

// Petites fonctions utilisées à plusieurs endroits (carte, détail, favoris)
export function seatsLeft(event: EventItem): number {
  return Math.max(event.capacity - event.bookedSeats, 0);
}

export function isPast(event: EventItem): boolean {
  return event.date < todayIso();
}

// Date du jour au format 'YYYY-MM-DD' (en heure locale, pas en UTC)
export function todayIso(): string {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}
