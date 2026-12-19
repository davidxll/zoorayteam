import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  RouterLinkActive,
  RouterLinkWithHref,
  RouterOutlet,
} from '@angular/router';

import { RecipeBookService } from './recipe-book.service';
@Component({
  selector: 'app-pandaemonium',
  standalone: true,
  imports: [RouterOutlet, RouterLinkWithHref, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="container mx-auto">
      <div class="grid grid-cols-12 gap-4">
        <nav aria-label="Pandaemonium" class="lg:col-span-2 col-span-12">
          <ul
            class="flex justify-around space-x-2 md:space-x-0 md:space-y-1 lg:flex-col"
          >
            <li class="flex-grow">
              <a
                class="flex rounded-md p-3 transition flex-grow md:justify-start justify-center sm:text-white text-gray-300"
                routerLink="recipe"
                ariaCurrentWhenActive="page"
                routerLinkActive="font-semibold bg-white !text-black"
                #link1="routerLinkActive"
                [class.hover:bg-gray-700]="!link1.isActive"
              >
                <span class="sr-only sm:not-sr-only">Recipes</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6 block sm:hidden"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </a>
            </li>
            <li class="flex-grow">
              <a
                class="flex rounded-md p-3 transition flex-grow md:justify-start justify-center sm:text-white text-gray-300"
                routerLink="shopping-cart"
                ariaCurrentWhenActive="page"
                routerLinkActive="font-semibold bg-white !text-black"
                #link2="routerLinkActive"
                [class.hover:bg-gray-700]="!link2.isActive"
              >
                <span class="sr-only sm:not-sr-only">Shopping Cart</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6 block sm:hidden"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </a>
            </li>
            <li class="flex-grow">
              <a
                class="flex rounded-md p-3 transition flex-grow md:justify-start justify-center sm:text-white text-gray-300"
                routerLink="ingredients"
                ariaCurrentWhenActive="page"
                routerLinkActive="font-semibold bg-white !text-black"
                #link3="routerLinkActive"
                [class.hover:bg-gray-700]="!link3.isActive"
              >
                <span class="sr-only sm:not-sr-only">Ingredients</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6 block sm:hidden"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </a>
            </li>
            <li class="flex-grow">
              <a
                class="flex rounded-md p-3 transition flex-grow md:justify-start justify-center sm:text-white text-gray-300"
                routerLink="weekly-menu"
                ariaCurrentWhenActive="page"
                routerLinkActive="font-semibold bg-white !text-black"
                #link4="routerLinkActive"
                [class.hover:bg-gray-700]="!link4.isActive"
              >
                <span class="sr-only sm:not-sr-only">Weekly Menu</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6 block sm:hidden"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </a>
            </li>
          </ul>
        </nav>

        <main class="col-span-12 lg:col-span-10">
          @if (store.failure()) {
            <section role="alert" class="space-y-3">
              <p>{{ store.failure() }}</p>
              <button class="btn-blue" (click)="store.load()">Retry</button>
              @if (store.raw() !== null) {
                <button class="btn-cancel" (click)="store.download()">
                  Download JSON
                </button>
                <button class="btn-red" (click)="store.reset()">
                  Reset book
                </button>
              }
            </section>
          } @else if (store.loading()) {
            <p role="status">Loading recipe book?</p>
          } @else {
            @if (store.editError()) {
              <p role="alert" class="mb-3 text-red-200">
                {{ store.editError() }}
              </p>
            }
            <router-outlet (activate)="store.editError.set('')"></router-outlet>
          }
        </main>
      </div>
    </div>
  `,
})
export class PandaemoniumComponent {
  protected readonly store = inject(RecipeBookService);
  constructor() {
    this.store.load();
  }
}
