import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Observable, finalize } from 'rxjs';

import {
  EVENT_CATEGORIES,
  EVENT_STATUSES,
  EventCategory,
  EventItem,
  EventStatus,
} from '../../../core/models/event.model';
import { EventService } from '../../../core/services/event.service';
import { NotificationService } from '../../../core/services/notification.service';
import {
  futureDateValidator,
  noWhitespaceValidator,
  timeRangeValidator,
} from '../../../shared/validators/custom-validators';

/**
 * Formulaire de création / modification d'un événement (Reactive Forms).
 * - /events/new       => mode création
 * - /events/:id/edit  => mode modification (le formulaire est pré-rempli avec patchValue)
 */
@Component({
  selector: 'app-event-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatButtonToggleModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSelectModule,
  ],
  templateUrl: './event-form.html',
})
export class EventForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly eventService = inject(EventService);
  private readonly notify = inject(NotificationService);

  protected readonly categories = EVENT_CATEGORIES;
  protected readonly statuses = EVENT_STATUSES;

  protected readonly editId = signal<number | null>(null);
  protected readonly bookedSeats = signal(0);
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);

  protected readonly form = this.fb.nonNullable.group(
    {
      title: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(80),
          noWhitespaceValidator,
        ],
      ],
      category: ['', Validators.required],
      description: ['', Validators.maxLength(300)],
      venue: ['', Validators.required],
      city: ['', Validators.required],
      date: ['', [Validators.required, futureDateValidator]],
      startTime: ['19:00', Validators.required],
      endTime: ['22:00', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      capacity: [50, [Validators.required, Validators.min(1), Validators.max(5000)]],
      status: ['Brouillon', Validators.required],
    },
    { validators: timeRangeValidator('startTime', 'endTime') },
  );

  // raccourci pour le template : c.title au lieu de form.controls.title
  protected get c() {
    return this.form.controls;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadEvent(Number(id));
    }
  }

  protected isValid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.valid && (control.touched || control.dirty);
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const id = this.editId();
    const data = this.toEventData();

    const request$: Observable<EventItem> = id
      ? this.eventService.update(id, data)
      : this.eventService.create({ ...data, bookedSeats: 0 });

    request$.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: (saved) => {
        this.notify.success(id ? 'Modifications enregistrées' : 'Événement créé');
        this.form.reset();
        this.router.navigate(['/events', saved.id]);
      },
      error: (err: Error) => this.notify.error(err.message),
    });
  }

  private loadEvent(id: number): void {
    this.editId.set(id);
    this.loading.set(true);

    // En modification on accepte une date passée (événement déjà terminé qu'on corrige)
    this.c.date.removeValidators(futureDateValidator);

    this.eventService
      .getById(id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (event) => {
          this.form.patchValue(event);
          this.bookedSeats.set(event.bookedSeats);
          // on ne peut pas descendre la capacité en dessous des places déjà vendues
          this.c.capacity.addValidators(Validators.min(event.bookedSeats));
          this.c.capacity.updateValueAndValidity();
        },
        error: (err: Error) => {
          this.notify.error(err.message);
          this.router.navigate(['/events']);
        },
      });
  }

  private toEventData(): Omit<EventItem, 'id' | 'bookedSeats'> {
    const value = this.form.getRawValue();
    return {
      ...value,
      title: value.title.trim(),
      description: value.description.trim(),
      category: value.category as EventCategory,
      status: value.status as EventStatus,
    };
  }
}
