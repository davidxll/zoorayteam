import { AsyncPipe, LowerCasePipe, NgForOf, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  ActivatedRoute,
  RouterLinkActive,
  RouterLinkWithHref,
} from '@angular/router';
import { BookLinkComponent } from 'src/app/shared/book-link.component';

import { FoxHoundGridDirective } from './fox-hound-grid.directive';
import {
  FoxHoundStateService,
  Section,
  SECTIONS,
} from './fox-hound-state.service';

@Component({
  selector: 'app-fox-hound',
  standalone: true,
  imports: [
    AsyncPipe,
    BookLinkComponent,
    FoxHoundGridDirective,
    NgIf,
    NgForOf,
    LowerCasePipe,
    RouterLinkWithHref,
    RouterLinkActive,
  ],
  template: `
    <div class="container mx-auto grid grid-cols-12 gap-4 pb-6">
      <nav aria-label="Fox Hound" class="col-span-12 lg:col-span-2">
        <ul class="flex flex-wrap lg:flex-col gap-1">
          <li *ngFor="let item of sections" class="flex-grow">
            <a
              [routerLink]="['/fox-hound', item | lowercase]"
              routerLinkActive="bg-green-950 text-white dark:bg-orange-200 dark:text-green-950 font-semibold"
              #link="routerLinkActive"
              [attr.aria-current]="link.isActive ? 'page' : null"
              [class.hover:bg-orange-200]="!link.isActive"
              class="block dark:hover:text-green-950 rounded-md py-3 px-2 lg:px-3 text-center lg:text-left transition"
              >{{ item }}</a
            >
          </li>
        </ul>
      </nav>
      <main class="col-span-12 lg:col-span-10 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h1 class="mb-0">{{ title }}</h1>
          <input
            type="search"
            [attr.aria-label]="'Search ' + title"
            placeholder="Search {{ title | lowercase }}"
            class="rounded-md px-3 py-2 text-gray-900 dark:text-white dark:bg-gray-800 dark:placeholder:text-gray-300 w-full sm:w-72"
            #search
            (input)="query = search.value"
          />
        </div>
        <ng-container *ngIf="view$ | async as view; else loading">
          <p *ngIf="view.failed" role="alert">
            Couldn’t load the catalog. Refresh the page to try again.
          </p>
          <div
            appFoxHoundGrid
            class="h-[68vh]"
            *ngIf="!view.failed"
            [section]="title"
            [rows]="view.rows"
            [search]="query"
          ></div>
        </ng-container>
        <ng-template #loading
          ><p role="status">Loading catalog…</p></ng-template
        >
      </main>
      <app-book-link></app-book-link>
    </div>
  `,
})
export class FoxHoundComponent {
  private readonly state = inject(FoxHoundStateService);
  private readonly route = inject(ActivatedRoute);
  protected readonly sections = SECTIONS;
  protected readonly title: Section = this.route.snapshot.data['title'];
  protected readonly view$ = this.state.view(this.title);
  protected query = '';
}
