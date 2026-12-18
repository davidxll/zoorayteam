import { RecipeBookStore, nextId } from './recipe-book.store';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AlertMessage } from 'src/app/models/alert-message.model';
import { AlertService } from 'src/app/services/alert.service';
import { RecipeDetails } from '../models/recipe-details.model';
import { Recipe } from '../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {

  constructor(
    private store: RecipeBookStore,
    private alertService: AlertService
  ) { }

  getRecipes(): Observable<Recipe[]> {
    return this.store.read(book => book.recipes);
  }

  getRecipesDetails(recipeId: number): Observable<RecipeDetails> {
    return this.store.read(book => {
      const recipe = book.recipes.find(item => item.id === recipeId);
      if (!recipe) throw new Error('Recipe not found');
      return recipe;
    });
  }

  addRecipe(recipeName: string): Observable<void> {
    return this.store.update(book => {
      book.recipes.push({ id: nextId(book.recipes), name: recipeName, ingredients: [] });
    })
      .pipe(
        tap(() => {
          const result = {
            level: 'success',
            message: `Added '${recipeName}' Recipe`,
            icon: 'document-add',
            length: 4000
          } as AlertMessage;
          this.alertService.sendMessage(result);
        })
      );
  }

  searchRecipes(searchText: string): Observable<Recipe[]> {
    return this.store.read(book => book.recipes.filter(item =>
      item.name.toLowerCase().includes(searchText.trim().toLowerCase())));
  }

  deleteRecipe(recipeId: number): Observable<void> {
    return this.store.update(book => {
      book.recipes = book.recipes.filter(item => item.id !== recipeId);
      for (const day of book.menu) {
        if (day.lunch?.id === recipeId) day.lunch = null;
        if (day.dinner?.id === recipeId) day.dinner = null;
      }
    })
      .pipe(
        tap(() => {
          const result = {
            level: 'success',
            message: `Recipe Deleted`,
            icon: 'trash',
            length: 4000
          } as AlertMessage;
          this.alertService.sendMessage(result);
        })
      );
  }

  updateRecipe(recipe: RecipeDetails): Observable<void> {
    return this.store.update(book => {
      const index = book.recipes.findIndex(item => item.id === recipe.id);
      if (index < 0) throw new Error('Recipe not found');
      book.recipes[index] = recipe;
      for (const day of book.menu) {
        if (day.lunch?.id === recipe.id) day.lunch.name = recipe.name;
        if (day.dinner?.id === recipe.id) day.dinner.name = recipe.name;
      }
    })
      .pipe(
        tap(() => {
          const result = {
            level: 'success',
            message: `Updated '${recipe.name}' Recipe`,
            icon: 'switch-vertical',
            length: 4000
          } as AlertMessage;
          this.alertService.sendMessage(result);
        })
      );
  }
}
