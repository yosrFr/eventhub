import { EventCategory } from '../../core/models/event.model';

// Icône Material + dégradé Tailwind de la bannière pour chaque catégorie.
// C'est de l'affichage, donc ça reste à côté des composants qui l'utilisent.
export const CATEGORY_STYLE: Record<EventCategory, { icon: string; cover: string }> = {
  Concert: { icon: 'music_note', cover: 'from-[#d9483b] to-[#7e1f3d]' },
  Atelier: { icon: 'palette', cover: 'from-[#e8a13a] to-[#c0612b]' },
  Conférence: { icon: 'mic', cover: 'from-[#3b5566] to-[#231d26]' },
  Sport: { icon: 'directions_run', cover: 'from-[#2a8c82] to-[#1d5c63]' },
  Exposition: { icon: 'photo_camera', cover: 'from-[#8b6bb5] to-[#43305f]' },
};
