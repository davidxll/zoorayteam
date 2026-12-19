import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLinkWithHref } from '@angular/router';
import { BookLinkComponent } from 'src/app/shared/book-link.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLinkWithHref, BookLinkComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <main
      class="mx-auto flex min-h-[75vh] max-w-6xl flex-col-reverse items-center justify-center gap-8 px-5 py-6 text-center md:flex-row md:justify-between md:text-left"
    >
      <div
        class="min-w-0 rounded-3xl bg-white/90 shadow-lg dark:bg-emerald-950/90 dark:text-emerald-50 p-5 lg:p-8"
      >
        <h1 class="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Zoorayteam
        </h1>
        <p
          class="mb-3 text-xl font-medium text-emerald-800 dark:text-emerald-200 sm:text-2xl"
        >
          A showroom for an Angular project.
        </p>
        <p
          class="max-w-md text-lg leading-relaxed text-emerald-950 dark:text-emerald-50"
        >
          Explore Angular components in action as you browse books in Fox Hound
          or plan a week of meals in Pandaemonium.
        </p>
        <nav
          aria-label="Showroom"
          class="mt-8 flex flex-wrap justify-center gap-4 md:justify-start"
        >
          <a
            routerLink="/fox-hound"
            class="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-3 font-semibold text-emerald-950 hover:bg-amber-300"
          >
            <img
              src="assets/img/generated-image.png"
              alt=""
              width="22"
              height="22"
              class="-rotate-12"
            />
            Explore Fox Hound
          </a>
          <a
            routerLink="/pandaemonium"
            class="rounded-lg border border-emerald-800 bg-white/60 px-5 py-3 font-semibold hover:bg-white dark:border-emerald-300 dark:bg-transparent dark:hover:bg-emerald-800"
          >
            Visit Pandaemonium
          </a>
        </nav>
      </div>
      <img
        src="assets/img/Designer.png"
        width="1024"
        height="1024"
        alt=""
        class="h-auto w-56 rounded-3xl border-4 border-white/90 shadow-xl sm:w-72 md:w-2/5 md:shrink-0 lg:w-[46%]"
      />
    </main>
    <div class="container mx-auto grid grid-cols-12 pt-4 pb-6 px-4">
      <app-book-link></app-book-link>
    </div>
  `,
})
export class HomeComponent {}
