import { Directive, ElementRef, Renderer2, effect, inject, input } from '@angular/core';

/**
 * Grise l'élément et ajoute une étiquette "Complet" quand il ne reste plus de places.
 * Utilisation : <article [appSoldOut]="placesRestantes">
 * (les classes CSS sont dans styles.scss)
 */
@Directive({ selector: '[appSoldOut]' })
export class SoldOutDirective {
  readonly seatsLeft = input.required<number>({ alias: 'appSoldOut' });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private ribbon: HTMLElement | null = null;

  constructor() {
    // effect() se relance à chaque changement de seatsLeft
    effect(() => {
      if (this.seatsLeft() <= 0) {
        this.showRibbon();
      } else {
        this.hideRibbon();
      }
    });
  }

  private showRibbon(): void {
    if (this.ribbon) return;

    this.ribbon = this.renderer.createElement('span');
    this.renderer.addClass(this.ribbon, 'sold-out-ribbon');
    this.renderer.appendChild(this.ribbon, this.renderer.createText('Complet'));
    this.renderer.appendChild(this.host.nativeElement, this.ribbon);
    this.renderer.addClass(this.host.nativeElement, 'sold-out');
  }

  private hideRibbon(): void {
    if (!this.ribbon) return;

    this.renderer.removeChild(this.host.nativeElement, this.ribbon);
    this.renderer.removeClass(this.host.nativeElement, 'sold-out');
    this.ribbon = null;
  }
}
