import { Directive, HostBinding, HostListener, input } from '@angular/core';

/**
 * Change la couleur de fond au survol.
 * Utilisation : <div appHighlight> ou <div appHighlight="#ffe3dd">
 */
@Directive({ selector: '[appHighlight]' })
export class HighlightDirective {
  readonly color = input('', { alias: 'appHighlight' });

  @HostBinding('style.backgroundColor') backgroundColor = '';
  @HostBinding('style.transition') transition = 'background-color 150ms ease';

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.backgroundColor = this.color() || '#fbf3ea';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.backgroundColor = '';
  }
}
