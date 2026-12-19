import {
  Component,
  DestroyRef,
  inject,
  Injectable,
  signal,
} from '@angular/core';

const THEME_KEY = 'zoorayteam.theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly system = window.matchMedia('(prefers-color-scheme: dark)');
  private readonly darkMode = signal(this.system.matches);
  readonly dark = this.darkMode.asReadonly();

  private readonly followSystem = () => this.darkMode.set(this.system.matches);

  constructor() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') {
        this.darkMode.set(saved === 'dark');
        return;
      }
    } catch {
      // Storage may be blocked by the browser.
    }
    this.system.addEventListener('change', this.followSystem);
    inject(DestroyRef).onDestroy(() =>
      this.system.removeEventListener('change', this.followSystem),
    );
  }

  toggle(): void {
    this.system.removeEventListener('change', this.followSystem);
    this.darkMode.update((dark) => !dark);
    try {
      localStorage.setItem(THEME_KEY, this.dark() ? 'dark' : 'light');
    } catch {
      // Keep the selection for this session.
    }
  }
}

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  template: `
    <button
      type="button"
      aria-label="Dark mode"
      [attr.aria-pressed]="theme.dark()"
      [title]="theme.dark() ? 'Switch to light mode' : 'Switch to dark mode'"
      class="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/15"
      (click)="theme.toggle()"
    >
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        @if (theme.dark()) {
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
          />
        } @else {
          <path d="M21 13A9 9 0 0 1 11 3a7 7 0 0 0 10 10Z" />
        }
      </svg>
    </button>
  `,
})
export class ThemeToggleComponent {
  protected readonly theme = inject(ThemeService);
}
