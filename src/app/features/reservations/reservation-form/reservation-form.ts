import { Component, computed, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import {
  MAX_SEATS_PER_RESERVATION,
  ReservationRequest,
} from '../../../core/models/reservation.model';

/**
 * Formulaire de réservation : version "Template-driven" (ngModel / ngForm).
 * Le formulaire d'événement, lui, est en Reactive Forms, pour comparer les deux approches.
 */
@Component({
  selector: 'app-reservation-form',
  imports: [
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './reservation-form.html',
})
export class ReservationForm {
  readonly seatsLeft = input.required<number>();
  readonly saving = input(false);
  readonly reserve = output<ReservationRequest>();

  protected readonly maxSeats = computed(() =>
    Math.min(MAX_SEATS_PER_RESERVATION, this.seatsLeft()),
  );

  protected model: ReservationRequest = { fullName: '', email: '', seats: 1 };

  protected onSubmit(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.reserve.emit({
      fullName: this.model.fullName.trim(),
      email: this.model.email.trim().toLowerCase(),
      seats: this.model.seats,
    });

    form.resetForm({ fullName: '', email: '', seats: 1 });
  }
}
