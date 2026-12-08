import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError } from 'rxjs';

import { environment } from '@env/environment';
import { handleHttpError } from '../utils/http-error';
import { Reservation } from '../models/reservation.model';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/reservations`;

  // json-server permet de filtrer directement avec ?eventId=...
  getByEvent(eventId: number): Observable<Reservation[]> {
    return this.http
      .get<Reservation[]>(this.url, { params: { eventId, _sort: 'createdAt', _order: 'desc' } })
      .pipe(catchError(handleHttpError));
  }

  create(reservation: Omit<Reservation, 'id'>): Observable<Reservation> {
    return this.http.post<Reservation>(this.url, reservation).pipe(catchError(handleHttpError));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`).pipe(catchError(handleHttpError));
  }
}
