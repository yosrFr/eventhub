import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

import { todayIso } from '../../core/models/event.model';

/** Refuse un texte composé uniquement d'espaces ("   "). */
export function noWhitespaceValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string | null;
  if (value && value.trim().length === 0) {
    return { whitespace: true };
  }
  return null;
}

/** La date (format 'YYYY-MM-DD') doit être aujourd'hui ou plus tard. */
export function futureDateValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string | null;
  if (value && value < todayIso()) {
    return { pastDate: true };
  }
  return null;
}

/**
 * Validateur de groupe : l'heure de fin doit être après l'heure de début.
 * On compare directement les chaînes 'HH:mm', ça marche car le format est fixe.
 */
export function timeRangeValidator(startKey: string, endKey: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const start = group.get(startKey)?.value as string | null;
    const end = group.get(endKey)?.value as string | null;

    if (start && end && end <= start) {
      return { timeRange: true };
    }
    return null;
  };
}
