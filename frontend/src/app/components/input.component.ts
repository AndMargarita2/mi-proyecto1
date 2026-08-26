import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/**
 * Campo de texto del sistema editorial: fondo hundido sobre papel, filete fino
 * y un único anillo de foco en acento. `variant="search"` le pone lupa y radio
 * completo para las barras de búsqueda del header.
 */
@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="field" [class.is-search]="variant === 'search'">
      <div class="control">
        @if (variant === 'search') {
          <svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        }
        <input
          [type]="type"
          [placeholder]="placeholder"
          [value]="value"
          [disabled]="disabled"
          (input)="onInput($event)"
          (blur)="onBlur()"
          [attr.aria-label]="ariaLabel"
          [attr.aria-invalid]="hasError ? 'true' : null"
          [class.error]="hasError"
        />
      </div>
      @if (helperText) {
        <p class="helper" [class.error]="hasError">{{ helperText }}</p>
      }
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
      width: 100%;
    }

    .control {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
    }

    .icon {
      position: absolute;
      left: 0.875rem;
      color: var(--ink-muted);
      pointer-events: none;
      transition: color var(--dur) var(--ease);
    }

    input {
      width: 100%;
      padding: 0.625rem 0.875rem;
      font-family: var(--font-sans);
      font-size: var(--text-sm);
      color: var(--ink);
      background-color: var(--surface);
      border: 1px solid var(--line-strong);
      border-radius: var(--radius-sm);
      transition:
        border-color var(--dur) var(--ease),
        background-color var(--dur) var(--ease),
        box-shadow var(--dur) var(--ease);
    }

    .is-search input {
      padding-left: 2.375rem;
      border-radius: var(--radius-pill);
      background-color: var(--surface-sunken);
      border-color: transparent;
    }

    input::placeholder {
      color: var(--ink-muted);
    }

    input:hover:not(:disabled):not(:focus) {
      border-color: var(--line-heavy);
    }

    .is-search input:hover:not(:disabled):not(:focus) {
      border-color: transparent;
      background-color: var(--paper-deep);
    }

    input:focus {
      outline: none;
      background-color: var(--surface);
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-soft);
    }

    .control:focus-within .icon {
      color: var(--accent);
    }

    input:disabled {
      background-color: var(--surface-sunken);
      color: var(--ink-faint);
      cursor: not-allowed;
    }

    input.error {
      border-color: var(--danger-line);
    }

    input.error:focus {
      border-color: var(--danger);
      box-shadow: 0 0 0 3px var(--danger-soft);
    }

    /* Quita la X nativa de Chrome en type=search: ya tenemos nuestra lupa. */
    input[type='search']::-webkit-search-decoration,
    input[type='search']::-webkit-search-cancel-button {
      -webkit-appearance: none;
    }

    .helper {
      font-size: var(--text-xs);
      color: var(--ink-muted);
      padding-inline: 0.125rem;
    }

    .helper.error {
      color: var(--danger);
    }
  `],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ]
})
export class InputComponent implements ControlValueAccessor {
  @Input() type: 'text' | 'email' | 'password' | 'number' | 'search' = 'text';
  /** 'search' añade lupa y forma de píldora (barras de búsqueda del header). */
  @Input() variant: 'default' | 'search' = 'default';
  @Input() placeholder = '';
  @Input() disabled = false;
  @Input() hasError = false;
  @Input() helperText = '';
  @Input() ariaLabel: string | null = null;
  @Output() valueChange = new EventEmitter<string>();

  value = '';

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.valueChange.emit(this.value);
    this.onChange(this.value);
  }

  onChange = (value: any) => {};
  onTouched = () => {};

  writeValue(value: any): void {
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onBlur(): void {
    this.onTouched();
  }
}
