import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SelectOption {
  value: string | number;
  label: string;
}

/**
 * Desplegable del sistema editorial. Es un listbox propio (no un <select>
 * nativo) para poder controlar la tipografía y el filete, así que carga con la
 * responsabilidad del teclado: flechas para moverse, Enter/Espacio para elegir,
 * Escape para cerrar y Home/End para saltar a los extremos.
 */
@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="select" #selectWrapper>
      <button
        type="button"
        class="trigger"
        [class.is-open]="isOpen"
        [class.is-placeholder]="!hasSelection"
        (click)="toggleDropdown()"
        (keydown)="onTriggerKeydown($event)"
        [attr.aria-expanded]="isOpen"
        aria-haspopup="listbox"
        [attr.aria-label]="ariaLabel"
      >
        <span class="trigger-text">{{ selectedLabel }}</span>
        <svg class="chevron" [class.is-open]="isOpen" width="12" height="12" viewBox="0 0 24 24"
             fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
             stroke-linejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      @if (isOpen) {
        <div class="menu" role="listbox" [attr.aria-label]="ariaLabel">
          @for (option of options; track option.value; let i = $index) {
            <button
              type="button"
              class="item"
              role="option"
              [class.selected]="option.value === selectedValue"
              [class.active]="i === activeIndex"
              [attr.aria-selected]="option.value === selectedValue"
              (click)="selectOption(option)"
              (mouseenter)="activeIndex = i"
            >
              <span class="item-label">{{ option.label }}</span>
              @if (option.value === selectedValue) {
                <svg class="check" width="13" height="13" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
                     stroke-linejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .select {
      position: relative;
      width: 100%;
    }

    .trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      width: 100%;
      padding: 0.5625rem 0.875rem;
      font-family: var(--font-sans);
      font-size: var(--text-sm);
      font-weight: 500;
      color: var(--ink);
      background-color: var(--surface);
      border: 1px solid var(--line-strong);
      border-radius: var(--radius-sm);
      cursor: pointer;
      text-align: left;
      transition:
        border-color var(--dur) var(--ease),
        background-color var(--dur) var(--ease),
        box-shadow var(--dur) var(--ease);
    }

    .trigger:hover {
      border-color: var(--line-heavy);
    }

    .trigger.is-open {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-soft);
    }

    .trigger:focus-visible {
      box-shadow: var(--focus-ring);
    }

    .trigger.is-placeholder .trigger-text {
      color: var(--ink-muted);
      font-weight: 400;
    }

    .trigger-text {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .chevron {
      flex-shrink: 0;
      color: var(--ink-muted);
      transition: transform var(--dur) var(--ease), color var(--dur) var(--ease);
    }

    .chevron.is-open {
      transform: rotate(180deg);
      color: var(--accent);
    }

    .menu {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      z-index: var(--z-dropdown);
      display: flex;
      flex-direction: column;
      padding: var(--space-1);
      background-color: var(--surface);
      border: 1px solid var(--line-strong);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      max-height: 17rem;
      overflow-y: auto;
      animation: u-fade-up var(--dur) var(--ease-out);
    }

    .item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-2);
      width: 100%;
      padding: 0.5rem 0.625rem;
      font-family: var(--font-sans);
      font-size: var(--text-sm);
      color: var(--ink-secondary);
      background-color: transparent;
      border: none;
      border-radius: var(--radius-xs);
      text-align: left;
      cursor: pointer;
      transition: background-color var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease);
    }

    .item-label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .item.active {
      background-color: var(--surface-sunken);
      color: var(--ink);
    }

    .item.selected {
      color: var(--ink);
      font-weight: 500;
    }

    .check {
      flex-shrink: 0;
      color: var(--accent);
    }
  `]
})
export class SelectComponent {
  @Input() options: SelectOption[] = [];
  @Input() selectedValue: string | number | null = null;
  @Input() placeholder = 'Selecciona una opción';
  @Input() ariaLabel: string | null = null;
  @Output() valueChange = new EventEmitter<string | number>();

  @ViewChild('selectWrapper') selectWrapper!: ElementRef<HTMLElement>;

  isOpen = false;
  /** Opción resaltada por teclado; -1 mientras no se navegue. */
  activeIndex = -1;

  get hasSelection(): boolean {
    return this.options.some(opt => opt.value === this.selectedValue);
  }

  get selectedLabel(): string {
    return this.options.find(opt => opt.value === this.selectedValue)?.label ?? this.placeholder;
  }

  toggleDropdown(): void {
    this.isOpen = !this.isOpen;
    this.activeIndex = this.isOpen
      ? this.options.findIndex(opt => opt.value === this.selectedValue)
      : -1;
  }

  selectOption(option: SelectOption): void {
    this.selectedValue = option.value;
    this.valueChange.emit(option.value);
    this.close();
  }

  onTriggerKeydown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'Escape':
        if (this.isOpen) {
          event.preventDefault();
          this.close();
        }
        return;
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault();
        if (!this.isOpen) {
          this.toggleDropdown();
          return;
        }
        this.moveActive(event.key === 'ArrowDown' ? 1 : -1);
        return;
      case 'Home':
      case 'End':
        if (!this.isOpen) return;
        event.preventDefault();
        this.activeIndex = event.key === 'Home' ? 0 : this.options.length - 1;
        return;
      case 'Enter':
      case ' ':
        if (this.isOpen && this.activeIndex >= 0) {
          event.preventDefault();
          this.selectOption(this.options[this.activeIndex]);
        }
        return;
      default:
        return;
    }
  }

  private moveActive(delta: number): void {
    if (this.options.length === 0) return;
    const next = this.activeIndex + delta;
    this.activeIndex = (next + this.options.length) % this.options.length;
  }

  private close(): void {
    this.isOpen = false;
    this.activeIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.selectWrapper && !this.selectWrapper.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }
}
