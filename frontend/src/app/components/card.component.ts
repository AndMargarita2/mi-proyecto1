import { Component, HostBinding, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type CardVariant = 'default' | 'elevated' | 'outlined';

/**
 * Contenedor de papel. En el sistema editorial la jerarquía la marca el filete
 * y una sombra muy suave, nunca un borde grueso de color.
 *
 * default  = superficie plana con filete
 * elevated = superficie con sombra que crece al hover (tarjetas de catálogo)
 * outlined = solo filete marcado, sin relleno (bloques secundarios)
 */
@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article [class]="'card ' + variant" [class.clickable]="clickable">
      <ng-content></ng-content>
    </article>
  `,
  styles: [`
    :host {
      display: block;
      min-width: 0;
    }

    .card {
      display: flex;
      flex-direction: column;
      height: 100%;
      background-color: var(--surface);
      border: 1px solid var(--line);
      border-radius: var(--radius-md);
      overflow: hidden;
      transition:
        border-color var(--dur) var(--ease),
        box-shadow var(--dur) var(--ease),
        transform var(--dur) var(--ease-out);
    }

    .default {
      box-shadow: none;
    }

    .elevated {
      box-shadow: var(--shadow-sm);
    }

    .outlined {
      background-color: transparent;
      border-color: var(--line-strong);
    }

    .clickable {
      cursor: pointer;
    }

    .clickable:hover {
      border-color: var(--line-strong);
      box-shadow: var(--shadow-md);
      transform: translateY(-2px);
    }

    .clickable:active {
      transform: translateY(0);
      box-shadow: var(--shadow-sm);
    }

    :host(:focus-visible) .card {
      box-shadow: var(--focus-ring);
    }
  `]
})
export class CardComponent {
  @Input() variant: CardVariant = 'elevated';
  @HostBinding('class.is-clickable') @Input() clickable = false;
}
