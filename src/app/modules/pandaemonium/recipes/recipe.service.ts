import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AlertService } from 'src/app/shared/alerts/alert.service';

import { RecipeBookService } from '../recipe-book.service';
import { nextId } from '../recipe-book.util';
import { WeeklyMenuItem } from '../weekly-menu/weekly-menu.model';
import { Recipe } from './recipe.model';
import { RecipeDetails } from './recipe-details.model';

@Injectable({
  providedIn: 'root',
})
export class RecipeService {
  private readonly store = inject(RecipeBookService);
  private readonly alertService = inject(AlertService);

  getRecipes(): Observable<Recipe[]> {
    return this.store.read((book) => book.recipes);
  }

  getRecipesDetails(recipeId: number): Observable<RecipeDetails> {
    return this.store.read((book) => {
      const recipe = book.recipes.find((item) => item.id === recipeId);
      if (!recipe) {
        throw new Error('Recipe not found');
      }
      return recipe;
    });
  }

  addRecipe(recipeName: string): Observable<void> {
    return this.store
      .update((book) => {
        book.recipes.push({
          id: nextId(book.recipes),
          name: recipeName.trim(),
          ingredients: [],
        });
      })
      .pipe(
        tap(() =>
          this.alertService.success(
            `Added '${recipeName}' Recipe`,
            'document-add',
          ),
        ),
      );
  }

  searchRecipes(searchText: string): Observable<Recipe[]> {
    return this.store.read((book) =>
      book.recipes.filter((item) =>
        item.name.toLowerCase().includes(searchText.trim().toLowerCase()),
      ),
    );
  }

  deleteRecipe(recipeId: number): Observable<void> {
    return this.store
      .update((book) => {
        book.recipes = book.recipes.filter((item) => item.id !== recipeId);
      })
      .pipe(tap(() => this.alertService.success(`Recipe Deleted`, 'trash')));
  }

  updateRecipe(
    recipe: RecipeDetails,
    menu?: WeeklyMenuItem[],
  ): Observable<void> {
    return this.store
      .update((book) => {
        const index = book.recipes.findIndex((item) => item.id === recipe.id);
        if (index < 0) {
          throw new Error('Recipe not found');
        }

        const draft = structuredClone(recipe);
        draft.name = draft.name.trim();
        if (!draft.name) {
          throw new Error('Enter a recipe name.');
        }
        for (const line of draft.ingredients) {
          line.unitOfMeasure = line.unitOfMeasure.trim();
          if (
            !line.unitOfMeasure ||
            !Number.isFinite(line.amount) ||
            line.amount <= 0
          ) {
            throw new Error(
              'Each ingredient needs a unit and a positive amount.',
            );
          }
        }
        book.recipes[index] = draft;
        if (menu) {
          book.menu = structuredClone(menu);
        }
      })
      .pipe(
        tap(() =>
          this.alertService.success(
            `Updated '${recipe.name}' Recipe`,
            'switch-vertical',
          ),
        ),
      );
  }
}
