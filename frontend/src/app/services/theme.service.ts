import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

const THEME_KEY = 'almxlvx_theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly darkSignal = signal(false);

  constructor() {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(THEME_KEY) : null;
    const prefersDark = typeof window !== 'undefined'
      && (window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false);
    this.setDark(saved === 'dark' || (saved === null && prefersDark), false);
  }

  get isDark(): boolean {
    return this.darkSignal();
  }

  toggle(): void {
    this.setDark(!this.isDark, true);
  }

  private setDark(isDark: boolean, persist: boolean): void {
    this.darkSignal.set(isDark);
    this.document.documentElement.classList.toggle('dark-theme', isDark);
    this.document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    if (persist && typeof localStorage !== 'undefined') {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    }
  }
}
