import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, tap } from 'rxjs';

import { environment } from '@env/environment';
import { handleHttpError } from '../utils/http-error';
import { EventItem } from '../models/event.model';
import { isPast } from '../utils/event.utils';

/**
 * Service central des événements.
 * providedIn: 'root' => une seule instance pour toute l'application,
 * donc la liste (Signal) est partagée entre EventList, Favorites, EventDetail...
 */
@Injectable({ providedIn: 'root' })
export class EventService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/events`;

  // L'état est privé : les composants le lisent mais ne le modifient pas directement
  private readonly _events = signal<EventItem[]>([]);
  readonly events = this._events.asReadonly();
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly upcomingCount = computed(
    () => this._events().filter((e) => !isPast(e) && e.status !== 'Annulé').length,
  );

  loadAll(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http
      .get<EventItem[]>(this.url)
      .pipe(
        catchError(handleHttpError),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (events) => this._events.set(events),
        error: (err: Error) => this.error.set(err.message),
      });
  }

  getById(id: number): Observable<EventItem> {
    return this.http.get<EventItem>(`${this.url}/${id}`).pipe(catchError(handleHttpError));
  }

  create(event: Omit<EventItem, 'id'>): Observable<EventItem> {
    return this.http.post<EventItem>(this.url, event).pipe(
      tap((created) => this._events.update((list) => [...list, created])),
      catchError(handleHttpError),
    );
  }

  update(id: number, changes: Partial<EventItem>): Observable<EventItem> {
    return this.http.patch<EventItem>(`${this.url}/${id}`, changes).pipe(
      tap((updated) => this._events.update((list) => list.map((e) => (e.id === id ? updated : e)))),
      catchError(handleHttpError),
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`).pipe(
      tap(() => this._events.update((list) => list.filter((e) => e.id !== id))),
      catchError(handleHttpError),
    );
  }
}
