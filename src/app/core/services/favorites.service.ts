import { Injectable, computed, signal } from '@angular/core';

const STORAGE_KEY = 'eventhub.favorites';

/**
 * Favoris de l'utilisateur.
 * Partagé par EventList et EventDetail (bouton cœur), Header (compteur) et la page Favorites.
 * On garde aussi les ids dans le localStorage pour ne pas les perdre au rechargement.
 */
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly ids = signal<number[]>(this.readFromStorage());

  readonly favoriteIds = this.ids.asReadonly();
  readonly count = computed(() => this.ids().length);

  isFavorite(id: number): boolean {
    return this.ids().includes(id);
  }

  toggle(id: number): void {
    this.ids.update((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
    this.saveToStorage();
  }

  remove(id: number): void {
    this.ids.update((ids) => ids.filter((x) => x !== id));
    this.saveToStorage();
  }

  private readFromStorage(): number[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    } catch {
      return [];
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.ids()));
    } catch {
      // stockage indisponible (navigation privée...) : pas grave, les favoris restent en mémoire
    }
  }
}
