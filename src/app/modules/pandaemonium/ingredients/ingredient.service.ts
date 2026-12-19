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

  saveIngredient(input: string, id?: number): Observable<void> {
    const ingredientName = input.trim();
    return this.store
      .update((book) => {
        if (
          !ingredientName ||
          book.ingredients.some(
            (item) =>
              item.id !== id &&
              item.name.trim().toLowerCase() === ingredientName.toLowerCase(),
          )
        ) {
          throw new Error('Enter a unique ingredient name.');
        }
        if (id !== undefined) {
          const item = book.ingredients.find((i) => i.id === id);
          if (!item) {
            throw new Error('Ingredient not found.');
          }
          item.name = ingredientName;
          return;
        }

        book.ingredients.push({
          id: nextId(book.ingredients),
          name: ingredientName,
        });
      })
      .pipe(
        tap(() =>
          this.alertService.success(
            `Saved '${ingredientName}' Ingredient`,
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

  deletionWarning(id: number): Observable<string> {
    return this.store.read((book) => {
      const recipes = book.recipes
        .filter((r) => r.ingredients.some((line) => line.ingredient.id === id))
        .map((r) => r.name);
      const stock = book.inventory
        ?.filter((row) => row.ingredientId === id)
        .map((row) => row.amount + ' ' + row.unitOfMeasure);
      return [
        'Delete ' + book.ingredients.find((item) => item.id === id)?.name + '?',
        'Remove from recipes: ' + (recipes.join(', ') || 'none'),
        'Remove stock: ' + (stock?.join(', ') || 'none'),
      ].join('\n');
    });
  }
  deleteIngredient(ingredientId: number): Observable<void> {
    return this.store
      .update((book) => {
        book.inventory = book.inventory?.filter(
          (row) => row.ingredientId !== ingredientId,
        );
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
