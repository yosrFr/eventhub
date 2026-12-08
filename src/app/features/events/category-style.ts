import { EventCategory } from '@core/models/event.model';

// Icône Material + dégradé Tailwind de la bannière pour chaque catégorie.
// C'est de l'affichage, donc ça reste à côté des composants qui l'utilisent.
export const CATEGORY_STYLE: Record<EventCategory, { icon: string; cover: string }> = {
  Concert: { icon: 'music_note', cover: 'from-coral to-[#7e1f3d]' },
  Atelier: { icon: 'palette', cover: 'from-amber to-[#c0612b]' },
  Conférence: { icon: 'mic', cover: 'from-slate to-ink' },
  Sport: { icon: 'directions_run', cover: 'from-teal to-teal-dark' },
  Exposition: { icon: 'photo_camera', cover: 'from-plum to-[#43305f]' },
};
