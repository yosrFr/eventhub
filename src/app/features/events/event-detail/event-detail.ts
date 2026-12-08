import { CurrencyPipe, DatePipe, NgClass, PercentPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize, forkJoin, map, switchMap, tap } from 'rxjs';

import { EventItem } from '../../../core/models/event.model';
import { Reservation, ReservationRequest } from '../../../core/models/reservation.model';
import { EventService } from '../../../core/services/event.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { NotificationService } from '../../../core/services/notification.service';
import { ReservationService } from '../../../core/services/reservation.service';
import { StatusBadge } from '../../../shared/components/status-badge/status-badge';
import { CountdownPipe } from '../../../shared/pipes/countdown.pipe';
import { ReservationForm } from '../../reservations/reservation-form/reservation-form';
import { ReservationList } from '../../reservations/reservation-list/reservation-list';
import { CATEGORY_STYLE } from '../category-style';
import { isPast, seatsLeft } from '../../../core/utils/event.utils';

@Component({
  selector: 'app-event-detail',
  imports: [
    RouterLink,
    NgClass,
    DatePipe,
    CurrencyPipe,
    PercentPipe,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    StatusBadge,
    CountdownPipe,
    ReservationForm,
    ReservationList,
  ],
  templateUrl: './event-detail.html',
})
export class EventDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly eventService = inject(EventService);
  private readonly reservationService = inject(ReservationService);
  private readonly notify = inject(NotificationService);
  protected readonly favorites = inject(FavoritesService);

  protected readonly event = signal<EventItem | null>(null);
  protected readonly reservations = signal<Reservation[]>([]);
  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly style = computed(() => {
    const event = this.event();
    return event ? CATEGORY_STYLE[event.category] : null;
  });
  protected readonly seatsLeft = computed(() => {
    const event = this.event();
    return event ? seatsLeft(event) : 0;
  });
  protected readonly fillRate = computed(() => {
    const event = this.event();
    return event && event.capacity > 0 ? event.bookedSeats / event.capacity : 0;
  });
  protected readonly revenue = computed(() => {
    const event = this.event();
    return event ? event.bookedSeats * event.price : 0;
  });
  protected readonly isPast = computed(() => {
    const event = this.event();
    return event ? isPast(event) : false;
  });

  constructor() {
    // On écoute paramMap (et pas snapshot) pour recharger si l'id change dans l'URL.
    // forkJoin attend les deux requêtes avant d'afficher la page.
    this.route.paramMap
      .pipe(
        map((params) => Number(params.get('id'))),
        tap(() => {
          this.loading.set(true);
          this.error.set(null);
        }),
        switchMap((id) =>
          forkJoin({
            event: this.eventService.getById(id),
            reservations: this.reservationService.getByEvent(id),
          }),
        ),
        takeUntilDestroyed(),
      )
      .subscribe({
        next: ({ event, reservations }) => {
          this.event.set(event);
          this.reservations.set(reservations);
          this.loading.set(false);
        },
        error: (err: Error) => {
          this.error.set(err.message);
          this.loading.set(false);
        },
      });
  }

  /**
   * Nouvelle réservation envoyée par ReservationForm.
   * 1) on crée la réservation  2) on met à jour le nombre de places de l'événement
   */
  protected onReserve(request: ReservationRequest): void {
    const event = this.event();
    if (!event) return;

    this.saving.set(true);
    const newReservation = { ...request, eventId: event.id, createdAt: new Date().toISOString() };

    this.reservationService
      .create(newReservation)
      .pipe(
        switchMap((created) =>
          this.eventService
            .update(event.id, { bookedSeats: event.bookedSeats + created.seats })
            .pipe(map((updatedEvent) => ({ created, updatedEvent }))),
        ),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        next: ({ created, updatedEvent }) => {
          this.event.set(updatedEvent);
          this.reservations.update((list) => [created, ...list]);
          this.notify.success(`Réservation confirmée pour ${created.fullName}`);
        },
        error: (err: Error) => this.notify.error(err.message),
      });
  }

  protected onCancel(reservation: Reservation): void {
    const event = this.event();
    if (!event || !confirm(`Annuler la réservation de ${reservation.fullName} ?`)) return;

    this.reservationService
      .delete(reservation.id)
      .pipe(
        switchMap(() =>
          this.eventService.update(event.id, {
            bookedSeats: Math.max(event.bookedSeats - reservation.seats, 0),
          }),
        ),
      )
      .subscribe({
        next: (updatedEvent) => {
          this.event.set(updatedEvent);
          this.reservations.update((list) => list.filter((r) => r.id !== reservation.id));
          this.notify.success('Réservation annulée');
        },
        error: (err: Error) => this.notify.error(err.message),
      });
  }
}
