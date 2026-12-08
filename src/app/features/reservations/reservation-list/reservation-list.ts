import { SlicePipe } from '@angular/common';
import { Component, computed, input, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

import { Reservation } from '../../../core/models/reservation.model';
import { ReservationItem } from '../reservation-item/reservation-item';

const PREVIEW_SIZE = 5;

@Component({
  selector: 'app-reservation-list',
  imports: [SlicePipe, MatButtonModule, ReservationItem],
  templateUrl: './reservation-list.html',
})
export class ReservationList {
  readonly reservations = input.required<Reservation[]>();
  // on fait juste remonter l'événement de l'enfant vers EventDetail
  readonly cancel = output<Reservation>();

  protected readonly PREVIEW_SIZE = PREVIEW_SIZE;
  protected readonly showAll = signal(false);

  protected readonly totalSeats = computed(() =>
    this.reservations().reduce((sum, r) => sum + r.seats, 0),
  );
}
