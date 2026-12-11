import { CurrencyPipe, DatePipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';

import { EventItem } from '@core/models/event.model';
import { CATEGORY_STYLE } from '../category-style';
import { fillRate, isPast, seatsLeft } from '@core/utils/event.utils';
import { StatusBadge } from '@shared/components/status-badge/status-badge';
import { SoldOutDirective } from '@shared/directives/sold-out.directive';
import { HighlightDirective } from '@shared/directives/highlight.directive';
import { CountdownPipe } from '@shared/pipes/countdown.pipe';
import { TruncatePipe } from '@shared/pipes/truncate.pipe';

/**
 * Carte d'un événement (composant "présentation").
 * Elle ne parle pas aux services : elle reçoit l'événement en input
 * et prévient le parent avec des outputs.
 */
@Component({
  selector: 'app-event-card',
  imports: [
    RouterLink,
    NgClass,
    NgStyle,
    DatePipe,
    CurrencyPipe,
    UpperCasePipe,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    StatusBadge,
    SoldOutDirective,
    CountdownPipe,
    TruncatePipe,
    HighlightDirective,
  ],
  templateUrl: './event-card.html',
})
export class EventCard {
  readonly event = input.required<EventItem>();
  readonly favorite = input(false);
  // on peut cacher les boutons modifier/supprimer (ex : page favoris)
  readonly showActions = input(true);

  readonly favoriteToggle = output<number>();
  readonly remove = output<EventItem>();

  protected readonly style = computed(() => CATEGORY_STYLE[this.event().category]);
  protected readonly seatsLeft = computed(() => seatsLeft(this.event()));
  protected readonly isPast = computed(() => isPast(this.event()));

  protected readonly fillRate = computed(() => fillRate(this.event()));

  // Couleur de la barre : vert tant qu'il reste de la place, puis orange, puis rouge
  protected readonly barColor = computed(() => {
    const rate = this.fillRate();
    if (rate < 0.6) return 'var(--color-teal)';
    if (rate < 0.9) return 'var(--color-amber)';
    return 'var(--color-coral)';
  });
}
