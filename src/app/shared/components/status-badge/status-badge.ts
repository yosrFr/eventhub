import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

import { EventStatus } from '../../../core/models/event.model';

/** Badge réutilisable pour le statut d'un événement. */
@Component({
  selector: 'app-status-badge',
  imports: [NgClass],
  templateUrl: './status-badge.html',
})
export class StatusBadge {
  readonly status = input.required<EventStatus>();
}
