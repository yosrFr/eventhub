import { CurrencyPipe, DecimalPipe, KeyValuePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';

import { EventItem } from '../../../core/models/event.model';
import { EventService } from '../../../core/services/event.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { NotificationService } from '../../../core/services/notification.service';
import { EventCard } from '../event-card/event-card';
import { isPast } from '../../../core/utils/event.utils';

const ALL = 'Toutes';

@Component({
  selector: 'app-event-list',
  imports: [
    RouterLink,
    KeyValuePipe,
    DecimalPipe,
    CurrencyPipe,
    MatButtonModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressBarModule,
    EventCard,
  ],
  templateUrl: './event-list.html',
})
export class EventList implements OnInit {
  protected readonly eventService = inject(EventService);
  protected readonly favorites = inject(FavoritesService);
  private readonly notify = inject(NotificationService);

  protected readonly ALL = ALL;
  protected readonly search = signal('');
  protected readonly category = signal(ALL);

  // Nombre d'événements par catégorie, affiché dans les filtres (pipe keyvalue)
  protected readonly countByCategory = computed(() => {
    const counts: Record<string, number> = {};
    for (const e of this.eventService.events()) {
      counts[e.category] = (counts[e.category] ?? 0) + 1;
    }
    return counts;
  });

  protected readonly filteredEvents = computed(() => {
    const term = this.search().trim().toLowerCase();
    const category = this.category();

    return this.eventService
      .events()
      .filter((e) => category === ALL || e.category === category)
      .filter((e) => !term || `${e.title} ${e.city} ${e.venue}`.toLowerCase().includes(term))
      .sort((a, b) => this.sortByDate(a, b));
  });

  protected readonly totalBooked = computed(() =>
    this.eventService.events().reduce((sum, e) => sum + e.bookedSeats, 0),
  );

  protected readonly totalRevenue = computed(() =>
    this.eventService.events().reduce((sum, e) => sum + e.bookedSeats * e.price, 0),
  );

  ngOnInit(): void {
    this.eventService.loadAll();
  }

  protected onSearch(value: string): void {
    this.search.set(value);
  }

  protected resetFilters(): void {
    this.search.set('');
    this.category.set(ALL);
  }

  protected onRemove(event: EventItem): void {
    if (!confirm(`Supprimer « ${event.title} » ?`)) {
      return;
    }

    this.eventService.delete(event.id).subscribe({
      next: () => {
        this.favorites.remove(event.id);
        this.notify.success('Événement supprimé');
      },
      error: (err: Error) => this.notify.error(err.message),
    });
  }

  // Les événements à venir d'abord (du plus proche au plus lointain), les passés à la fin
  private sortByDate(a: EventItem, b: EventItem): number {
    const pastA = isPast(a);
    const pastB = isPast(b);
    if (pastA !== pastB) {
      return pastA ? 1 : -1;
    }
    return a.date.localeCompare(b.date);
  }
}
