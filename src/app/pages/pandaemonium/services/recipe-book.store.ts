import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { defer, map, Observable, of, shareReplay } from 'rxjs';
import { Ingredient } from '../models/ingredient.model';
import { RecipeDetails } from '../models/recipe-details.model';
import { WeeklyMenuItem } from '../models/weekly-menu.model';

interface RecipeBook {
  recipes: RecipeDetails[];
  ingredients: Ingredient[];
  menu: WeeklyMenuItem[];
}

const storageKey = 'pandaemonium.recipe-book.v1';

export function nextId(items: Ingredient[]): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

@Injectable({ providedIn: 'root' })
export class RecipeBookStore {
  private seed = inject(HttpClient).get<RecipeBook>('assets/mock/recipe-book.json')
    .pipe(shareReplay(1));

  // Give editors a private copy so cancelling never changes saved data.
  read<T>(select: (book: RecipeBook) => T): Observable<T> {
    return defer(() => {
      const saved = localStorage.getItem(storageKey);
      return saved === null ? this.seed.pipe(map(book => structuredClone(book)))
        : of(JSON.parse(saved) as RecipeBook);
    }).pipe(map(select));
  }

  update(change: (book: RecipeBook) => void): Observable<void> {
    return this.read(book => {
      change(book);
      localStorage.setItem(storageKey, JSON.stringify(book));
    });
  }
}
