import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import {
  catchError,
  defer,
  EMPTY,
  map,
  Observable,
  of,
  shareReplay,
} from 'rxjs';

import { RecipeBook, validateBook } from './recipe-book.util';

const STORAGE_KEY = 'pandaemonium.recipe-book.v1';

@Injectable({ providedIn: 'root' })
export class RecipeBookService {
  private readonly seed = inject(HttpClient)
    .get<unknown>('assets/mock/recipe-book.json')
    .pipe(map(validateBook), shareReplay(1));

  readonly failure = signal('');
  readonly raw = signal<string | null>(null);
  readonly editError = signal('');
  readonly loading = signal(true);

  load(): void {
    this.failure.set('');
    this.editError.set('');
    this.raw.set(null);
    this.loading.set(true);
    this.read(() => true).subscribe(() => this.loading.set(false));
  }

  download(): void {
    const url = URL.createObjectURL(
      new Blob([this.raw() ?? ''], { type: 'application/json' }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = 'recipe-book.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  reset(): void {
    if (
      this.raw() === null ||
      !confirm('Remove this saved recipe book and reload the sample book?')
    ) {
      return;
    }
    try {
      if (localStorage.getItem(STORAGE_KEY) === this.raw()) {
        localStorage.removeItem(STORAGE_KEY);
      }
      this.load();
    } catch {
      this.failure.set('Storage is blocked. Enable site storage and retry.');
    }
  }

  // Give editors a private copy so cancelling never changes saved data.
  read<T>(select: (book: RecipeBook) => T, editing = false): Observable<T> {
    return defer(() => {
      const report = editing ? this.editError : this.failure;
      let saved: string | null;
      try {
        saved = localStorage.getItem(STORAGE_KEY);
      } catch {
        report.set(
          'Cannot access browser storage. Enable site storage and retry.',
        );
        return EMPTY;
      }
      if (saved === null) {
        return this.seed.pipe(
          map((book) => structuredClone(book)),
          catchError(() => {
            report.set('Could not load the sample recipe book.');
            return EMPTY;
          }),
        );
      }
      try {
        return of(validateBook(JSON.parse(saved)));
      } catch {
        if (editing) {
          report.set(
            'Saved book is unreadable. Changes were not saved. Reload to recover the book.',
          );
          return EMPTY;
        }
        this.raw.set(saved);
        this.failure.set(
          'Invalid saved recipe book. Download a backup before resetting.',
        );
        return EMPTY;
      }
    }).pipe(map(select));
  }

  update(change: (book: RecipeBook) => void): Observable<void> {
    return this.read((book) => {
      this.editError.set('');
      change(book);
      const ingredients = new Map(
        book.ingredients.map((item) => [item.id, item]),
      );
      for (const recipe of book.recipes) {
        for (const line of recipe.ingredients) {
          line.ingredient =
            ingredients.get(line.ingredient.id) ?? line.ingredient;
        }
      }
      // Rebuild meal summaries after edits, clearing references to deleted recipes.
      const names = new Map(book.recipes.map(({ id, name }) => [id, name]));
      for (const day of book.menu) {
        for (const slot of ['lunch', 'dinner'] as const) {
          const meal = day[slot];
          if (meal) {
            const name = names.get(meal.id);
            day[slot] = name === undefined ? null : { id: meal.id, name };
          }
        }
      }
      validateBook(book);

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(book));
      } catch {
        throw new Error(
          'Storage is full or blocked. Free space or enable storage and try saving again.',
        );
      }
    }, true).pipe(
      catchError((error: unknown) => {
        this.editError.set(
          error instanceof Error
            ? error.message
            : 'Could not save changes. Try again.',
        );
        return EMPTY;
      }),
    );
  }
}
