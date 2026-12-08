import { DatePipe, I18nPluralPipe, LowerCasePipe, NgStyle, TitleCasePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

import { Reservation } from '@core/models/reservation.model';
import { HighlightDirective } from '@shared/directives/highlight.directive';
import { InitialsPipe } from '@shared/pipes/initials.pipe';

// Couleurs des avatars, prises dans la palette du site
const AVATAR_COLORS = [
  'var(--color-coral)',
  'var(--color-teal)',
  'var(--color-amber)',
  'var(--color-plum)',
  'var(--color-slate)',
];

@Component({
  selector: 'app-reservation-item',
  host: { class: 'block' },
  imports: [
    NgStyle,
    DatePipe,
    TitleCasePipe,
    LowerCasePipe,
    I18nPluralPipe,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    HighlightDirective,
    InitialsPipe,
  ],
  templateUrl: './reservation-item.html',
})
export class ReservationItem {
  readonly reservation = input.required<Reservation>();
  readonly cancel = output<Reservation>();

  protected readonly seatsLabel = { '=1': '1 place', other: '# places' };

  // Même nom => même couleur, pour que l'avatar ne change pas à chaque affichage
  protected readonly avatarColor = computed(() => {
    const name = this.reservation().fullName;
    const hash = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return AVATAR_COLORS[hash % AVATAR_COLORS.length];
  });
}
