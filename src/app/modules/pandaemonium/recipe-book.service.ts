import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { defer, map, Observable, of, shareReplay } from 'rxjs';
import { Ingredient } from './ingredients/ingredient.model';
import { RecipeDetails } from './recipes/recipe-details.model';
import { WeeklyMenuItem } from './weekly-menu/weekly-menu.model';

interface RecipeBook {
  recipes: RecipeDetails[];
  ingredients: Ingredient[];
  menu: WeeklyMenuItem[];
}

const storageKey = 'pandaemonium.recipe-book.v1';

@Injectable({ providedIn: 'root' })
export class RecipeBookService {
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
