import { Pipe, PipeTransform } from '@angular/core';

const ONE_DAY = 24 * 60 * 60 * 1000;

/**
 * Affiche le temps restant avant un événement.
 * '2026-12-06' -> "Demain", "Dans 12 jours", "Terminé"...
 */
@Pipe({ name: 'countdown' })
export class CountdownPipe implements PipeTransform {
  transform(date: string | null | undefined): string {
    if (!date) {
      return 'Date à confirmer';
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(`${date}T00:00:00`);
    const days = Math.round((target.getTime() - today.getTime()) / ONE_DAY);

    if (days < 0) return 'Terminé';
    if (days === 0) return "Aujourd'hui";
    if (days === 1) return 'Demain';
    return `Dans ${days} jours`;
  }
}
