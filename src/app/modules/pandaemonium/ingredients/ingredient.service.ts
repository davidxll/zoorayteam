import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AlertService } from 'src/app/shared/alerts/alert.service';

import { RecipeBookService } from '../recipe-book.service';
import { nextId } from '../recipe-book.util';
import { Ingredient } from './ingredient.model';

@Injectable({
  providedIn: 'root',
})
export class IngredientService {
  private readonly store = inject(RecipeBookService);
  private readonly alertService = inject(AlertService);

  getIngredients(): Observable<Ingredient[]> {
    return this.store.read((book) => book.ingredients);
  }

  addIngredient(ingredientName: string): Observable<void> {
    return this.store
      .update((book) => {
        book.ingredients.push({
          id: nextId(book.ingredients),
          name: ingredientName,
        });
      })
      .pipe(
        tap(() =>
          this.alertService.success(
            `Added '${ingredientName}' Ingredient`,
            'document-add',
          ),
        ),
      );
  }

  searchIngredients(searchText: string): Observable<Ingredient[]> {
    return this.store.read((book) =>
      book.ingredients.filter((item) =>
        item.name.toLowerCase().includes(searchText.trim().toLowerCase()),
      ),
    );
  }

  deleteIngredient(ingredientId: number): Observable<void> {
    return this.store
      .update((book) => {
        book.ingredients = book.ingredients.filter(
          (item) => item.id !== ingredientId,
        );
        for (const recipe of book.recipes) {
          recipe.ingredients = recipe.ingredients.filter(
            (item) => item.ingredient.id !== ingredientId,
          );
        }
      })
      .pipe(
        tap(() => this.alertService.success(`Ingredient Deleted`, 'trash')),
      );
  }
}
