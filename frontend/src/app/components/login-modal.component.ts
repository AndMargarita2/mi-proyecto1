import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from './button.component';
import { InputComponent } from './input.component';
import { AuthService } from '../services/auth.service';

type AuthMode = 'login' | 'register';

@Component({
  selector: 'app-login-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent, InputComponent],
  template: `
    <div
      *ngIf="open"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Acceso a almxlvx.com"
      (click)="onBackdropClick($event)"
    >
      <div class="modal-card">
        <button type="button" class="modal-close" aria-label="Cerrar" (click)="close()">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <span class="modal-brand">
          <svg class="brand-mark" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="4.25" width="13" height="9.5" rx="1.75"
                  stroke="currentColor" stroke-width="1.3" opacity="0.42" />
            <rect x="8" y="10.25" width="13" height="9.5" rx="1.75"
                  fill="var(--surface)" stroke="currentColor" stroke-width="1.3" />
          </svg>
          <span class="modal-logo" aria-hidden="true">
            <img src="alMxlx-logo.webp" alt="" />
          </span>
          <span class="brand-word">almxlvx.com</span>
        </span>

        <ng-container *ngIf="mode === 'login'; else requestAccessBlock">
          <p class="u-eyebrow modal-eyebrow">Bienvenido de vuelta</p>
          <h2>Iniciar sesión</h2>

          <form (ngSubmit)="submit()">
            <div class="field">
              <label class="u-eyebrow" for="login-modal-email">Correo</label>
              <app-input
                id="login-modal-email"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                [(ngModel)]="email"
                name="email"
                ariaLabel="Correo"
              ></app-input>
            </div>

            <div class="field">
              <label class="u-eyebrow" for="login-modal-password">Contraseña</label>
              <app-input
                id="login-modal-password"
                type="password"
                placeholder="••••••••"
                [(ngModel)]="password"
                name="password"
                ariaLabel="Contraseña"
                [hasError]="!!errorMessage"
                [helperText]="errorMessage"
              ></app-input>
            </div>

            <app-button type="submit" variant="primary" [fullWidth]="true" [disabled]="submitting">
              {{ submitting ? 'Entrando…' : 'Entrar' }}
            </app-button>
          </form>

          <button type="button" class="mode-toggle" (click)="toggleMode()">
            ¿No tienes cuenta? <span>Solicita acceso</span>
          </button>
        </ng-container>

        <ng-template #requestAccessBlock>
          <ng-container *ngIf="!requestSent; else requestSentBlock">
            <p class="u-eyebrow modal-eyebrow">Solicitar acceso</p>
            <h2>Crea tu cuenta</h2>
            <p class="hint-text">
              Tu solicitud llega al maestro (admin de la plataforma). Cuando la apruebe podrás
              iniciar sesión.
            </p>

            <form (ngSubmit)="submit()">
              <div class="field">
                <label class="u-eyebrow" for="login-modal-name">Nombre</label>
                <app-input
                  id="login-modal-name"
                  type="text"
                  placeholder="Tu nombre"
                  [(ngModel)]="displayName"
                  name="displayName"
                  ariaLabel="Nombre"
                ></app-input>
              </div>

              <div class="field">
                <label class="u-eyebrow" for="login-modal-request-email">Correo</label>
                <app-input
                  id="login-modal-request-email"
                  type="email"
                  placeholder="tucorreo@ejemplo.com"
                  [(ngModel)]="email"
                  name="email"
                  ariaLabel="Correo"
                ></app-input>
              </div>

              <div class="field">
                <label class="u-eyebrow" for="login-modal-request-password">Contraseña</label>
                <app-input
                  id="login-modal-request-password"
                  type="password"
                  placeholder="••••••••"
                  [(ngModel)]="password"
                  name="password"
                  ariaLabel="Contraseña"
                  [hasError]="!!errorMessage"
                  [helperText]="errorMessage"
                ></app-input>
              </div>

              <app-button type="submit" variant="primary" [fullWidth]="true" [disabled]="submitting">
                {{ submitting ? 'Enviando…' : 'Solicitar acceso' }}
              </app-button>
            </form>

            <button type="button" class="mode-toggle" (click)="toggleMode()">
              ¿Ya tienes cuenta? <span>Inicia sesión</span>
            </button>
          </ng-container>

          <ng-template #requestSentBlock>
            <p class="u-eyebrow modal-eyebrow">Acceso</p>
            <h2>Solicitud enviada</h2>
            <p class="hint-text">{{ requestSentMessage }}</p>
            <app-button variant="primary" [fullWidth]="true" (onClick)="close()">
              Entendido
            </app-button>
          </ng-template>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    :host {
      font-family: var(--font-sans);
    }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: var(--z-modal);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-4);
      background-color: var(--scrim);
      -webkit-backdrop-filter: blur(6px);
      backdrop-filter: blur(6px);
      animation: u-fade-in var(--dur) var(--ease) both;
    }

    .modal-card {
      position: relative;
      width: 100%;
      max-width: 24rem;
      padding: var(--space-6) var(--space-5) var(--space-5);
      background-color: var(--surface);
      border: 1px solid var(--line);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-xl);
      animation: u-fade-up var(--dur-slow) var(--ease-out) both;
    }

    .modal-brand {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      color: var(--ink);
      margin-bottom: var(--space-5);
    }

    .brand-mark {
      flex-shrink: 0;
      overflow: visible;
    }

    .modal-logo {
      position: relative;
      display: block;
      width: 1.5rem;
      height: 1.5rem;
      flex-shrink: 0;
      overflow: hidden;
      border-radius: 50%;
      background: var(--ink);
    }

    .modal-logo img {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 100%;
      max-width: none;
      height: auto;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    }

    .brand-word {
      font-family: var(--font-display);
      font-weight: 400;
      font-size: 1.25rem;
      line-height: 1;
      letter-spacing: var(--tracking-tight);
    }

    .modal-close {
      position: absolute;
      top: var(--space-3);
      right: var(--space-3);
      display: grid;
      place-items: center;
      width: 2rem;
      height: 2rem;
      padding: 0;
      background: none;
      border: none;
      border-radius: var(--radius-pill);
      color: var(--ink-muted);
      cursor: pointer;
      transition: background-color var(--dur) var(--ease), color var(--dur) var(--ease);
    }

    .modal-close:hover {
      color: var(--ink);
      background-color: var(--surface-sunken);
    }

    .modal-eyebrow {
      margin-bottom: var(--space-2);
    }

    h2 {
      margin: 0 0 var(--space-5);
      font-family: var(--font-display);
      font-weight: 400;
      font-size: var(--text-h2);
      line-height: var(--leading-snug);
      letter-spacing: var(--tracking-tight);
      color: var(--ink);
    }

    .hint-text {
      margin: calc(var(--space-4) * -1) 0 var(--space-5);
      font-size: var(--text-sm);
      line-height: var(--leading-normal);
      color: var(--ink-secondary);
    }

    form {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    label {
      color: var(--ink-secondary);
    }

    .mode-toggle {
      display: block;
      width: 100%;
      margin-top: var(--space-5);
      padding: var(--space-2) 0 0;
      background: none;
      border: none;
      border-top: 1px solid var(--line);
      font-size: var(--text-sm);
      color: var(--ink-muted);
      text-align: center;
      cursor: pointer;
      transition: color var(--dur) var(--ease);
    }

    .mode-toggle span {
      color: var(--accent);
      font-weight: 500;
    }

    .mode-toggle:hover span {
      color: var(--accent-hover);
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    @media (max-width: 560px) {
      .modal-card {
        padding: var(--space-5) var(--space-4) var(--space-4);
      }
    }
  `]
})
export class LoginModalComponent {
  @Input() open = false;
  @Input() mode: AuthMode = 'login';
  @Output() closed = new EventEmitter<void>();
  @Output() authenticated = new EventEmitter<void>();

  protected email = '';
  protected password = '';
  protected displayName = '';
  protected errorMessage = '';
  protected submitting = false;
  protected requestSent = false;
  protected requestSentMessage = '';

  constructor(
    private readonly auth: AuthService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) this.close();
  }

  toggleMode(): void {
    this.mode = this.mode === 'login' ? 'register' : 'login';
    this.errorMessage = '';
    this.requestSent = false;
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.close();
  }

  close(): void {
    this.errorMessage = '';
    this.submitting = false;
    this.requestSent = false;
    this.closed.emit();
  }

  submit(): void {
    if (!this.email.trim() || !this.password.trim()) {
      this.errorMessage = 'Completa correo y contraseña.';
      return;
    }
    if (this.mode === 'register' && !this.displayName.trim()) {
      this.errorMessage = 'Ingresa tu nombre.';
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    if (this.mode === 'register') {
      this.auth.requestAccess(this.email.trim(), this.password, this.displayName.trim()).subscribe({
        next: mensaje => {
          this.submitting = false;
          this.resetFields();
          this.requestSent = true;
          this.requestSentMessage = mensaje;
          this.cdr.markForCheck();
        },
        error: err => {
          this.submitting = false;
          this.errorMessage = err?.error?.detail ?? 'No se pudo enviar la solicitud.';
          this.cdr.markForCheck();
        }
      });
      return;
    }

    this.auth.login(this.email.trim(), this.password).subscribe({
      next: () => {
        this.submitting = false;
        this.resetFields();
        this.authenticated.emit();
        this.cdr.markForCheck();
      },
      error: err => {
        this.submitting = false;
        this.errorMessage = err?.error?.detail ?? 'No se pudo iniciar sesión.';
        this.cdr.markForCheck();
      }
    });
  }

  private resetFields(): void {
    this.email = '';
    this.password = '';
    this.displayName = '';
  }
}
