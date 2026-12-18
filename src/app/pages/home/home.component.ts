import { Component } from '@angular/core';
import { RouterLinkWithHref } from '@angular/router';
import { BookLinkComponent } from '../book-link.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLinkWithHref, BookLinkComponent],
  template: `
    <main class="mx-auto flex min-h-[75vh] max-w-5xl flex-col-reverse items-center justify-center gap-8 px-5 py-10 text-center md:flex-row md:justify-between md:text-left">
      <div>
        <h1 class="text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">Zoorayteam</h1>
        <p class="mb-3 text-xl font-medium text-purple-300 sm:text-2xl">
          A showroom for an Angular project.
        </p>
        <p class="max-w-md text-lg leading-relaxed text-gray-300">
          Explore Angular components in action as you browse books in the Library
          or plan a week of meals in the Kitchen.
        </p>
        <nav aria-label="Showroom" class="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
          <a routerLink="/library" class="rounded-lg bg-purple-600 px-5 py-3 font-semibold hover:bg-purple-500">
            Explore the Library
          </a>
          <a routerLink="/kitchen" class="rounded-lg border border-purple-400 px-5 py-3 font-semibold hover:bg-purple-900">
            Visit the Kitchen
          </a>
        </nav>
      </div>
      <img src="assets/img/logo_mix.png" alt="" class="w-40 -rotate-6 drop-shadow-2xl md:w-1/3">
    </main>
    <div class="container mx-auto grid grid-cols-12 pt-4 pb-6">
      <app-book-link></app-book-link>
    </div>
  `
})
export class HomeComponent {}
