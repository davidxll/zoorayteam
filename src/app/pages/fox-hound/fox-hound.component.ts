import { AsyncPipe, LowerCasePipe, NgForOf, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ActivatedRoute, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { BookLinkComponent } from '../book-link.component';
import { FoxHoundGridComponent } from './fox-hound-grid.component';
import { FoxHoundState, Section, sections } from './fox-hound.state';

@Component({
  selector: 'app-fox-hound',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, BookLinkComponent, FoxHoundGridComponent, NgIf, NgForOf, LowerCasePipe, RouterLinkWithHref, RouterLinkActive],
  template: `
    <div class="container mx-auto grid grid-cols-12 gap-4 pb-6">
      <nav aria-label="Fox Hound" class="col-span-12 lg:col-span-2">
        <ul class="flex flex-wrap lg:flex-col gap-1">
          <li *ngFor="let item of sections" class="flex-grow">
            <a [routerLink]="['/fox-hound', item | lowercase]" routerLinkActive="bg-green-950 text-white font-semibold"
               #link="routerLinkActive" [attr.aria-current]="link.isActive ? 'page' : null"
               [class.hover:bg-orange-200]="!link.isActive"
               class="block rounded-md py-3 px-2 lg:px-3 text-center lg:text-left transition">{{ item }}</a>
          </li>
        </ul>
      </nav>
      <main class="col-span-12 lg:col-span-10 min-w-0">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h1 class="mb-0">{{ title }}</h1>
        <input type="search" [attr.aria-label]="'Search ' + title" placeholder="Search {{ title | lowercase }}"
          class="rounded-md px-3 py-2 text-gray-900 w-full sm:w-72"
          #search (input)="query = search.value">
      </div>
      <ng-container *ngIf="view$ | async as view; else loading">
        <p *ngIf="view.failed" role="alert">Couldn’t load the catalog. Refresh the page to try again.</p>
        <app-fox-hound-grid *ngIf="!view.failed" [title]="title" [rows]="view.rows" [search]="query"></app-fox-hound-grid>
      </ng-container>
      <ng-template #loading><p role="status">Loading catalog…</p></ng-template>
      </main>
      <app-book-link></app-book-link>
    </div>
  `
})
export class FoxHoundComponent {
  readonly sections = sections;
  readonly title: Section = this.route.snapshot.data['title'];
  readonly view$ = this.state.view(this.title);
  query = '';

  constructor(private state: FoxHoundState, private route: ActivatedRoute) {}
}
