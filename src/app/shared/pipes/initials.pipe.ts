import { Pipe, PipeTransform } from '@angular/core';

/**
 * Initiales des deux premiers mots d'un nom.
 * "Amira Ben Salah" -> "AB", "karim" -> "K"
 */
@Pipe({ name: 'initials' })
export class InitialsPipe implements PipeTransform {
  transform(fullName: string | null | undefined): string {
    if (!fullName?.trim()) {
      return '?';
    }

    return fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join('');
  }
}
