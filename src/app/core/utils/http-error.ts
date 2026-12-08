import { HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';

/**
 * Transforme une erreur HTTP en message lisible pour l'utilisateur.
 * Utilisé dans le catchError de tous les services.
 */
export function handleHttpError(error: HttpErrorResponse): Observable<never> {
  let message = 'Une erreur est survenue, veuillez réessayer.';

  if (error.status === 0) {
    message = 'Serveur injoignable. Vérifiez que json-server est lancé (npm run api).';
  } else if (error.status === 404) {
    message = "L'élément demandé n'existe pas ou a été supprimé.";
  }

  console.error('Erreur HTTP', error);
  return throwError(() => new Error(message));
}
