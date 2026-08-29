import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  OnInit,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from './button.component';
import { InputComponent } from './input.component';
import { ThemeService } from '../services/theme.service';

export type HeaderType = 'main' | 'catalog' | 'editor';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule, ButtonComponent, InputComponent],
  template: `
    <header [class]="getHeaderClasses()">
      <!-- Barra principal (home) -->
      <ng-container *ngIf="type === 'main'">
        <div class="bar u-page">
          <div class="bar-start">
            <button
              type="button"
              class="menu-btn"
              aria-label="Abrir menú"
              [attr.aria-expanded]="menuExpanded"
              (click)="onMenuClick.emit()"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <a routerLink="/" class="brand" aria-label="almxlvx.com — ir al inicio">
              <span class="brand-logo" aria-hidden="true">
                <img src="alMxlx-logo.webp" alt="" />
              </span>
            </a>
          </div>

          <div class="bar-search">
            <app-input
              type="search"
              variant="search"
              [placeholder]="searchPlaceholder"
              ariaLabel="Buscar proyecto"
              [(ngModel)]="searchDraft"
              (keyup.enter)="handleSearchSubmit()"
            ></app-input>
          </div>

          <div class="bar-end">
            <button
              type="button"
              class="theme-toggle"
              [attr.aria-label]="theme.isDark ? 'Cambiar a modo claro' : 'Cambiar a modo nocturno'"
              [attr.title]="theme.isDark ? 'Modo claro' : 'Modo nocturno'"
              [attr.aria-pressed]="theme.isDark"
              (click)="theme.toggle()"
            >
              <svg *ngIf="!theme.isDark" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 3v2M12 19v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M3 12h2M19 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/><circle cx="12" cy="12" r="4"/></svg>
              <svg *ngIf="theme.isDark" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M20.5 14.7A8.5 8.5 0 0 1 9.3 3.5 8.5 8.5 0 1 0 20.5 14.7Z"/></svg>
            </button>
            <ng-container *ngIf="userDisplayName; else mainLoginBtn">
              <a *ngIf="isAdmin" routerLink="/admin" routerLinkActive="is-current"
                 class="admin-link u-eyebrow">Panel del maestro</a>
              <span class="user" [title]="userDisplayName">
                <span class="user-avatar" aria-hidden="true">{{ userInitial }}</span>
                <span class="user-chip">{{ userDisplayName }}</span>
              </span>
              <app-button variant="secondary" size="sm" (onClick)="onLogoutClick.emit()">Salir</app-button>
            </ng-container>
            <ng-template #mainLoginBtn>
              <app-button variant="primary" size="sm" (onClick)="onLoginClick.emit()">
                Iniciar sesión
              </app-button>
            </ng-template>
          </div>
        </div>
      </ng-container>

      <!-- Barra de catálogo / panel -->
      <ng-container *ngIf="type === 'catalog'">
        <div class="bar u-page">
          <div class="bar-start">
            <button
              type="button"
              class="menu-btn"
              aria-label="Abrir menú"
              [attr.aria-expanded]="menuExpanded"
              (click)="onMenuClick.emit()"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <a routerLink="/" class="brand" aria-label="almxlvx.com — ir al inicio">
              <span class="brand-logo" aria-hidden="true">
                <img src="alMxlx-logo.webp" alt="" />
              </span>
            </a>

            <span class="brand-divider" aria-hidden="true"></span>
            <p class="page-title">{{ title }}</p>
          </div>

          @if (showSearch) {
          <div class="bar-search">
            <app-input
              type="search"
              variant="search"
              [placeholder]="searchPlaceholder"
              ariaLabel="Buscar en el catálogo"
              [(ngModel)]="searchDraft"
              (keyup.enter)="handleSearchSubmit()"
            ></app-input>
          </div>
          }

          <div class="bar-end">
            <button
              type="button"
              class="theme-toggle"
              [attr.aria-label]="theme.isDark ? 'Cambiar a modo claro' : 'Cambiar a modo nocturno'"
              [attr.title]="theme.isDark ? 'Modo claro' : 'Modo nocturno'"
              [attr.aria-pressed]="theme.isDark"
              (click)="theme.toggle()"
            >
              <svg *ngIf="!theme.isDark" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 3v2M12 19v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M3 12h2M19 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/><circle cx="12" cy="12" r="4"/></svg>
              <svg *ngIf="theme.isDark" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M20.5 14.7A8.5 8.5 0 0 1 9.3 3.5 8.5 8.5 0 1 0 20.5 14.7Z"/></svg>
            </button>
            <ng-container *ngIf="userDisplayName; else catalogLoginBtn">
              <a *ngIf="isAdmin" routerLink="/admin" routerLinkActive="is-current"
                 class="admin-link u-eyebrow">Panel del maestro</a>
              <span class="user" [title]="userDisplayName">
                <span class="user-avatar" aria-hidden="true">{{ userInitial }}</span>
                <span class="user-chip">{{ userDisplayName }}</span>
              </span>
              <app-button variant="secondary" size="sm" (onClick)="onLogoutClick.emit()">Salir</app-button>
            </ng-container>
            <ng-template #catalogLoginBtn>
              <app-button variant="secondary" size="sm" (onClick)="onUserClick.emit()">
                Iniciar sesión
              </app-button>
            </ng-template>
          </div>
        </div>
      </ng-container>

      <!-- Editor: chrome oscuro, fila primaria + cinta (contenido proyectado) -->
      <ng-container *ngIf="type === 'editor'">
        <div class="editor-shell u-chrome">
          <div class="editor-row-primary">
            <div class="editor-header-start">
              @if (readOnly) {
                <h1 class="editor-title-readonly">{{ title || titlePlaceholder }}</h1>
              } @else {
                <input
                  type="text"
                  class="editor-title-input"
                  name="editorPresentationTitle"
                  [(ngModel)]="titleDraft"
                  (ngModelChange)="onTitleDraftChange($event)"
                  [placeholder]="titlePlaceholder"
                  spellcheck="false"
                  maxlength="120"
                  aria-label="Nombre de la presentación"
                />
              }
            </div>
            <div class="editor-header-end">
              <button
                type="button"
                class="mini-btn"
                aria-label="Menú del editor"
                [attr.aria-expanded]="menuExpanded"
                aria-controls="editor-slide-menu"
                (click)="onMenuClick.emit()"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
              <a [routerLink]="homeLink" class="editor-home-link" title="Ir al inicio" aria-label="Ir al inicio">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
              </a>
              <span class="editor-sep" aria-hidden="true"></span>
              <div class="editor-primary-actions-host">
                <ng-content select="[editorPrimaryActions]"></ng-content>
              </div>
              <app-button
                variant="primary"
                size="sm"
                (onClick)="onPresentClick.emit()"
              >
                Presentar
              </app-button>
            </div>
          </div>
          <div class="editor-toolbar-row">
            <ng-content select="[editorToolbar]"></ng-content>
          </div>
        </div>
      </ng-container>
    </header>
  `,
  styles: [`
    :host {
      display: block;
    }

    /* ---------- Barras sobre papel (main / catalog) ---------- */

    header.main-topbar,
    header.catalog-topbar {
      position: sticky;
      top: 0;
      z-index: var(--z-header);
      background-color: var(--paper-translucent);
      -webkit-backdrop-filter: saturate(180%) blur(12px);
      backdrop-filter: saturate(180%) blur(12px);
      border-bottom: 1px solid var(--line);
    }

    .bar {
      display: flex;
      align-items: center;
      gap: var(--space-4);
      min-height: var(--header-h);
      padding-block: var(--space-3);
    }

    .bar-start {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      min-width: 0;
      flex: 0 1 auto;
    }

    .bar-search {
      flex: 1 1 auto;
      display: flex;
      justify-content: center;
      min-width: 0;
    }

    .bar-search app-input {
      width: 100%;
      max-width: 30rem;
    }

    .bar-end {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      /* Sin buscador (admin) no hay nada que empuje: el margen lo hace. */
      margin-left: auto;
      gap: var(--space-3);
      flex: 0 0 auto;
      min-width: 0;
    }

    .theme-toggle {
      display: inline-grid;
      place-items: center;
      width: 2.25rem;
      height: 2.25rem;
      padding: 0;
      border: 1px solid transparent;
      border-radius: var(--radius-pill);
      background: transparent;
      color: var(--ink-muted);
      cursor: pointer;
      transition: background-color var(--dur) var(--ease), color var(--dur) var(--ease);
    }

    .theme-toggle:hover {
      background-color: var(--surface-sunken);
      color: var(--accent);
    }

    /* ---------- Marca ---------- */

    .brand {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      color: var(--ink);
      text-decoration: none;
      border-radius: var(--radius-sm);
      transition: color var(--dur) var(--ease);
    }

    .brand:hover {
      color: var(--accent);
    }

    .brand-logo {
      position: relative;
      display: block;
      width: 2.75rem;
      height: 2.75rem;
      flex-shrink: 0;
      overflow: hidden;
      border-radius: 50%;
      background: var(--ink);
      transition: transform var(--dur) var(--ease);
    }

    .brand-logo img {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 100%;
      max-width: none;
      height: auto;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    }

    .brand-mark {
      flex-shrink: 0;
      overflow: visible;
      transition: transform var(--dur) var(--ease);
    }

    .brand:hover .brand-logo {
      transform: translateY(-1px);
    }

    .brand-word {
      font-family: var(--font-display);
      font-weight: 400;
      font-size: 1.5rem;
      line-height: var(--leading-tight);
      letter-spacing: var(--tracking-tight);
    }

    .brand-divider {
      width: 1px;
      align-self: stretch;
      margin-block: var(--space-1);
      background: var(--line-strong);
      flex-shrink: 0;
    }

    .page-title {
      font-family: var(--font-sans);
      font-size: var(--text-sm);
      font-weight: 600;
      letter-spacing: var(--tracking-wide);
      color: var(--ink-secondary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }

    /* ---------- Hamburguesa ---------- */

    .menu-btn {
      display: inline-flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 5px;
      width: 40px;
      height: 40px;
      padding: 0;
      flex-shrink: 0;
      background: none;
      border: none;
      border-radius: var(--radius-sm);
      color: var(--ink);
      cursor: pointer;
      transition: background-color var(--dur) var(--ease), color var(--dur) var(--ease);
    }

    .menu-btn:hover {
      background-color: var(--surface-sunken);
      color: var(--accent);
    }

    .menu-btn span {
      display: block;
      width: 18px;
      height: 1.5px;
      border-radius: var(--radius-pill);
      background-color: currentColor;
    }

    /* ---------- Usuario ---------- */

    .user {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      min-width: 0;
    }

    .user-avatar {
      display: grid;
      place-items: center;
      width: 1.75rem;
      height: 1.75rem;
      flex-shrink: 0;
      border-radius: var(--radius-pill);
      background-color: var(--surface-sunken);
      border: 1px solid var(--line);
      color: var(--ink);
      font-size: var(--text-xs);
      font-weight: 600;
      line-height: 1;
      text-transform: uppercase;
    }

    .user-chip {
      font-size: var(--text-sm);
      color: var(--ink-secondary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 10rem;
    }

    .admin-link {
      color: var(--ink-muted);
      text-decoration: none;
      white-space: nowrap;
      padding: var(--space-1) var(--space-1);
      border-radius: var(--radius-xs);
      transition: color var(--dur) var(--ease);
    }

    /* Ya estás en /admin: el enlace repetiría el título de la barra. */
    .admin-link.is-current {
      display: none;
    }

    .admin-link:hover {
      color: var(--accent);
    }

    /* ---------- Editor: chrome oscuro ---------- */

    header.editor-topbar {
      background-color: var(--chrome-bg);
      color: var(--chrome-ink);
    }

    .editor-shell {
      display: flex;
      flex-direction: column;
      width: 100%;
    }

    .editor-row-primary {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: var(--space-4);
      padding: var(--space-2) var(--space-4);
      border-bottom: 1px solid var(--chrome-line);
      overflow: visible;
    }

    .editor-primary-actions-host {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      flex-shrink: 0;
      overflow: visible;
    }

    .editor-toolbar-row {
      width: 100%;
      overflow: visible;
      background-color: var(--chrome-surface);
      border-bottom: 1px solid var(--chrome-line);
    }

    .editor-toolbar-row:empty {
      display: none;
    }

    .editor-header-start {
      display: flex;
      align-items: center;
      min-width: 0;
      flex: 1 1 auto;
      max-width: min(560px, 58vw);
    }

    .editor-header-end {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: var(--space-2);
      flex-shrink: 0;
      min-width: 0;
      overflow: visible;
    }

    .editor-sep {
      width: 1px;
      height: 1.25rem;
      background: var(--chrome-line-strong);
      flex-shrink: 0;
    }

    .mini-btn {
      display: inline-flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 4px;
      width: 40px;
      height: 40px;
      padding: 0;
      background: transparent;
      border: none;
      border-radius: var(--radius-sm);
      color: var(--chrome-ink-secondary);
      cursor: pointer;
      transition: background-color var(--dur) var(--ease), color var(--dur) var(--ease);
      flex-shrink: 0;
    }

    .mini-btn:hover {
      background-color: var(--chrome-surface-hover);
      color: var(--chrome-ink);
    }

    .mini-btn span {
      display: block;
      width: 16px;
      height: 1.5px;
      background-color: currentColor;
      border-radius: var(--radius-pill);
      flex-shrink: 0;
    }

    .editor-home-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      color: var(--chrome-ink-secondary);
      flex-shrink: 0;
      border-radius: var(--radius-sm);
      transition: color var(--dur) var(--ease), background-color var(--dur) var(--ease);
    }

    .editor-home-link:hover {
      color: var(--chrome-ink);
      background-color: var(--chrome-surface-hover);
    }

    /* El título es contenido, no un formulario: texto inline que revela
       un filete al hover y una caja al foco. */
    .editor-title-input {
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
      font-family: var(--font-sans);
      font-size: var(--text-body);
      font-weight: 500;
      letter-spacing: var(--tracking-tight);
      color: var(--chrome-ink);
      background-color: transparent;
      border: 1px solid transparent;
      border-radius: var(--radius-sm);
      padding: var(--space-2) var(--space-3);
      outline: none;
      text-overflow: ellipsis;
      transition:
        border-color var(--dur) var(--ease),
        background-color var(--dur) var(--ease),
        box-shadow var(--dur) var(--ease);
    }

    .editor-title-input:hover:not(:focus) {
      border-color: var(--chrome-line);
    }

    .editor-title-input::placeholder {
      color: var(--chrome-ink-muted);
    }

    .editor-title-input:focus {
      background-color: var(--chrome-sunken);
      border-color: var(--chrome-line-strong);
      box-shadow: 0 0 0 3px var(--chrome-accent-soft);
    }

    .editor-title-readonly {
      margin: 0;
      font-family: var(--font-sans);
      font-size: var(--text-body);
      font-weight: 500;
      letter-spacing: var(--tracking-tight);
      color: var(--chrome-ink);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      padding: var(--space-2) var(--space-3);
    }

    /* ---------- Responsive ---------- */

    @media (max-width: 1024px) {
      .bar-search app-input {
        max-width: 24rem;
      }

      .user-chip {
        max-width: 7rem;
      }
    }

    @media (max-width: 768px) {
      .bar {
        flex-wrap: wrap;
        row-gap: var(--space-3);
      }

      .bar-start {
        flex: 1 1 auto;
      }

      .bar-end {
        flex: 0 0 auto;
        gap: var(--space-2);
      }

      .bar-search {
        order: 3;
        flex-basis: 100%;
      }

      .bar-search app-input {
        max-width: none;
      }

      .admin-link {
        display: none;
      }
    }

    @media (max-width: 560px) {
      .brand-word,
      .user-chip {
        display: none;
      }

      .page-title {
        font-size: var(--text-xs);
      }

      .editor-header-start {
        max-width: none;
      }
    }

    /* ---------- Editor en teléfono ----------
       Los cinco controles de la fila primaria (menú, inicio, categoría,
       guardar, presentar) suman ~427px y no caben en 390. Se parte en dos
       filas: el título arriba, las acciones abajo repartidas. */
    @media (max-width: 640px) {
      .editor-row-primary {
        flex-wrap: wrap;
        row-gap: var(--space-2);
        padding-inline: var(--space-3);
      }

      .editor-header-start {
        flex: 1 1 100%;
        order: 1;
      }

      .editor-header-end {
        flex: 1 1 100%;
        order: 2;
        flex-shrink: 1;
        justify-content: space-between;
        gap: var(--space-2);
      }

      /* El drawer ya lleva a Inicio: el icono duplica navegación y ocupa 40px. */
      .editor-home-link,
      .editor-sep {
        display: none;
      }

      .editor-primary-actions-host {
        flex: 1 1 auto;
        min-width: 0;
      }

      .editor-title-input,
      .editor-title-readonly {
        font-size: var(--text-sm);
      }
    }
  `]
})
export class HeaderComponent implements OnInit, OnChanges {
  protected readonly theme = inject(ThemeService);
  @Input() type: HeaderType = 'main';
  /** Se conserva por compatibilidad con integraciones anteriores. */
  @Input() logoText = 'D';
  @Input() title = '';
  @Input() titlePlaceholder = 'Nombre de la presentación';
  @Input() searchPlaceholder = 'Busca entre los proyectos...';
  /** false oculta el buscador (p. ej. el panel de admin, donde no hay nada que buscar). */
  @Input() showSearch = true;
  @Input() homeLink = '/';
  /** Estado del panel lateral del editor (para aria-expanded del botón menú). */
  @Input() menuExpanded = false;
  /** Nombre a mostrar cuando hay sesión iniciada (main/catalog); null = mostrar botón de login. */
  @Input() userDisplayName: string | null = null;
  @Input() isAdmin = false;
  /** Precarga el buscador (ej. con el ?q= actual del catálogo). */
  @Input() initialQuery = '';
  /** type="editor": true = título como texto plano (vista Ver Presentación). */
  @Input() readOnly = false;
  @Output() onMenuClick = new EventEmitter<void>();
  @Output() onLoginClick = new EventEmitter<void>();
  @Output() onUserClick = new EventEmitter<void>();
  @Output() onLogoutClick = new EventEmitter<void>();
  @Output() onPresentClick = new EventEmitter<void>();
  @Output() titleChange = new EventEmitter<string>();
  /** Se dispara al presionar Enter en el buscador (main/catalog). */
  @Output() searchSubmit = new EventEmitter<string>();

  /** Borrador local del título (evita saltos del cursor con solo [value]). */
  titleDraft = '';
  searchDraft = '';

  /** Inicial para el avatar del usuario (solo presentación). */
  get userInitial(): string {
    return (this.userDisplayName ?? '').trim().charAt(0) || '·';
  }

  ngOnInit(): void {
    this.titleDraft = this.title;
    this.searchDraft = this.initialQuery;
  }

  handleSearchSubmit(): void {
    this.searchSubmit.emit(this.searchDraft.trim());
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['title'] && this.title !== this.titleDraft) {
      if (typeof document !== 'undefined') {
        const ae = document.activeElement;
        if (ae instanceof HTMLElement && ae.classList.contains('editor-title-input')) {
          return;
        }
      }
      this.titleDraft = this.title;
    }
  }

  onTitleDraftChange(value: string): void {
    this.titleChange.emit(value);
  }

  getHeaderClasses(): string {
    const base = `topbar ${this.type}-topbar`;
    return this.type === 'editor' ? `${base} editor-topbar-stacked` : base;
  }
}
