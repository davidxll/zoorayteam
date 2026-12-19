import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  RouterLinkActive,
  RouterLinkWithHref,
  RouterOutlet,
} from '@angular/router';

import { AlertComponent } from './shared/alerts/alert.component';
import {
  ThemeService,
  ThemeToggleComponent,
} from './shared/theme-toggle.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NgClass,
    RouterOutlet,
    RouterLinkWithHref,
    RouterLinkActive,
    AlertComponent,
    ThemeToggleComponent,
  ],
  host: {
    class: 'ag-theme-mode',
    '[class.dark]': 'theme.dark()',
    '[attr.data-ag-theme-mode]': "theme.dark() ? 'dark' : 'light'",
  },
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div
      class="app-shell grid min-h-screen max-h-screen min-w-full max-w-full grid-rows-[auto,1fr,auto]"
    >
      <header class="bg-emerald-950 p-2 text-white">
        <div class="container mx-auto">
          <div class="flex justify-between items-center">
            <button
              #toggle
              aria-controls="mobile-nav"
              [attr.aria-expanded]="showMobileNav"
              (click)="openMobileNav()"
              class="block sm:hidden mr-2"
              aria-label="Open navigation menu"
            >
              <img
                class="h-6 w-6"
                src="./assets/icons/burger-menu.svg"
                alt="Navigation menu icon"
              />
            </button>

            <nav
              id="mobile-nav"
              aria-label="Primary"
              [inert]="!showMobileNav"
              (keydown.escape)="closeMobileNav(); toggle.focus()"
              class="sm:hidden absolute top-0 p-2 mb-6 w-72 h-screen bg-gray-900 drop-shadow-lg backdrop-filter backdrop-blur-3xl transition-all ease-in duration-200 z-50"
              [ngClass]="{
                '-left-72': !showMobileNav,
                'left-0': showMobileNav,
              }"
            >
              <div class="flex justify-end mt-2 mb-5 px-3">
                <button
                  (click)="closeMobileNav(); toggle.focus()"
                  aria-label="Close navigation menu"
                >
                  <img
                    class="h-6 w-6"
                    src="./assets/icons/close.svg"
                    alt="Close icon"
                  />
                </button>
              </div>

              <ul class="flex flex-col text-xl space-y-2 items-stretch w-full">
                <li>
                  <a
                    (click)="closeMobileNav()"
                    class="app-nav-forest"
                    routerLink="/fox-hound"
                    routerLinkActive="app-nav-active"
                    ariaCurrentWhenActive="page"
                    >Fox Hound</a
                  >
                </li>
                <li>
                  <a
                    (click)="closeMobileNav()"
                    class="app-nav-bamboo"
                    routerLink="/pandaemonium"
                    routerLinkActive="app-nav-active"
                    ariaCurrentWhenActive="page"
                    >Pandaemonium</a
                  >
                </li>
              </ul>
            </nav>

            <div class="flex items-center sm:mr-auto">
              <img
                width="36"
                height="36"
                class="mr-3 shrink-0"
                src="assets/img/favicon-preview.png"
                alt=""
              />
              <a class="text-xl font-semibold" routerLink="/">Zoorayteam</a>
            </div>

            <nav aria-label="Primary" class="hidden sm:block">
              <ul class="flex items-center space-x-3">
                <li>
                  <a
                    class="app-nav-forest"
                    routerLink="/fox-hound"
                    routerLinkActive="app-nav-active"
                    ariaCurrentWhenActive="page"
                    >Fox Hound</a
                  >
                </li>
                <li>
                  <a
                    class="app-nav-bamboo"
                    routerLink="/pandaemonium"
                    routerLinkActive="app-nav-active"
                    ariaCurrentWhenActive="page"
                    >Pandaemonium</a
                  >
                </li>
              </ul>
            </nav>
            <app-theme-toggle class="sm:ml-3" />
          </div>
        </div>
      </header>

      <div class="pt-4 px-2 text-white md:pt-8 overflow-y-scroll scroll-thin">
        <router-outlet></router-outlet>
      </div>

      <footer
        class="hidden sm:block bg-gray-900 bg-opacity-60 backdrop-filter backdrop-blur-lg text-sm text-white py-4"
      >
        <p class="text-center">Made with Bamboo and Love</p>
      </footer>
    </div>

    <div class="pointer-events-none absolute bottom-12 w-full">
      <app-alert></app-alert>
    </div>
  `,
})
export class AppComponent {
  protected readonly theme = inject(ThemeService);
  protected showMobileNav = false;

  protected openMobileNav(): void {
    this.showMobileNav = true;
  }

  protected closeMobileNav(): void {
    this.showMobileNav = false;
  }
}
