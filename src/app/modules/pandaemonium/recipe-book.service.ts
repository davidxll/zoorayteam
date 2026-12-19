import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { defer, map, Observable, of, shareReplay } from 'rxjs';

import { RecipeBook, validateBook } from './recipe-book.util';

const STORAGE_KEY = 'pandaemonium.recipe-book.v1';

@Injectable({ providedIn: 'root' })
export class RecipeBookService {
  private readonly seed = inject(HttpClient)
    .get<unknown>('assets/mock/recipe-book.json')
    .pipe(map(validateBook), shareReplay(1));

  // Give editors a private copy so cancelling never changes saved data.
  read<T>(select: (book: RecipeBook) => T): Observable<T> {
    return defer(() => {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === null
        ? this.seed.pipe(map((book) => structuredClone(book)))
        : of(validateBook(JSON.parse(saved)));
    }).pipe(map(select));
  }

  update(change: (book: RecipeBook) => void): Observable<void> {
    return this.read((book) => {
      change(book);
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
      localStorage.setItem(STORAGE_KEY, JSON.stringify(book));
    });
  }
}
