import { Component, OnInit, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { EventService } from '../../../core/services/event.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { EventCard } from '../event-card/event-card';

/**
 * Page "Mes favoris".
 * Elle ne fait aucune requête en plus : elle croise la liste du EventService
 * avec les ids du FavoritesService. EventCard est réutilisé tel quel.
 */
@Component({
  selector: 'app-favorites',
  imports: [RouterLink, MatButtonModule, MatIconModule, EventCard],
  templateUrl: './favorites.html',
})
export class Favorites implements OnInit {
  private readonly eventService = inject(EventService);
  protected readonly favorites = inject(FavoritesService);

  protected readonly favoriteEvents = computed(() =>
    this.eventService.events().filter((e) => this.favorites.favoriteIds().includes(e.id)),
  );

  ngOnInit(): void {
    // si on arrive directement sur /favorites, la liste n'est pas encore chargée
    if (this.eventService.events().length === 0) {
      this.eventService.loadAll();
    }
  }
}
