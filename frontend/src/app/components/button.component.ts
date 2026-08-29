import { Component, HostBinding, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'pill' | 'accent';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Botón del sistema editorial.
 *
 * Se renderiza como <a> cuando hay routerLink (navegación real, abrible en
 * pestaña nueva) y como <button> en el resto de los casos. Las clases visuales
 * son las mismas para los dos.
 *
 * Variantes: primary = tinta sólida (acción principal) · secondary = papel con
 * filete · ghost = sin caja · accent = terracota sólido · danger = destructivo
 * discreto · pill = tinta sólida con radio completo (CTA de hero).
 */
@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (routerLink) {
      <a [routerLink]="routerLink" [class]="classes" [attr.aria-label]="ariaLabel">
        <ng-container [ngTemplateOutlet]="label"></ng-container>
      </a>
    } @else {
      <button
        [class]="classes"
        [disabled]="disabled"
        [attr.type]="type"
        [attr.aria-label]="ariaLabel"
        [attr.aria-busy]="loading ? 'true' : null"
        (click)="onClick.emit()"
      >
        <ng-container [ngTemplateOutlet]="label"></ng-container>
      </button>
    }

    <ng-template #label>
      @if (loading) {
        <span class="spinner" aria-hidden="true"></span>
      }
      <span class="btn-label"><ng-content></ng-content></span>
    </ng-template>
  `,
  styles: [`
    :host {
      display: inline-block;
      max-width: 100%;
    }

    :host(.is-full) {
      display: block;
      width: 100%;
    }

    .btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-2);
      font-family: var(--font-sans);
      font-weight: 500;
      letter-spacing: var(--tracking-normal);
      line-height: 1;
      white-space: nowrap;
      text-decoration: none;
      border: 1px solid transparent;
      border-radius: var(--radius-sm);
      cursor: pointer;
      transition:
        background-color var(--dur) var(--ease),
        border-color var(--dur) var(--ease),
        color var(--dur) var(--ease),
        box-shadow var(--dur) var(--ease),
        opacity var(--dur) var(--ease);
    }

    .btn-label {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .btn:disabled {
      cursor: not-allowed;
      opacity: 0.45;
    }

    .btn:focus-visible {
      box-shadow: var(--focus-ring);
    }

    /* ---------- Variantes ---------- */

    .primary {
      background-color: var(--ink);
      color: var(--ink-inverse);
    }

    .primary:hover:not(:disabled) {
      background-color: var(--ink-hover);
    }

    .primary:active:not(:disabled) {
      background-color: var(--ink-active);
    }

    .accent {
      background-color: var(--accent);
      color: var(--accent-ink);
    }

    .accent:hover:not(:disabled) {
      background-color: var(--accent-hover);
    }

    .secondary {
      background-color: var(--surface);
      color: var(--ink);
      border-color: var(--line-strong);
      box-shadow: var(--shadow-xs);
    }

    .secondary:hover:not(:disabled) {
      border-color: var(--line-heavy);
      background-color: var(--surface-hover);
    }

    .secondary:active:not(:disabled) {
      background-color: var(--surface-sunken);
    }

    .ghost {
      background-color: transparent;
      color: var(--ink-secondary);
    }

    .ghost:hover:not(:disabled) {
      background-color: var(--accent-soft);
      color: var(--accent);
    }

    .danger {
      background-color: transparent;
      color: var(--danger);
      border-color: var(--danger-line);
    }

    .danger:hover:not(:disabled) {
      background-color: var(--danger-soft);
      border-color: var(--danger);
    }

    .pill {
      border-radius: var(--radius-pill);
      background-color: var(--ink);
      color: var(--ink-inverse);
      padding-inline: 1.6em;
    }

    .pill:hover:not(:disabled) {
      background-color: var(--ink-hover);
    }

    /* ---------- Tamaños ---------- */

    .sm {
      padding: 0.5rem 0.75rem;
      font-size: var(--text-xs);
    }

    .md {
      padding: 0.625rem 1rem;
      font-size: var(--text-sm);
    }

    .lg {
      padding: 0.875rem 1.375rem;
      font-size: var(--text-body);
    }

    .full-width {
      display: flex;
      width: 100%;
    }

    /* ---------- Estado de carga ---------- */

    .spinner {
      width: 0.875em;
      height: 0.875em;
      flex-shrink: 0;
      border: 1.5px solid currentColor;
      border-top-color: transparent;
      border-radius: 50%;
      animation: btn-spin 0.6s linear infinite;
    }

    @keyframes btn-spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() disabled = false;
  @HostBinding('class.is-full') @Input() fullWidth = false;
  @Input() loading = false;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() routerLink: string | string[] | null = null;
  @Input() ariaLabel: string | null = null;
  @Output() onClick = new EventEmitter<void>();

  get classes(): string {
    return ['btn', this.variant, this.size, this.fullWidth ? 'full-width' : ''].join(' ').trim();
  }
}
